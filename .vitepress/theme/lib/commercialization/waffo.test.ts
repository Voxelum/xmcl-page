import assert from 'node:assert/strict'
import test from 'node:test'
import { BillingApiClient } from './billing'
import { DedicatedFundingApiClient, DedicatedRentalApiClient } from './dedicatedRental'
import {
  estimateRuntimeHours,
  isOrderSettled,
  isWaffoCheckoutUrl,
  mapLocaleToWaffoLanguage,
} from './waffo'

test('mapLocaleToWaffoLanguage maps VitePress locales to exact Waffo CashierLanguage values', () => {
  assert.equal(mapLocaleToWaffoLanguage('zh'), 'zh-Hans')
  assert.equal(mapLocaleToWaffoLanguage('zh-CN'), 'zh-Hans')
  assert.equal(mapLocaleToWaffoLanguage('zh-TW'), 'zh-Hant-TW')
  assert.equal(mapLocaleToWaffoLanguage('zh-HK'), 'zh-Hant-HK')
  assert.equal(mapLocaleToWaffoLanguage('en'), 'en')
  assert.equal(mapLocaleToWaffoLanguage('jp'), 'ja-JP')
  assert.equal(mapLocaleToWaffoLanguage('ja'), 'ja-JP')
  assert.equal(mapLocaleToWaffoLanguage('ko'), 'ko-KR')
  assert.equal(mapLocaleToWaffoLanguage('es'), 'es-MX')
  assert.equal(mapLocaleToWaffoLanguage('es-MX'), 'es-MX')
  assert.equal(mapLocaleToWaffoLanguage('pt'), 'pt-BR')
  assert.equal(mapLocaleToWaffoLanguage('de'), 'en')
  assert.equal(mapLocaleToWaffoLanguage('fr'), 'en')
  assert.equal(mapLocaleToWaffoLanguage('uk'), 'en')
  assert.equal(mapLocaleToWaffoLanguage('unknown'), 'en')
})

test('isWaffoCheckoutUrl accepts only official HTTPS Waffo hosts', () => {
  assert.equal(isWaffoCheckoutUrl('https://checkout.waffo.ai/pay/123'), true)
  assert.equal(isWaffoCheckoutUrl('https://pancake.waffo.ai/session/abc'), true)
  assert.equal(isWaffoCheckoutUrl('http://checkout.waffo.ai/pay/123'), false)
  assert.equal(isWaffoCheckoutUrl('https://evil.example/checkout.waffo.ai'), false)
  assert.equal(isWaffoCheckoutUrl('not-a-url'), false)
})

test('estimateRuntimeHours calculates play hours from minor units', () => {
  assert.equal(estimateRuntimeHours(500, 21), 23.8)
  assert.equal(estimateRuntimeHours(1000, 21), 47.6)
  assert.equal(estimateRuntimeHours(0, 21), 0)
  assert.equal(estimateRuntimeHours(500, 0), 0)
})

test('isOrderSettled handles fulfillment and terminal statuses', () => {
  const base = {
    orderId: 'ord_1',
    cashAmount: { currency: 'USD', amountMinor: 899 },
    createdAt: '2026-01-01T00:00:00Z',
    updatedAt: '2026-01-01T00:00:00Z',
  }
  assert.equal(isOrderSettled({ ...base, status: 'pending' }), false)
  assert.equal(isOrderSettled({ ...base, status: 'completed', intent: { kind: 'starter_pack' } }), false)
  assert.equal(
    isOrderSettled({
      ...base,
      status: 'completed',
      intent: { kind: 'starter_pack' },
      fulfillment: { status: 'fulfilled', fulfilledAt: '2026-01-01T00:01:00Z', serviceId: 'dsvc_1' },
    }),
    true,
  )
  assert.equal(isOrderSettled({ ...base, status: 'cancelled' }), true)
})

