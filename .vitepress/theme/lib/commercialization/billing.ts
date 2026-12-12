import {
  createBrowserId,
  dpopJsonRequest,
  type DpopErrorFactory,
  type DpopRequestAuthOptions,
} from './dpopFetch'

export type BillingUsageResource = 'server_time' | 'ai_request' | 'ai_tokens' | 'storage_retention'
export type BillingMeterUnit = 'second' | 'hour' | 'request' | 'token' | 'byte_second'

export interface Money {
  currency: string
  amountMinor: number
}

export interface BillingBalance {
  accountId: string
  available: Money
  reserved: Money
}

export interface CashRate {
  rateVersion: number
  resource: BillingUsageResource
  unit: BillingMeterUnit
  amountMinorPerUnit: number
  effectiveAt: string
  retiredAt?: string
}

export type WaffoOrderStatus =
  | 'approval_required'
  | 'pending'
  | 'completed'
  | 'cancelled'
  | 'refunded'
  | 'disputed'
  | 'failed'

export interface WaffoOrderFulfillment {
  status: 'fulfilled' | 'failed'
  fulfilledAt: string
  serviceId?: string
  subscriptionId?: string
  errorCode?: string
}

export interface WaffoOrder {
  orderId: string
  status: WaffoOrderStatus
  cashAmount: Money
  approvalUrl?: string
  createdAt: string
  updatedAt: string
  providerReference?: string
  intent?: Record<string, unknown>
  fulfillment?: WaffoOrderFulfillment
}

export interface LedgerEntry {
  ledgerEntryId: string
  kind:
    | 'waffo_credit'
    | 'reservation'
    | 'reservation_release'
    | 'usage_charge'
    | 'shared_base_fee'
    | 'shared_runtime_fee'
    | 'plus_base_fee'
    | 'refund'
    | 'balance_adjust'
  amount: Money
  occurredAt: string
  referenceId: string
}

export interface UsageSettlement {
  settlementId: string
  usageEventId: string
  rateVersion: number
  charged: Money
  status: 'settled' | 'rejected' | 'pending'
  action: 'continue' | 'stop_required'
}

export interface BillingPage<T> {
  items: T[]
  nextCursor?: string
}

export interface CreateWaffoOrderInput {
  cashAmount: Money
  idempotencyKey?: string
}

export interface XmclPlusPassOption {
  months: 1 | 3 | 12
  amountMinor: number
}

export interface XmclPlusCheckoutModes {
  subscription: { enabled: boolean; paymentMethods: string[] }
  directPass: { enabled: boolean; paymentMethods: string[] }
}

export interface XmclPlusOffer {
  offerId: 'xmcl-plus'
  displayName: string
  monthlyPriceMinor: number
  aiUnitsPerPeriod: number
  aiEscalationsPerPeriod?: number
  turnEgressBytesPerPeriod: number
  serverAiUnitsPerPeriod: number
  currency: string
  monthlyPrice: Money
  passOptions?: XmclPlusPassOption[]
  checkoutModes?: XmclPlusCheckoutModes
}

export interface XmclPlusSubscription {
  subscriptionId: string
  accountId: string
  status: 'active' | 'payment_due' | 'cancelled'
  currentPeriodStartedAt: string
  currentPeriodEndsAt: string
  createdAt: string
  updatedAt: string
  cancelAtPeriodEnd?: true
  billingSource?: 'wallet' | 'waffo_subscription'
  providerOrderId?: string
  paymentMethod?: string
  paymentLast4?: string
}

export interface TogetherHomeCheckoutInput {
  mode: 'subscription' | 'pass'
  months?: 1 | 3 | 12
  language?: string
  successUrl?: string
  idempotencyKey?: string
}

export interface DedicatedStarterPackCheckoutInput {
  offerId: string
  offerVersion: string | number
  name?: string
  subdomain?: string
  runtimeTopUpMinor?: number
  language?: string
  successUrl?: string
  idempotencyKey?: string
}

