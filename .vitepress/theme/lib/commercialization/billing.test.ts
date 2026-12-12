import assert from 'node:assert/strict'
import test from 'node:test'
import { BillingApiClient, formatIsoMoney } from './billing'

test('Billing client authenticates reads and retains the idempotency key across a retry', async () => {
  const requests: RequestInit[] = []
  const api = new BillingApiClient({
    baseUrl: 'https://billing.example.test',
    getSessionBearer: () => 'session-token',
    createRequestId: (() => {
      let index = 0
      return () => `request-${++index}`
    })(),
    createIdempotencyKey: () => 'intent-1',
    fetch: async (_url, init) => {
      requests.push(init ?? {})
      if (requests.length === 1) {
        return new Response(JSON.stringify({ error: 'payment_provider_unavailable', message: 'Retry me.' }), { status: 503 })
      }
      return new Response(JSON.stringify({
        orderId: 'order-1',
        status: 'approval_required',
        cashAmount: { currency: 'USD', amountMinor: 1000 },
        approvalUrl: 'https://pancake.waffo.ai/store/xmcl/checkout/order-1',
        createdAt: '2026-07-22T10:00:00Z',
        updatedAt: '2026-07-22T10:00:00Z',
      }), { status: 200 })
    },
  })

  const order = await api.createWaffoOrder({ cashAmount: { currency: 'USD', amountMinor: 1000 } })
  assert.equal(order.orderId, 'order-1')
  assert.equal(requests.length, 2)
  assert.equal(new Headers(requests[0].headers).get('Authorization'), 'Bearer session-token')
  assert.equal(new Headers(requests[0].headers).get('Idempotency-Key'), 'intent-1')
  assert.equal(new Headers(requests[1].headers).get('Idempotency-Key'), 'intent-1')
  assert.equal(requests[0].body, JSON.stringify({ amountMinor: 1000 }))
  assert.deepEqual(
    [new Headers(requests[0].headers).get('X-Request-Id'), new Headers(requests[1].headers).get('X-Request-Id')],
    ['request-1', 'request-2'],
  )
})

test('Billing money formatting uses ISO currency minor units', () => {
  assert.equal(formatIsoMoney({ currency: 'USD', amountMinor: 1234 }, 'en-US'), '$12.34')
  assert.equal(formatIsoMoney({ currency: 'JPY', amountMinor: 1234 }, 'en-US'), '¥1,234')
})

test('Billing client sends a fresh DPoP proof for a DPoP-bound session', async () => {
  let proofOptions: { method: string; url: string; accessToken?: string } | undefined
  const api = new BillingApiClient({
    baseUrl: 'https://billing.example.test',
    getSession: () => ({
      accessToken: 'dpop-session-token',
      tokenType: 'DPoP',
      cnf: { jkt: 'browser-key-thumbprint' },
    }),
    createDpopProof: async (options) => {
      proofOptions = options
      return 'signed-dpop-proof'
    },
    fetch: async (_url, init) => {
      const headers = new Headers(init?.headers)
      assert.equal(headers.get('Authorization'), 'DPoP dpop-session-token')
      assert.equal(headers.get('DPoP'), 'signed-dpop-proof')
      return new Response(JSON.stringify({
        accountId: 'account-1',
        available: { currency: 'USD', amountMinor: 0 },
        reserved: { currency: 'USD', amountMinor: 0 },
      }), { status: 200 })
    },
  })

  await api.getBalance()
  assert.deepEqual(proofOptions, {
    method: 'GET',
    url: 'https://billing.example.test/v1/billing/balance',
    accessToken: 'dpop-session-token',
  })
})

test('Billing client refreshes an invalid access token and retries with the new session', async () => {
  const authorization: string[] = []
  let refreshes = 0
  const api = new BillingApiClient({
    baseUrl: 'https://billing.example.test',
    getSession: () => ({
      accessToken: 'stale-token',
      tokenType: 'DPoP',
      cnf: { jkt: 'browser-key-thumbprint' },
    }),
    refreshSession: async () => {
      refreshes += 1
      return {
        accessToken: 'refreshed-token',
        tokenType: 'DPoP',
        cnf: { jkt: 'browser-key-thumbprint' },
      }
    },
    createDpopProof: async () => 'signed-dpop-proof',
    fetch: async (_url, init) => {
      authorization.push(new Headers(init?.headers).get('Authorization') ?? '')
      if (authorization.length === 1) {
        return new Response(JSON.stringify({ error: 'invalid_access_token' }), { status: 401 })
      }
      return new Response(JSON.stringify({
        accountId: 'account-1',
        available: { currency: 'USD', amountMinor: 0 },
        reserved: { currency: 'USD', amountMinor: 0 },
      }), { status: 200 })
    },
  })

  await api.getBalance()

  assert.equal(refreshes, 1)
  assert.deepEqual(authorization, ['DPoP stale-token', 'DPoP refreshed-token'])
})

test('Billing client preserves a base path in requests and DPoP proofs', async () => {
  const requests: string[] = []
  const proofs: Array<{ method: string; url: string; accessToken?: string }> = []
  const api = new BillingApiClient({
    baseUrl: 'https://billing.example.test/api',
    getSession: () => ({
      accessToken: 'dpop-session-token',
      tokenType: 'DPoP',
      cnf: { jkt: 'browser-key-thumbprint' },
    }),
    createDpopProof: async (options) => {
      proofs.push(options)
      return 'signed-dpop-proof'
    },
    fetch: async (url) => {
      requests.push(String(url))
      return new Response(JSON.stringify({ items: [] }), { status: 200 })
    },
  })

  await api.listOrders()

  assert.deepEqual(requests, [
    'https://billing.example.test/api/v1/billing/orders',
  ])
  assert.deepEqual(proofs, [{
    method: 'GET',
    url: 'https://billing.example.test/api/v1/billing/orders',
    accessToken: 'dpop-session-token',
  }])
})

test('Billing client reads and mutates XMCL Plus with idempotency', async () => {
  const requests: Array<{ url: string; init: RequestInit }> = []
  const api = new BillingApiClient({
    baseUrl: 'https://billing.example.test',
    getSessionBearer: () => 'session-token',
    createIdempotencyKey: () => 'plus-intent-1',
    fetch: async (url, init) => {
      requests.push({ url: String(url), init: init ?? {} })
      return new Response(JSON.stringify(null), { status: 200 })
    },
  })

  await api.getXmclPlusOffer()
  await api.getXmclPlusStatus()
  await api.getXmclPlusAllowances()
  await api.subscribeXmclPlus()
  await api.cancelXmclPlus()

  assert.deepEqual(requests.map(request => request.url), [
    'https://billing.example.test/v1/xmcl-plus/offer',
    'https://billing.example.test/v1/xmcl-plus/status',
    'https://billing.example.test/v1/xmcl-plus/allowances',
    'https://billing.example.test/v1/xmcl-plus/subscribe',
    'https://billing.example.test/v1/xmcl-plus/cancel',
  ])
  assert.equal(new Headers(requests[3].init.headers).get('Idempotency-Key'), 'plus-intent-1')
  assert.equal(new Headers(requests[4].init.headers).get('Idempotency-Key'), 'plus-intent-1')
})
