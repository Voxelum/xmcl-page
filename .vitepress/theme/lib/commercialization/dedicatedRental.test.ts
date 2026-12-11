import assert from 'node:assert/strict'
import test from 'node:test'
import {
  advanceDedicatedRentalStep,
  DedicatedRentalApiClient,
  formatDedicatedAddress,
  groupOffersByRegion,
  inferRecommendedRegionFromTimezone,
  isDedicatedTransitionalStage,
  resolveRecommendedRegionCode,
  sanitizeSubdomainSuggestion,
  type DedicatedRentalApi,
  type DedicatedRentalOffer,
  type DedicatedRentalServiceRecord,
} from './dedicatedRental'

const sampleOffer: DedicatedRentalOffer = {
  offerId: 'dedicated-tpe-4g',
  version: 1,
  displayName: 'Dedicated 2 vCPU / 4 GiB (Taipei II)',
  provider: 'lightnode',
  regionCode: 'cn-taiwan-2',
  zoneCode: 'cn-taiwan-2-a',
  packageCode: 'intel-c2m4-bgp-t2000-s50-d100',
  vcpu: 2,
  memoryGiB: 4,
  maxStorageGiB: 10,
  currency: 'USD',
  monthlyBaseMinor: 499,
  hourlyMinor: 25,
  minimumSeconds: 3600,
}

test('DedicatedRentalApiClient sends DPoP proof, idempotency keys, and refreshes on expired token', async () => {
  const calls: Array<{ url: string; method?: string; auth?: string | null; dpop?: string | null; idem?: string | null }> = []
  let refreshed = 0
  const client = new DedicatedRentalApiClient({
    baseUrl: 'https://api-staging.xmcl.app',
    getSession: () => ({
      accessToken: 'tok-old',
      tokenType: 'DPoP',
      cnf: { jkt: 'thumb' },
    }),
    refreshSession: async () => {
      refreshed += 1
      return {
        accessToken: 'tok-new',
        tokenType: 'DPoP',
        cnf: { jkt: 'thumb' },
      }
    },
    createDpopProof: async ({ method, url }) => `proof:${method}:${url}`,
    createIdempotencyKey: () => 'idem-123',
    fetch: async (url, init) => {
      const headers = new Headers(init?.headers)
      calls.push({
        url: String(url),
        method: init?.method,
        auth: headers.get('Authorization'),
        dpop: headers.get('DPoP'),
        idem: headers.get('Idempotency-Key'),
      })
      if (calls.length === 1) {
        return new Response(JSON.stringify({ error: 'access_token_expired' }), { status: 401 })
      }
      return new Response(JSON.stringify({ offers: [sampleOffer] }), { status: 200 })
    },
  })

  const offers = await client.listOffers()
  assert.equal(offers.length, 1)
  assert.equal(offers[0].offerId, 'dedicated-tpe-4g')
  assert.equal(refreshed, 1)
  assert.equal(calls.length, 2)
  assert.equal(calls[0].auth, 'DPoP tok-old')
  assert.equal(calls[1].auth, 'DPoP tok-new')
  assert.equal(calls[1].dpop, 'proof:GET:https://api-staging.xmcl.app/v1/dedicated-rental/offers')
})

test('DedicatedRentalApiClient sends Idempotency-Key on createService, startService, stopService', async () => {
  const seen: Array<{ path: string; idem: string | null; body?: string }> = []
  const client = new DedicatedRentalApiClient({
    baseUrl: 'https://api-staging.xmcl.app',
    getSession: () => ({ accessToken: 'bearer-tok' }),
    createIdempotencyKey: () => 'idem-fixed',
    fetch: async (url, init) => {
      const u = new URL(String(url))
      seen.push({
        path: u.pathname,
        idem: new Headers(init?.headers).get('Idempotency-Key'),
        body: typeof init?.body === 'string' ? init.body : undefined,
      })
      return new Response(JSON.stringify({ serviceId: 'dsvc_1', allocationId: 'dalloc_1', stage: 'creating' }), { status: 200 })
    },
  })

  await client.createService({ offerId: 'dedicated-tpe-4g', offerVersion: 1, name: 'My SMP' })
  await client.startService('dsvc_1')
  await client.stopService('dsvc_1')

  assert.deepEqual(seen.map(s => [s.path, s.idem]), [
    ['/v1/dedicated-rental/services', 'idem-fixed'],
    ['/v1/dedicated-rental/services/dsvc_1/start', 'idem-fixed'],
    ['/v1/dedicated-rental/services/dsvc_1/stop', 'idem-fixed'],
  ])
  assert.equal(seen[0].body, JSON.stringify({ offerId: 'dedicated-tpe-4g', offerVersion: 1, name: 'My SMP' }))
})