export interface XmclPlusAllowanceSource {
  source: 'plus' | 'shared_hosting' | 'dedicated_rental' | (string & {})
  referenceId: string
  aiUnits: number
  turnEgressBytes: number
  aiEscalations?: number
  periodStartedAt: string
  periodEndsAt: string
}

export interface XmclPlusAllowances {
  sources: XmclPlusAllowanceSource[]
  aiUnits: XmclPlusAllowance
  turnEgressBytes: XmclPlusAllowance
  aiEscalations?: XmclPlusAllowance & { perServicePerPeriod?: number; perPlusPerPeriod?: number }
}

export interface XmclPlusAllowance {
  included: number
  consumed: number
  remaining: number
  meteringStatus: 'not_configured' | 'active'
}

export interface BillingApi {
  getBalance(): Promise<BillingBalance>
  getRates(): Promise<CashRate[]>
  listOrders(): Promise<BillingPage<WaffoOrder>>
  getOrder(orderId: string): Promise<WaffoOrder>
  listLedger(): Promise<BillingPage<LedgerEntry>>
  listUsage(): Promise<BillingPage<UsageSettlement>>
  createWaffoOrder(input: CreateWaffoOrderInput): Promise<WaffoOrder>
  getXmclPlusOffer(): Promise<XmclPlusOffer>
  getXmclPlusStatus(): Promise<XmclPlusSubscription | null>
  getXmclPlusAllowances(): Promise<XmclPlusAllowances>
  subscribeXmclPlus(): Promise<XmclPlusSubscription>
  cancelXmclPlus(): Promise<XmclPlusSubscription>
  reactivateXmclPlus(): Promise<XmclPlusSubscription>
  createTogetherHomeCheckout(input: TogetherHomeCheckoutInput): Promise<WaffoOrder>
  createDedicatedStarterPackCheckout(input: DedicatedStarterPackCheckoutInput): Promise<WaffoOrder>
}

export class BillingApiError extends Error {
  constructor(
    message: string,
    readonly status: number,
    readonly code?: string,
    readonly requestId?: string,
  ) {
    super(message)
    this.name = 'BillingApiError'
  }
}

export interface BillingApiOptions extends DpopRequestAuthOptions {
  baseUrl: string
  createIdempotencyKey?: () => string
}

const BILLING_ERROR_FACTORY: DpopErrorFactory<BillingApiError> = {
  authRequired: () => new BillingApiError('Sign in to view billing information.', 401, 'authentication_required'),
  networkError: () => new BillingApiError('The billing service could not be reached.', 0, 'network_error'),
  httpError: (status, message, code, requestId) => new BillingApiError(message, status, code, requestId),
  isInstance: (error): error is BillingApiError => error instanceof BillingApiError,
  getStatus: (error) => error.status,
  getCode: (error) => error.code,
}

/**
 * Browser-only Billing adapter.
 */
export class BillingApiClient implements BillingApi {
  private readonly createIdempotencyKey: () => string

  constructor(private readonly options: BillingApiOptions) {
    this.createIdempotencyKey = options.createIdempotencyKey ?? (() => createBrowserId('billing'))
  }

  getBalance() {
    return this.read<BillingBalance>('/v1/billing/balance')
  }

  getRates() {
    return this.read<CashRate[]>('/v1/billing/rates')
  }

  listOrders() {
    return this.read<WaffoOrder[] | BillingPage<WaffoOrder>>('/v1/billing/orders')
      .then((result) => Array.isArray(result) ? { items: result } : result)
  }

  getOrder(orderId: string) {
    return this.read<WaffoOrder>(`/v1/billing/orders/${encodeURIComponent(orderId)}`)
  }

  listLedger() {
    return this.read<BillingPage<LedgerEntry>>('/v1/billing/ledger')
  }

  listUsage() {
    return this.read<BillingPage<UsageSettlement>>('/v1/billing/usage')
  }

