import assert from 'node:assert/strict'
import test from 'node:test'
import {
  advanceDedicatedRentalStep,
  DedicatedRentalApiClient,
  DEFAULT_DEDICATED_FALLBACK_OFFERS,
  DEFAULT_DEDICATED_PLAYER_TIER,
  DEFAULT_EXAMPLE_WEEKLY_HOURS,
  estimateMonthlySavingsForWeeklyHours,
  estimateMonthlyTotalForWeeklyHours,
  formatDedicatedAddress,
  getDedicatedPlayerTierOptionsForRegion,
  getDedicatedTierLimits,
  groupDedicatedOffersByRegion,
  inferNearestDedicatedRegion,
  isDedicatedTransitionalStage,
  resolveDedicatedOfferForTier,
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
  assert.equal(sanitizeSubdomainSuggestion('api-staging'), '')
  assert.equal(sanitizeSubdomainSuggestion('play-staging'), '')
  assert.equal(sanitizeSubdomainSuggestion('a'.repeat(40)), 'a'.repeat(32))
})

test('getDedicatedTierLimits returns tier-specific view distance and player caps', () => {
  assert.deepEqual(getDedicatedTierLimits('camp'), { maxViewDistance: 10, maxPlayers: 10 })
  assert.deepEqual(getDedicatedTierLimits('lodge'), { maxViewDistance: 12, maxPlayers: 20 })
  assert.deepEqual(getDedicatedTierLimits('village'), { maxViewDistance: 16, maxPlayers: 40 })
  assert.deepEqual(getDedicatedTierLimits(undefined), { maxViewDistance: 10, maxPlayers: 10 })
})

test('estimateMonthlyTotalForWeeklyHours calculates base + 4 weeks of hourly play', () => {
  const byId = new Map(DEFAULT_DEDICATED_FALLBACK_OFFERS.map((o) => [o.offerId, o]))
  assert.equal(DEFAULT_EXAMPLE_WEEKLY_HOURS, 8)
  // Silicon Valley (8 hrs/wk = 32 hrs/mo)
  assert.equal(estimateMonthlyTotalForWeeklyHours(byId.get('together-camp-sjc')!), 1071)
  assert.equal(estimateMonthlyTotalForWeeklyHours(byId.get('together-lodge-sjc')!), 1487)
  assert.equal(estimateMonthlyTotalForWeeklyHours(byId.get('together-village-sjc')!), 2031)
  // Taipei II (8 hrs/wk = 32 hrs/mo)
  assert.equal(estimateMonthlyTotalForWeeklyHours(byId.get('together-camp-tpe')!), 1231)
  assert.equal(estimateMonthlyTotalForWeeklyHours(byId.get('together-lodge-tpe')!), 1775)
  assert.equal(estimateMonthlyTotalForWeeklyHours(byId.get('together-village-tpe')!), 2447)
  // Custom weekly hours
  assert.equal(estimateMonthlyTotalForWeeklyHours(byId.get('together-camp-fra')!, 6), 399 + 24 * 24)
})

test('estimateMonthlySavingsForWeeklyHours compares against generic monthly hosting baselines', () => {
  const byId = new Map(DEFAULT_DEDICATED_FALLBACK_OFFERS.map((o) => [o.offerId, o]))
  assert.equal(estimateMonthlySavingsForWeeklyHours(byId.get('together-camp-sjc')!), 719)
  assert.equal(estimateMonthlySavingsForWeeklyHours(byId.get('together-camp-tpe')!), 559)
  assert.equal(estimateMonthlySavingsForWeeklyHours(byId.get('together-lodge-sjc')!), 893)
  assert.equal(estimateMonthlySavingsForWeeklyHours(byId.get('together-village-sjc')!), 1469)
  assert.equal(
    estimateMonthlySavingsForWeeklyHours({
      ...byId.get('together-camp-sjc')!,
      billingMode: 'monthly_flat',
    }),
    0,
  )
})