test('advanceDedicatedRentalStep drives creating -> bootstrapping -> saved -> releasing safely', async () => {
  const invoked: string[] = []
  const fakeApi: DedicatedRentalApi = {
    listOffers: async () => [],
    listServices: async () => [],
    getService: async () => { throw new Error('unused') },
    createService: async () => { throw new Error('unused') },
    updateSubdomain: async () => { throw new Error('unused') },
    startService: async () => { throw new Error('unused') },
    reconcileService: async (id) => { invoked.push(`reconcile:${id}`); return { allocationId: 'a1', providerFound: true, stage: 'bootstrapping' } },
    bootstrapService: async (id) => { invoked.push(`bootstrap:${id}`); return { ok: true, allocationId: 'a1', ip: '1.2.3.4', pinnedHostFingerprint: 'SHA256:x' } },
    stopService: async () => { throw new Error('unused') },
    releaseService: async (id) => { invoked.push(`release:${id}`); return { ok: true, allocationId: 'a1', confirmedAbsent: false, stage: 'releasing' } },
  }

  const makeService = (stage: DedicatedRentalServiceRecord['activeAllocation'] extends infer A ? A extends { stage: infer S } ? S : never : never, ip?: string): DedicatedRentalServiceRecord => ({
    serviceId: 'dsvc_1',
    accountId: 'acct_1',
    name: 'SMP',
    offer: sampleOffer,
    status: 'active',
    generation: 1,
    currentPeriodStartedAt: '2026-12-10T00:00:00Z',
    currentPeriodEndsAt: '2027-01-10T00:00:00Z',
    createdAt: '2026-12-10T00:00:00Z',
    updatedAt: '2026-12-10T00:00:00Z',
    activeAllocation: {
      allocationId: 'a1',
      serviceId: 'dsvc_1',
      accountId: 'acct_1',
      generation: 1,
      offer: sampleOffer,
      stage,
      desiredState: stage === 'stopping' || stage === 'saved' || stage === 'releasing' ? 'stop' : 'running',
      authorizationId: 'auth_1',
      reservedMinor: 50,
      instanceName: 'xmcl-d1-g1-a1',
      ip,
      mcPort: 25565,
      sshPort: 22,
      leaseExpiresAt: '2026-12-10T02:00:00Z',
      usage: { reachedReadiness: false, actualSeconds: 0, minimumAdjustmentSeconds: 0, exactNumerator: '0', denominator: 3600, chargedMinor: 0, finalized: false },
      createdAt: '2026-12-10T00:00:00Z',
      updatedAt: '2026-12-10T00:00:00Z',
    },
  })

  const bootstrapped = new Set<string>()
  await advanceDedicatedRentalStep(fakeApi, makeService('creating'), bootstrapped)
  await advanceDedicatedRentalStep(fakeApi, makeService('bootstrapping', '1.2.3.4'), bootstrapped)
  // Second call while still bootstrapping does not duplicate SSH bootstrap
  await advanceDedicatedRentalStep(fakeApi, makeService('bootstrapping', '1.2.3.4'), bootstrapped)
  await advanceDedicatedRentalStep(fakeApi, makeService('saved', '1.2.3.4'), bootstrapped)
  await advanceDedicatedRentalStep(fakeApi, makeService('releasing', '1.2.3.4'), bootstrapped)

  assert.deepEqual(invoked, [
    'reconcile:dsvc_1',
    'bootstrap:dsvc_1',
    'release:dsvc_1',
    'reconcile:dsvc_1',
  ])
  assert.equal(formatDedicatedAddress({ ip: '1.2.3.4', mcPort: 25565 }), '1.2.3.4')
  assert.equal(formatDedicatedAddress({ ip: '1.2.3.4', mcPort: 25566 }), '1.2.3.4:25566')
  assert.equal(formatDedicatedAddress({ ip: '1.2.3.4', mcPort: 25565 }, 'my-smp.play.xmcl.app'), 'my-smp.play.xmcl.app')
  assert.equal(formatDedicatedAddress({ ip: '1.2.3.4', mcPort: 25566 }, 'my-smp.play.xmcl.app'), 'my-smp.play.xmcl.app:25566')
  assert.equal(isDedicatedTransitionalStage('creating'), true)
  assert.equal(isDedicatedTransitionalStage('ready'), false)
})