test('BillingApiClient calls together-home checkout, starter-pack, and reactivate with Idempotency-Key', async () => {
  const seen: Array<{ path: string; method?: string; idem: string | null; body?: string }> = []
  const client = new BillingApiClient({
    baseUrl: 'https://api-staging.xmcl.app',
    getSession: () => ({ accessToken: 'tok' }),
    createIdempotencyKey: () => 'idem-waffo',
    fetch: async (url, init) => {
      const u = new URL(String(url))
      seen.push({
        path: u.pathname,
        method: init?.method,
        idem: new Headers(init?.headers).get('Idempotency-Key'),
        body: typeof init?.body === 'string' ? init.body : undefined,
      })
      return new Response(JSON.stringify({ orderId: 'ord_1', status: 'pending' }), { status: 201 })
    },
  })

  await client.createTogetherHomeCheckout({ mode: 'pass', months: 3, language: 'zh-Hans' })
  await client.createDedicatedStarterPackCheckout({
    offerId: 'together-camp-sjc',
    offerVersion: 1,
    name: 'Friends SMP',
    subdomain: ' Friends ',
    runtimeTopUpMinor: 500,
    language: 'en',
  })
  await client.reactivateXmclPlus()

  assert.deepEqual(seen.map(s => [s.method, s.path, s.idem]), [
    ['POST', '/v1/billing/waffo/together-home/checkout', 'idem-waffo'],
    ['POST', '/v1/billing/waffo/dedicated/starter-pack', 'idem-waffo'],
    ['POST', '/v1/xmcl-plus/reactivate', 'idem-waffo'],
  ])
  assert.equal(
    seen[0].body,
    JSON.stringify({ mode: 'pass', months: 3, language: 'zh-Hans' }),
  )
  assert.equal(
    seen[1].body,
    JSON.stringify({
      offerId: 'together-camp-sjc',
      offerVersion: '1',
      name: 'Friends SMP',
      subdomain: 'friends',
      runtimeTopUpMinor: 500,
      language: 'en',
    }),
  )
})

test('DedicatedRentalApiClient manages funding links and DedicatedFundingApiClient works without auth', async () => {
  const ownerCalls: Array<{ method?: string; path: string; idem: string | null }> = []
  const ownerClient = new DedicatedRentalApiClient({
    baseUrl: 'https://api-staging.xmcl.app',
    getSession: () => ({ accessToken: 'tok' }),
    createIdempotencyKey: () => 'idem-link',
    fetch: async (url, init) => {
      ownerCalls.push({
        method: init?.method,
        path: new URL(String(url)).pathname,
        idem: new Headers(init?.headers).get('Idempotency-Key'),
      })
      if (init?.method === 'DELETE') {
        return new Response(JSON.stringify({ enabled: false }), { status: 200 })
      }
      return new Response(JSON.stringify({ shareCode: 'abc123', enabled: true, totalContributedMinor: 1500, contributionCount: 2 }), { status: 200 })
    },
  })

  const fetched = await ownerClient.getFundingLink('dsvc_1')
  assert.equal(fetched.shareEnabled, true)
  assert.equal(fetched.enabled, true)
  assert.equal(fetched.shareCode, 'abc123')
  const rotated = await ownerClient.createOrRotateFundingLink('dsvc_1', { rotate: true })
  assert.equal(rotated.shareEnabled, true)
  const disabled = await ownerClient.disableFundingLink('dsvc_1')
  assert.equal(disabled.shareEnabled, false)
  assert.equal(disabled.enabled, false)

  assert.deepEqual(ownerCalls, [
    { method: 'GET', path: '/v1/dedicated-rental/services/dsvc_1/funding-link', idem: null },
    { method: 'POST', path: '/v1/dedicated-rental/services/dsvc_1/funding-link', idem: 'idem-link' },
    { method: 'DELETE', path: '/v1/dedicated-rental/services/dsvc_1/funding-link', idem: 'idem-link' },
  ])

  const publicCalls: Array<{ method?: string; path: string; auth: string | null; idem: string | null }> = []
  const publicClient = new DedicatedFundingApiClient({
    baseUrl: 'https://api-staging.xmcl.app',
    createIdempotencyKey: () => 'idem-pub',
    fetch: async (url, init) => {
      const h = new Headers(init?.headers)
      publicCalls.push({
        method: init?.method,
        path: new URL(String(url)).pathname,
        auth: h.get('Authorization'),
        idem: h.get('Idempotency-Key'),
      })
      return new Response(JSON.stringify({ ok: true }), { status: 200 })
    },
  })

  await publicClient.getSummary('abc123')
  await publicClient.createOrder('abc123', { amountMinor: 1000, contributorLabel: 'Alex' })
  await publicClient.getOrderStatus('abc123', 'ord_9')

  assert.deepEqual(publicCalls, [
    { method: 'GET', path: '/v1/public/dedicated-funding/abc123', auth: null, idem: null },
    { method: 'POST', path: '/v1/public/dedicated-funding/abc123/orders', auth: null, idem: 'idem-pub' },
    { method: 'GET', path: '/v1/public/dedicated-funding/abc123/orders/ord_9', auth: null, idem: null },
  ])
})