  createWaffoOrder(input: CreateWaffoOrderInput) {
    assertMoney(input.cashAmount)
    if (input.cashAmount.amountMinor < 1) throw new Error('A Waffo top-up amount must be positive.')

    // This key represents the user intent, not an individual network attempt.
    const idempotencyKey = input.idempotencyKey ?? this.createIdempotencyKey()
    return this.request<WaffoOrder>('/v1/billing/waffo/orders', {
      method: 'POST',
      body: JSON.stringify({ amountMinor: input.cashAmount.amountMinor }),
      idempotencyKey,
    })
  }

  getXmclPlusOffer() {
    return this.read<XmclPlusOffer>('/v1/xmcl-plus/offer')
  }

  getXmclPlusStatus() {
    return this.read<XmclPlusSubscription | null>('/v1/xmcl-plus/status')
  }

  getXmclPlusAllowances() {
    return this.read<XmclPlusAllowances>('/v1/xmcl-plus/allowances')
  }

  subscribeXmclPlus() {
    return this.request<XmclPlusSubscription>('/v1/xmcl-plus/subscribe', {
      method: 'POST',
      idempotencyKey: this.createIdempotencyKey(),
    })
  }

  cancelXmclPlus() {
    return this.request<XmclPlusSubscription>('/v1/xmcl-plus/cancel', {
      method: 'POST',
      idempotencyKey: this.createIdempotencyKey(),
    })
  }

  reactivateXmclPlus() {
    return this.request<XmclPlusSubscription>('/v1/xmcl-plus/reactivate', {
      method: 'POST',
      idempotencyKey: this.createIdempotencyKey(),
    })
  }

  createTogetherHomeCheckout(input: TogetherHomeCheckoutInput) {
    const idempotencyKey = input.idempotencyKey ?? this.createIdempotencyKey()
    return this.request<WaffoOrder>('/v1/billing/waffo/together-home/checkout', {
      method: 'POST',
      body: JSON.stringify({
        mode: input.mode,
        ...(input.months !== undefined ? { months: input.months } : {}),
        ...(input.language ? { language: input.language } : {}),
        ...(input.successUrl ? { successUrl: input.successUrl } : {}),
      }),
      idempotencyKey,
    })
  }

  createDedicatedStarterPackCheckout(input: DedicatedStarterPackCheckoutInput) {
    const idempotencyKey = input.idempotencyKey ?? this.createIdempotencyKey()
    return this.request<WaffoOrder>('/v1/billing/waffo/dedicated/starter-pack', {
      method: 'POST',
      body: JSON.stringify({
        offerId: input.offerId,
        offerVersion: String(input.offerVersion),
        ...(input.name?.trim() ? { name: input.name.trim() } : {}),
        ...(input.subdomain?.trim() ? { subdomain: input.subdomain.trim().toLowerCase() } : {}),
        ...(input.runtimeTopUpMinor !== undefined ? { runtimeTopUpMinor: input.runtimeTopUpMinor } : {}),
        ...(input.language ? { language: input.language } : {}),
        ...(input.successUrl ? { successUrl: input.successUrl } : {}),
      }),
      idempotencyKey,
    })
  }

  private read<T>(path: string) {
    return this.request<T>(path, { method: 'GET' })
  }

  private request<T>(path: string, init: { method: 'GET' | 'POST'; body?: string; idempotencyKey?: string }): Promise<T> {
    return dpopJsonRequest(
      this.options.baseUrl,
      path,
      init,
      {
        ...this.options,
        retryAttempts: this.options.retryAttempts ?? 1,
        createRequestId: this.options.createRequestId ?? (() => createBrowserId('billing')),
      },
      BILLING_ERROR_FACTORY,
      'Billing request',
    )
  }
}

export function formatIsoMoney(money: Money, locale = 'en-US') {
  assertMoney(money)
  const fractionDigits = new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: money.currency,
  }).resolvedOptions().maximumFractionDigits ?? 2
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: money.currency,
  }).format(money.amountMinor / 10 ** fractionDigits)
}

function assertMoney(money: Money) {
  if (!/^[A-Z]{3}$/.test(money.currency) || !Number.isSafeInteger(money.amountMinor)) {
    throw new Error('Money must use an ISO 4217 currency and a safe integer amountMinor.')
  }
}