test('DedicatedRentalApiClient supports subdomain on createService, updateSubdomain, and listOffersCatalog', async () => {
  const seen: Array<{ path: string; method?: string; body?: string }> = []
  const client = new DedicatedRentalApiClient({
    baseUrl: 'https://api-staging.xmcl.app',
    getSession: () => ({ accessToken: 'bearer-tok' }),
    createIdempotencyKey: () => 'idem-sub',
    fetch: async (url, init) => {
      const u = new URL(String(url))
      seen.push({
        path: u.pathname,
        method: init?.method,
        body: typeof init?.body === 'string' ? init.body : undefined,
      })
      if (u.pathname === '/v1/dedicated-rental/offers') {
        return new Response(JSON.stringify({ offers: [sampleOffer], dnsBaseDomain: 'play-staging.xmcl.app' }), { status: 200 })
      }
      return new Response(JSON.stringify({
        serviceId: 'dsvc_1',
        subdomain: 'cool-smp',
        hostname: 'cool-smp.play-staging.xmcl.app',
      }), { status: 200 })
    },
  })

  const catalog = await client.listOffersCatalog()
  assert.equal(catalog.dnsBaseDomain, 'play-staging.xmcl.app')
  assert.equal(catalog.offers.length, 1)

  await client.createService({
    offerId: 'dedicated-tpe-4g',
    offerVersion: 1,
    name: 'My SMP',
    subdomain: ' Cool-SMP ',
  })
  const updated = await client.updateSubdomain('dsvc_1', 'New-World')
  assert.equal(updated.hostname, 'cool-smp.play-staging.xmcl.app')

  assert.deepEqual(seen, [
    { path: '/v1/dedicated-rental/offers', method: 'GET', body: undefined },
    {
      path: '/v1/dedicated-rental/services',
      method: 'POST',
      body: JSON.stringify({ offerId: 'dedicated-tpe-4g', offerVersion: 1, name: 'My SMP', subdomain: 'cool-smp' }),
    },
    {
      path: '/v1/dedicated-rental/services/dsvc_1/subdomain',
      method: 'PUT',
      body: JSON.stringify({ subdomain: 'new-world' }),
    },
  ])
})

test('sanitizeSubdomainSuggestion normalizes valid names and rejects short/reserved values', () => {
  assert.equal(sanitizeSubdomainSuggestion('  Steve_Plays MC! '), 'steve-plays-mc')
  assert.equal(sanitizeSubdomainSuggestion('ab'), '')
  assert.equal(sanitizeSubdomainSuggestion('admin'), '')
  assert.equal(sanitizeSubdomainSuggestion('www'), '')
  assert.equal(sanitizeSubdomainSuggestion('a'.repeat(40)), 'a'.repeat(32))
})

function makeRegionOffers(
  regionCode: string,
  regionName: string,
  regionGroup: string,
  continent: string,
  availabilityStatus: 'available' | 'coming_soon' = 'available',
  baseHourly = 20,
): DedicatedRentalOffer[] {
  return [
    {
      ...sampleOffer,
      offerId: `dedicated-${regionCode}-village`,
      displayName: 'Village',
      tier: 'village',
      description: 'Large modded SMP',
      recommendedPlayers: '15–30 players',
      regionCode,
      regionName,
      regionGroup,
      continent,
      availabilityStatus,
      vcpu: 4,
      memoryGiB: 16,
      hourlyMinor: baseHourly * 3,
      monthlyBaseMinor: 1499,
    },
    {
      ...sampleOffer,
      offerId: `dedicated-${regionCode}-camp`,
      displayName: 'Camp',
      tier: 'camp',
      description: 'Small vanilla group',
      recommendedPlayers: '2–6 players',
      regionCode,
      regionName,
      regionGroup,
      continent,
      availabilityStatus,
      vcpu: 2,
      memoryGiB: 4,
      hourlyMinor: baseHourly,
      monthlyBaseMinor: 499,
    },
    {
      ...sampleOffer,
      offerId: `dedicated-${regionCode}-lodge`,
      displayName: 'Lodge',
      tier: 'lodge',
      description: 'Friends & light modpacks',
      recommendedPlayers: '6–15 players',
      regionCode,
      regionName,
      regionGroup,
      continent,
      availabilityStatus,
      vcpu: 2,
      memoryGiB: 8,
      hourlyMinor: baseHourly * 2,
      monthlyBaseMinor: 999,
    },
  ]
}