test('groupDedicatedOffersByRegion groups 5 regions in tier order with min hourly rate', () => {
  const groups = groupDedicatedOffersByRegion(DEFAULT_DEDICATED_FALLBACK_OFFERS)
  assert.equal(groups.length, 5)
  const sv = groups.find((g) => g.regionCode === 'us-siliconvalley-2')!
  assert.equal(sv.regionName, 'Silicon Valley II')
  assert.equal(sv.minHourlyMinor, 21)
  assert.deepEqual(sv.offers.map((o) => o.tier), ['camp', 'lodge', 'village'])
})

test('inferNearestDedicatedRegion prioritizes backend recommendation, then timezone, then locale', () => {
  const available = ['cn-taiwan-2', 'ger-frankfurt-1', 'us-siliconvalley-2', 'sgp-singapore-1', 'br-saopaulo-1']
  assert.equal(
    inferNearestDedicatedRegion({ recommendedRegionCode: 'ger-frankfurt-1', timeZone: 'Asia/Shanghai', availableRegionCodes: available }),
    'ger-frankfurt-1',
  )
  assert.equal(
    inferNearestDedicatedRegion({ timeZone: 'America/Los_Angeles', availableRegionCodes: available }),
    'us-siliconvalley-2',
  )
  assert.equal(
    inferNearestDedicatedRegion({ timeZone: 'Asia/Singapore', availableRegionCodes: available }),
    'sgp-singapore-1',
  )
  assert.equal(
    inferNearestDedicatedRegion({ locale: 'pt-BR', availableRegionCodes: available }),
    'br-saopaulo-1',
  )
  assert.equal(
    inferNearestDedicatedRegion({ locale: 'zh-CN', availableRegionCodes: available }),
    'cn-taiwan-2',
  )
})

test('getDedicatedPlayerTierOptionsForRegion returns ordered player-count tiers with lodge recommended', () => {
  const options = getDedicatedPlayerTierOptionsForRegion(DEFAULT_DEDICATED_FALLBACK_OFFERS, 'us-siliconvalley-2')
  assert.deepEqual(options.map((o) => o.tier), ['camp', 'lodge', 'village'])
  assert.equal(DEFAULT_DEDICATED_PLAYER_TIER, 'lodge')
  assert.deepEqual(options.map((o) => o.recommended), [false, true, false])
  assert.deepEqual(options.map((o) => o.offer.offerId), [
    'together-camp-sjc',
    'together-lodge-sjc',
    'together-village-sjc',
  ])
})

test('resolveDedicatedOfferForTier resolves exact offerId per region and handles partial tier subsets', () => {
  const lodgeTpe = resolveDedicatedOfferForTier(DEFAULT_DEDICATED_FALLBACK_OFFERS, 'cn-taiwan-2')
  assert.equal(lodgeTpe?.offerId, 'together-lodge-tpe')

  const campFra = resolveDedicatedOfferForTier(DEFAULT_DEDICATED_FALLBACK_OFFERS, 'ger-frankfurt-1', 'camp')
  assert.equal(campFra?.offerId, 'together-camp-fra')

  const villageSgp = resolveDedicatedOfferForTier(DEFAULT_DEDICATED_FALLBACK_OFFERS, 'sgp-singapore-1', 'village')
  assert.equal(villageSgp?.offerId, 'together-village-sin')

  // Partial subset: region only has camp & village, requesting lodge falls back to first available in that region
  const subsetOffers = DEFAULT_DEDICATED_FALLBACK_OFFERS.filter(
    (o) => !(o.regionCode === 'us-siliconvalley-2' && o.tier === 'lodge'),
  )
  const subsetOptions = getDedicatedPlayerTierOptionsForRegion(subsetOffers, 'us-siliconvalley-2')
  assert.deepEqual(subsetOptions.map((o) => o.tier), ['camp', 'village'])
  const fallbackInRegion = resolveDedicatedOfferForTier(subsetOffers, 'us-siliconvalley-2', 'lodge')
  assert.equal(fallbackInRegion?.offerId, 'together-camp-sjc')
})