test('groupOffersByRegion groups 15 offers into 5 regions, sorts tiers Camp -> Lodge -> Village, and marks coming_soon', () => {
  const fifteenOffers = [
    ...makeRegionOffers('cn-taiwan-2', 'Taipei II', 'East Asia', 'AS', 'available', 25),
    ...makeRegionOffers('ger-frankfurt-1', 'Frankfurt', 'Europe', 'EU', 'available', 22),
    ...makeRegionOffers('us-siliconvalley-2', 'Silicon Valley II', 'North America', 'NA', 'available', 20),
    ...makeRegionOffers('sgp-singapore-1', 'Singapore', 'Southeast Asia', 'AS', 'available', 24),
    ...makeRegionOffers('br-saopaulo-1', 'São Paulo', 'South America', 'SA', 'coming_soon', 30),
  ]

  const groups = groupOffersByRegion(fifteenOffers, { recommendedRegionCode: 'ger-frankfurt-1' })
  assert.equal(groups.length, 5)
  assert.deepEqual(groups.map((g) => g.regionCode), [
    'cn-taiwan-2',
    'ger-frankfurt-1',
    'us-siliconvalley-2',
    'sgp-singapore-1',
    'br-saopaulo-1',
  ])

  const frankfurt = groups.find((g) => g.regionCode === 'ger-frankfurt-1')!
  assert.equal(frankfurt.recommended, true)
  assert.equal(frankfurt.startingHourlyMinor, 22)
  assert.deepEqual(frankfurt.offers.map((o) => o.tier), ['camp', 'lodge', 'village'])

  const saoPaulo = groups.find((g) => g.regionCode === 'br-saopaulo-1')!
  assert.equal(saoPaulo.availabilityStatus, 'coming_soon')
  assert.equal(saoPaulo.recommended, false)
})

test('resolveRecommendedRegionCode prefers server recommendation, then timezone fallback, then first available, skipping coming_soon', () => {
  const fifteenOffers = [
    ...makeRegionOffers('cn-taiwan-2', 'Taipei II', 'East Asia', 'AS', 'available', 25),
    ...makeRegionOffers('ger-frankfurt-1', 'Frankfurt', 'Europe', 'EU', 'available', 22),
    ...makeRegionOffers('us-siliconvalley-2', 'Silicon Valley II', 'North America', 'NA', 'available', 20),
    ...makeRegionOffers('sgp-singapore-1', 'Singapore', 'Southeast Asia', 'AS', 'available', 24),
    ...makeRegionOffers('br-saopaulo-1', 'São Paulo', 'South America', 'SA', 'coming_soon', 30),
  ]
  const groups = groupOffersByRegion(fifteenOffers)

  // 1. Server recommendedRegionCode wins when available
  assert.equal(
    resolveRecommendedRegionCode(groups, { recommendedRegionCode: 'sgp-singapore-1', timeZone: 'Europe/Berlin' }),
    'sgp-singapore-1',
  )
  // 2. Coming soon recommendedRegionCode falls back to timezone
  assert.equal(
    resolveRecommendedRegionCode(groups, { recommendedRegionCode: 'br-saopaulo-1', timeZone: 'America/Los_Angeles' }),
    'us-siliconvalley-2',
  )
  // 3. Coming soon timezone match falls back to first available region
  assert.equal(
    resolveRecommendedRegionCode(groups, { timeZone: 'America/Sao_Paulo' }),
    'cn-taiwan-2',
  )
  // 4. Timezone mapping sanity checks
  assert.equal(inferRecommendedRegionFromTimezone('Europe/Paris'), 'ger-frankfurt-1')
  assert.equal(inferRecommendedRegionFromTimezone('Asia/Taipei'), 'cn-taiwan-2')
  assert.equal(inferRecommendedRegionFromTimezone('Asia/Singapore'), 'sgp-singapore-1')
  assert.equal(inferRecommendedRegionFromTimezone('America/New_York'), 'us-siliconvalley-2')
  assert.equal(inferRecommendedRegionFromTimezone('America/Sao_Paulo'), 'br-saopaulo-1')
})

test('DedicatedRentalApiClient supports cancel, world download, world reset, console fetch/command, and recommendedRegionCode', async () => {
  const seen: Array<{ path: string; method?: string; idem: string | null; body?: string }> = []
  const client = new DedicatedRentalApiClient({
    baseUrl: 'https://api-staging.xmcl.app',
    getSession: () => ({ accessToken: 'bearer-tok' }),
    createIdempotencyKey: () => 'idem-ext',
    fetch: async (url, init) => {
      const u = new URL(String(url))
      seen.push({
        path: u.pathname,
        method: init?.method,
        idem: new Headers(init?.headers).get('Idempotency-Key'),
        body: typeof init?.body === 'string' ? init.body : undefined,
      })
      if (u.pathname === '/v1/dedicated-rental/offers') {
        return new Response(JSON.stringify({
          offers: [sampleOffer],
          dnsBaseDomain: 'play-staging.xmcl.app',
          recommendedRegionCode: 'cn-taiwan-2',
        }), { status: 200 })
      }
      if (u.pathname.endsWith('/world/download')) {
        return new Response(JSON.stringify({
          downloadUrl: 'https://r2.example/world.tar.zst',
          expiresAt: '2026-12-10T01:00:00Z',
          revisionId: 'rev_1',
          sizeBytes: 1024,
          sha256: 'abc',
        }), { status: 200 })
      }
      if (u.pathname.endsWith('/console') && init?.method === 'GET') {
        return new Response(JSON.stringify({ lines: ['[Server thread/INFO]: Done!'], cursor: 'c1' }), { status: 200 })
      }
      if (u.pathname.endsWith('/console') && init?.method === 'POST') {
        return new Response(JSON.stringify({ ok: true, output: 'Saved the game' }), { status: 200 })
      }
      return new Response(JSON.stringify({ serviceId: 'dsvc_1', status: 'cancelled' }), { status: 200 })
    },
  })

  const catalog = await client.listOffersCatalog()
  assert.equal(catalog.recommendedRegionCode, 'cn-taiwan-2')

  const cancelled = await client.cancelDedicatedRentalService('dsvc_1')
  assert.equal(cancelled.status, 'cancelled')

  const dl = await client.getDedicatedRentalWorldDownload('dsvc_1')
  assert.equal(dl.downloadUrl, 'https://r2.example/world.tar.zst')

  await client.resetDedicatedRentalWorld('dsvc_1')

  const logs = await client.getDedicatedRentalConsole('dsvc_1')
  assert.deepEqual(logs.lines, ['[Server thread/INFO]: Done!'])

  const cmd = await client.sendDedicatedRentalConsoleCommand('dsvc_1', 'save-all')
  assert.equal(cmd.output, 'Saved the game')

  assert.deepEqual(seen, [
    { path: '/v1/dedicated-rental/offers', method: 'GET', idem: null, body: undefined },
    { path: '/v1/dedicated-rental/services/dsvc_1/cancel', method: 'POST', idem: 'idem-ext', body: undefined },
    { path: '/v1/dedicated-rental/services/dsvc_1/world/download', method: 'GET', idem: null, body: undefined },
    { path: '/v1/dedicated-rental/services/dsvc_1/world/reset', method: 'POST', idem: 'idem-ext', body: undefined },
    { path: '/v1/dedicated-rental/services/dsvc_1/console', method: 'GET', idem: null, body: undefined },
    { path: '/v1/dedicated-rental/services/dsvc_1/console', method: 'POST', idem: null, body: JSON.stringify({ command: 'save-all' }) },
  ])
})
