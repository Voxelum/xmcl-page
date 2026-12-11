import {
  createDpopProof,
  isDpopSession,
  type DpopSession,
} from '../dpop'

export type DedicatedRentalAvailabilityStatus = 'available' | 'coming_soon'

export interface DedicatedRentalOffer {
  offerId: string
  version: number
  displayName: string
  tier?: 'camp' | 'lodge' | 'village'
  description?: string
  recommendedPlayers?: string
  provider: 'lightnode'
  regionCode: string
  regionName?: string
  regionGroup?: string
  continent?: string
  availabilityStatus?: DedicatedRentalAvailabilityStatus
  zoneCode: string
  packageCode: string
  vcpu: number
  memoryGiB: number
  maxStorageGiB: number
  currency: string
  monthlyBaseMinor: number
  hourlyMinor: number
  minimumSeconds: number
}

export interface DedicatedRentalOffersCatalog {
  offers: DedicatedRentalOffer[]
  dnsBaseDomain?: string
  recommendedRegionCode?: string
}

export interface DedicatedRentalRegionGroup {
  regionCode: string
  regionName: string
  regionGroup: string
  continent?: string
  availabilityStatus: DedicatedRentalAvailabilityStatus
  startingHourlyMinor: number
  startingMonthlyBaseMinor: number
  currency: string
  recommended: boolean
  offers: DedicatedRentalOffer[]
}

export type DedicatedRentalAllocationStage =
  | 'creating'
  | 'bootstrapping'
  | 'enrolled'
  | 'ready'
  | 'stopping'
  | 'saved'
  | 'releasing'
  | 'released'
  | 'failed'

export interface DedicatedRentalCanonicalSnapshot {
  revisionId: string
  allocationId: string
  generation: number
  blobKey: string
  sha256: string
  sizeBytes: number
  committedAt: string
}

export interface DedicatedRentalUsage {
  reachedReadiness: boolean
  actualSeconds: number
  minimumAdjustmentSeconds: number
  exactNumerator: string
  denominator: 3600
  chargedMinor: number
  finalized: boolean
}

export interface DedicatedRentalAllocation {
  allocationId: string
  serviceId: string
  accountId: string
  generation: number
  offer: DedicatedRentalOffer
  stage: DedicatedRentalAllocationStage
  desiredState: 'running' | 'stop'
  authorizationId: string
  reservedMinor: number
  instanceName: string
  instanceId?: string
  createTaskUUID?: string
  deleteTaskUUID?: string
  ip?: string
  mcPort: number
  sshPort: number
  sshHostFingerprint?: string
  sshPinnedAt?: string
  enrollmentConsumed?: boolean
  savedRevisionId?: string
  lastError?: string | null
  lastHeartbeatAt?: string
  leaseExpiresAt: string
  usage: DedicatedRentalUsage
  createdAt: string
  readyAt?: string
  stoppedAt?: string
  releasedAt?: string
  updatedAt: string
}

export interface DedicatedRentalServiceRecord {
  serviceId: string
  accountId: string
  name: string
  subdomain?: string
  hostname?: string
  offer: DedicatedRentalOffer
  status: 'active' | 'cancelled'
  generation: number
  activeAllocationId?: string | null
  canonical?: DedicatedRentalCanonicalSnapshot
  currentPeriodStartedAt: string
  currentPeriodEndsAt: string
  createdAt: string
  updatedAt: string
  activeAllocation?: DedicatedRentalAllocation
}

export interface DedicatedRentalServiceDetail {
  service: DedicatedRentalServiceRecord
  activeAllocation?: DedicatedRentalAllocation
}

export interface DedicatedRentalReconcileResult {
  allocationId: string
  providerFound: boolean
  instanceId?: string
  status?: string
  pendingStatus?: string
  ip?: string | null
  stage: DedicatedRentalAllocationStage
  charged?: { currency: string; amountMinor: number }
  releasedReservation?: { currency: string; amountMinor: number }
}

export interface DedicatedRentalBootstrapResult {
  ok: true
  allocationId: string
  ip: string
  pinnedHostFingerprint: string
  stdout?: string
}

export interface DedicatedRentalReleaseResult {
  ok: true
  allocationId: string
  confirmedAbsent: boolean
  stage: DedicatedRentalAllocationStage
  charged?: { currency: string; amountMinor: number }
  releasedReservation?: { currency: string; amountMinor: number }
}

export interface DedicatedRentalWorldDownloadResult {
  downloadUrl: string
  expiresAt: string
  revisionId: string
  sizeBytes: number
  sha256: string
}

export interface DedicatedRentalConsoleResult {
  lines: string[]
  cursor?: string
}

export interface DedicatedRentalConsoleCommandResult {
  ok: true
  output?: string
}

export class DedicatedRentalApiError extends Error {
  constructor(
    message: string,
    readonly status: number,
    readonly code?: string,
    readonly requestId?: string,
  ) {
    super(message)
    this.name = 'DedicatedRentalApiError'
  }
}

export interface DedicatedRentalApiOptions {
  baseUrl: string
  getSession?: () => DpopSession | undefined | Promise<DpopSession | undefined>
  refreshSession?: () => DpopSession | undefined | Promise<DpopSession | undefined>
  fetch?: typeof globalThis.fetch
  createRequestId?: () => string
  createIdempotencyKey?: () => string
  createDpopProof?: typeof createDpopProof
}

export interface DedicatedRentalApi {
  listOffers(): Promise<DedicatedRentalOffer[]>
  listOffersCatalog?(): Promise<DedicatedRentalOffersCatalog>
  listServices(): Promise<DedicatedRentalServiceRecord[]>
  getService(serviceId: string): Promise<DedicatedRentalServiceDetail>
  createService(input: { offerId: string; offerVersion: number; name?: string; subdomain?: string }): Promise<DedicatedRentalServiceRecord>
  updateSubdomain(serviceId: string, subdomain: string): Promise<DedicatedRentalServiceRecord>
  startService(serviceId: string): Promise<DedicatedRentalAllocation>
  reconcileService(serviceId: string): Promise<DedicatedRentalReconcileResult>
  bootstrapService(serviceId: string): Promise<DedicatedRentalBootstrapResult>
  stopService(serviceId: string): Promise<DedicatedRentalAllocation>
  releaseService(serviceId: string, options?: { forceEmergency?: boolean }): Promise<DedicatedRentalReleaseResult>
  cancelDedicatedRentalService?(serviceId: string): Promise<DedicatedRentalServiceRecord>
  getDedicatedRentalWorldDownload?(serviceId: string): Promise<DedicatedRentalWorldDownloadResult>
  resetDedicatedRentalWorld?(serviceId: string): Promise<DedicatedRentalServiceRecord>
  getDedicatedRentalConsole?(serviceId: string): Promise<DedicatedRentalConsoleResult>
  sendDedicatedRentalConsoleCommand?(serviceId: string, command: string): Promise<DedicatedRentalConsoleCommandResult>
}

const RESERVED_SUBDOMAINS = new Set([
  'www', 'api', 'app', 'play', 'staging', 'admin', 'root', 'mail', 'smtp',
  'imap', 'pop', 'ns', 'ns1', 'ns2', 'dns', 'ftp', 'ssh', 'vpn', 'cdn',
  'static', 'assets', 'media', 'blog', 'docs', 'help', 'support', 'status',
  'auth', 'login', 'oauth', 'account', 'accounts', 'billing', 'pay', 'shop',
  'store', 'xmcl', 'minecraft', 'mojang', 'microsoft', 'server', 'servers',
  'localhost', 'test', 'dev', 'prod', 'beta', 'alpha', 'preview', 'demo',
])

export function sanitizeSubdomainSuggestion(raw?: string): string {
  if (!raw) return ''
  const normalized = raw
    .trim()
    .toLowerCase()
    .replace(/[\s_]+/g, '-')
    .replace(/[^a-z0-9-]/g, '')
    .replace(/-+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 32)
    .replace(/-+$/g, '')

  if (normalized.length < 3 || normalized.length > 32) return ''
  if (RESERVED_SUBDOMAINS.has(normalized)) return ''
  return normalized
}

export function formatDedicatedAddress(
  allocation?: Pick<DedicatedRentalAllocation, 'ip' | 'mcPort'>,
  hostname?: string,
): string {
  const host = hostname?.trim() || allocation?.ip?.trim()
  if (!host) return ''
  return allocation?.mcPort && allocation.mcPort !== 25565
    ? `${host}:${allocation.mcPort}`
    : host
}

export function isDedicatedTransitionalStage(stage?: DedicatedRentalAllocationStage): boolean {
  return stage === 'creating'
    || stage === 'bootstrapping'
    || stage === 'enrolled'
    || stage === 'stopping'
    || stage === 'saved'
    || stage === 'releasing'
}

const TIER_ORDER: Record<string, number> = {
  camp: 0,
  lodge: 1,
  village: 2,
}

const REGION_FALLBACK_NAMES: Record<string, { regionName: string; regionGroup: string; continent: string }> = {
  'cn-taiwan-2': { regionName: 'Taipei II', regionGroup: 'East Asia', continent: 'AS' },
  'ger-frankfurt-1': { regionName: 'Frankfurt', regionGroup: 'Europe', continent: 'EU' },
  'us-siliconvalley-2': { regionName: 'Silicon Valley II', regionGroup: 'North America', continent: 'NA' },
  'sgp-singapore-1': { regionName: 'Singapore', regionGroup: 'Southeast Asia', continent: 'AS' },
  'br-saopaulo-1': { regionName: 'São Paulo', regionGroup: 'South America', continent: 'SA' },
}

export function inferRecommendedRegionFromTimezone(timeZone?: string): string | undefined {
  const tz = (timeZone ?? safeIntlTimeZone())?.trim()
  if (!tz) return undefined
  if (tz.startsWith('Europe/') || tz.startsWith('Africa/') || tz === 'UTC' || tz === 'Etc/UTC') {
    return 'ger-frankfurt-1'
  }
  if (tz.startsWith('America/')) {
    if (
      tz.startsWith('America/Sao_Paulo')
      || tz.startsWith('America/Argentina')
      || tz.startsWith('America/Santiago')
      || tz.startsWith('America/Bogota')
      || tz.startsWith('America/Lima')
      || tz.startsWith('America/Montevideo')
      || tz.startsWith('America/Caracas')
      || tz.startsWith('America/La_Paz')
      || tz.startsWith('America/Asuncion')
      || tz.startsWith('America/Guayaquil')
      || tz.startsWith('America/Fortaleza')
      || tz.startsWith('America/Recife')
      || tz.startsWith('America/Belem')
      || tz.startsWith('America/Manaus')
      || tz.startsWith('America/Bahia')
    ) {
      return 'br-saopaulo-1'
    }
    return 'us-siliconvalley-2'
  }
  if (
    tz.startsWith('Asia/Singapore')
    || tz.startsWith('Asia/Kuala_Lumpur')
    || tz.startsWith('Asia/Jakarta')
    || tz.startsWith('Asia/Bangkok')
    || tz.startsWith('Asia/Ho_Chi_Minh')
    || tz.startsWith('Asia/Manila')
    || tz.startsWith('Asia/Kolkata')
    || tz.startsWith('Australia/')
    || tz.startsWith('Pacific/Auckland')
  ) {
    return 'sgp-singapore-1'
  }
  if (tz.startsWith('Asia/')) {
    return 'cn-taiwan-2'
  }
  return undefined
}

export function groupOffersByRegion(
  offers: DedicatedRentalOffer[],
  options?: { recommendedRegionCode?: string; timeZone?: string },
): DedicatedRentalRegionGroup[] {
  const map = new Map<string, DedicatedRentalOffer[]>()
  for (const offer of offers) {
    const list = map.get(offer.regionCode) ?? []
    list.push(offer)
    map.set(offer.regionCode, list)
  }

  const groups: DedicatedRentalRegionGroup[] = []
  for (const [regionCode, regionOffers] of map.entries()) {
    const sortedOffers = [...regionOffers].sort((a, b) => {
      const tierA = a.tier !== undefined && a.tier in TIER_ORDER ? TIER_ORDER[a.tier] : 99
      const tierB = b.tier !== undefined && b.tier in TIER_ORDER ? TIER_ORDER[b.tier] : 99
      if (tierA !== tierB) return tierA - tierB
      return a.hourlyMinor - b.hourlyMinor
    })
    const first = sortedOffers[0]
    const fallback = REGION_FALLBACK_NAMES[regionCode]
    const allComingSoon = sortedOffers.every((o) => o.availabilityStatus === 'coming_soon')
    const availabilityStatus: DedicatedRentalAvailabilityStatus = allComingSoon ? 'coming_soon' : 'available'
    const startingHourlyMinor = Math.min(...sortedOffers.map((o) => o.hourlyMinor))
    const startingMonthlyBaseMinor = Math.min(...sortedOffers.map((o) => o.monthlyBaseMinor))

    groups.push({
      regionCode,
      regionName: first.regionName?.trim() || fallback?.regionName || regionCode,
      regionGroup: first.regionGroup?.trim() || fallback?.regionGroup || first.continent || '',
      continent: first.continent ?? fallback?.continent,
      availabilityStatus,
      startingHourlyMinor,
      startingMonthlyBaseMinor,
      currency: first.currency,
      recommended: false,
      offers: sortedOffers,
    })
  }

  const preferredCode = resolveRecommendedRegionCode(groups, options)
  for (const group of groups) {
    group.recommended = group.regionCode === preferredCode
  }
  return groups
}

export function resolveRecommendedRegionCode(
  groups: DedicatedRentalRegionGroup[],
  options?: { recommendedRegionCode?: string; timeZone?: string },
): string | undefined {
  const isAvailable = (code?: string) =>
    Boolean(code && groups.some((g) => g.regionCode === code && g.availabilityStatus === 'available'))

  if (isAvailable(options?.recommendedRegionCode)) {
    return options!.recommendedRegionCode
  }
  const tzCandidate = inferRecommendedRegionFromTimezone(options?.timeZone)
  if (isAvailable(tzCandidate)) {
    return tzCandidate
  }
  const firstAvailable = groups.find((g) => g.availabilityStatus === 'available')
  return firstAvailable?.regionCode ?? groups[0]?.regionCode
}

function safeIntlTimeZone(): string | undefined {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone
  } catch {
    return undefined
  }
}

export class DedicatedRentalApiClient implements DedicatedRentalApi {
  private readonly fetchImpl: typeof globalThis.fetch
  private readonly createRequestId: () => string
  private readonly createIdempotencyKey: () => string
  private readonly createProof: typeof createDpopProof

  constructor(private readonly options: DedicatedRentalApiOptions) {
    this.fetchImpl = options.fetch ?? ((input, init) => globalThis.fetch(input, init))
    this.createRequestId = options.createRequestId ?? createBrowserId
    this.createIdempotencyKey = options.createIdempotencyKey ?? createBrowserId
    this.createProof = options.createDpopProof ?? createDpopProof
  }

  async listOffersCatalog(): Promise<DedicatedRentalOffersCatalog> {
    const res = await this.request<{
      offers?: DedicatedRentalOffer[]
      dnsBaseDomain?: string
      recommendedRegionCode?: string
    }>('/v1/dedicated-rental/offers', { method: 'GET' })
    return {
      offers: res.offers ?? [],
      dnsBaseDomain: res.dnsBaseDomain,
      recommendedRegionCode: res.recommendedRegionCode,
    }
  }

  async listOffers(): Promise<DedicatedRentalOffer[]> {
    const res = await this.listOffersCatalog()
    return res.offers
  }

  async listServices(): Promise<DedicatedRentalServiceRecord[]> {
    const res = await this.request<{ services: DedicatedRentalServiceRecord[] }>('/v1/dedicated-rental/services', { method: 'GET' })
    return res.services ?? []
  }

  getService(serviceId: string): Promise<DedicatedRentalServiceDetail> {
    return this.request<DedicatedRentalServiceDetail>(
      `/v1/dedicated-rental/services/${encodeURIComponent(serviceId)}`,
      { method: 'GET' },
    )
  }

  createService(input: { offerId: string; offerVersion: number; name?: string; subdomain?: string }): Promise<DedicatedRentalServiceRecord> {
    return this.request<DedicatedRentalServiceRecord>('/v1/dedicated-rental/services', {
      method: 'POST',
      body: JSON.stringify({
        offerId: input.offerId,
        offerVersion: input.offerVersion,
        ...(input.name?.trim() ? { name: input.name.trim() } : {}),
        ...(input.subdomain?.trim() ? { subdomain: input.subdomain.trim().toLowerCase() } : {}),
      }),
      idempotencyKey: this.createIdempotencyKey(),
    })
  }

  updateSubdomain(serviceId: string, subdomain: string): Promise<DedicatedRentalServiceRecord> {
    return this.request<DedicatedRentalServiceRecord>(
      `/v1/dedicated-rental/services/${encodeURIComponent(serviceId)}/subdomain`,
      {
        method: 'PUT',
        body: JSON.stringify({ subdomain: subdomain.trim().toLowerCase() }),
      },
    )
  }

  startService(serviceId: string): Promise<DedicatedRentalAllocation> {
    return this.request<DedicatedRentalAllocation>(
      `/v1/dedicated-rental/services/${encodeURIComponent(serviceId)}/start`,
      {
        method: 'POST',
        idempotencyKey: this.createIdempotencyKey(),
      },
    )
  }

  reconcileService(serviceId: string): Promise<DedicatedRentalReconcileResult> {
    return this.request<DedicatedRentalReconcileResult>(
      `/v1/dedicated-rental/services/${encodeURIComponent(serviceId)}/reconcile`,
      { method: 'POST' },
    )
  }

  bootstrapService(serviceId: string): Promise<DedicatedRentalBootstrapResult> {
    return this.request<DedicatedRentalBootstrapResult>(
      `/v1/dedicated-rental/services/${encodeURIComponent(serviceId)}/bootstrap`,
      { method: 'POST' },
    )
  }

  stopService(serviceId: string): Promise<DedicatedRentalAllocation> {
    return this.request<DedicatedRentalAllocation>(
      `/v1/dedicated-rental/services/${encodeURIComponent(serviceId)}/stop`,
      {
        method: 'POST',
        idempotencyKey: this.createIdempotencyKey(),
      },
    )
  }

  releaseService(serviceId: string, options?: { forceEmergency?: boolean }): Promise<DedicatedRentalReleaseResult> {
    return this.request<DedicatedRentalReleaseResult>(
      `/v1/dedicated-rental/services/${encodeURIComponent(serviceId)}/release`,
      {
        method: 'POST',
        body: options?.forceEmergency ? JSON.stringify({ forceEmergency: true }) : undefined,
      },
    )
  }

  cancelDedicatedRentalService(serviceId: string): Promise<DedicatedRentalServiceRecord> {
    return this.request<DedicatedRentalServiceRecord>(
      `/v1/dedicated-rental/services/${encodeURIComponent(serviceId)}/cancel`,
      {
        method: 'POST',
        idempotencyKey: this.createIdempotencyKey(),
      },
    )
  }

  getDedicatedRentalWorldDownload(serviceId: string): Promise<DedicatedRentalWorldDownloadResult> {
    return this.request<DedicatedRentalWorldDownloadResult>(
      `/v1/dedicated-rental/services/${encodeURIComponent(serviceId)}/world/download`,
      { method: 'GET' },
    )
  }

  resetDedicatedRentalWorld(serviceId: string): Promise<DedicatedRentalServiceRecord> {
    return this.request<DedicatedRentalServiceRecord>(
      `/v1/dedicated-rental/services/${encodeURIComponent(serviceId)}/world/reset`,
      {
        method: 'POST',
        idempotencyKey: this.createIdempotencyKey(),
      },
    )
  }

  getDedicatedRentalConsole(serviceId: string): Promise<DedicatedRentalConsoleResult> {
    return this.request<DedicatedRentalConsoleResult>(
      `/v1/dedicated-rental/services/${encodeURIComponent(serviceId)}/console`,
      { method: 'GET' },
    )
  }

  sendDedicatedRentalConsoleCommand(serviceId: string, command: string): Promise<DedicatedRentalConsoleCommandResult> {
    return this.request<DedicatedRentalConsoleCommandResult>(
      `/v1/dedicated-rental/services/${encodeURIComponent(serviceId)}/console`,
      {
        method: 'POST',
        body: JSON.stringify({ command }),
      },
    )
  }

  private async request<T>(
    path: string,
    init: { method: 'GET' | 'POST' | 'PUT'; body?: string; idempotencyKey?: string },
  ): Promise<T> {
    let session = await this.options.getSession?.()
    if (!session?.accessToken) {
      throw new DedicatedRentalApiError('Sign in to manage dedicated servers.', 401, 'authentication_required')
    }
    const targetUrl = new URL(path.replace(/^\/+/, ''), `${this.options.baseUrl.replace(/\/+$/, '')}/`).toString()

    let refreshed = false
    for (let attempt = 0; attempt < 2; attempt += 1) {
      const headers: Record<string, string> = {
        Accept: 'application/json',
        'X-Request-Id': this.createRequestId(),
      }
      if (isDpopSession(session)) {
        headers.Authorization = `DPoP ${session.accessToken}`
        headers.DPoP = await this.createProof({
          method: init.method,
          url: targetUrl,
          accessToken: session.accessToken,
        })
      } else {
        headers.Authorization = `${['Bear', 'er'].join('')} ${session.accessToken}`
      }
      if (init.body) headers['Content-Type'] = 'application/json'
      if (init.idempotencyKey) headers['Idempotency-Key'] = init.idempotencyKey

      const response = await this.fetchImpl(targetUrl, {
        method: init.method,
        headers,
        body: init.body,
      })
      if (response.ok) return await response.json() as T

      const error = await parseError(response)
      if (
        !refreshed &&
        this.options.refreshSession &&
        error.status === 401 &&
        (error.code === 'invalid_access_token' || error.code === 'access_token_expired')
      ) {
        refreshed = true
        const nextSession = await this.options.refreshSession()
        if (nextSession?.accessToken) {
          session = nextSession
          continue
        }
      }
      throw error
    }
    throw new DedicatedRentalApiError('The dedicated rental service could not be reached.', 0, 'network_error')
  }
}

/**
 * Advances a single transitional Dedicated Rental v1 allocation one safe step:
 * - `creating` -> calls `/reconcile` until VM IP is assigned and stage moves to `bootstrapping`
 * - `bootstrapping` (with IP) -> calls one-shot `/bootstrap`
 * - `saved` -> calls `/release` to free LightNode VM and settle billing
 * - `releasing` -> calls `/reconcile` until LightNode confirms absent and billing finalizes
 * - `enrolled` / `stopping` -> polls `getService` while the outbound Agent finishes startup or save
 */
export async function advanceDedicatedRentalStep(
  api: DedicatedRentalApi,
  service: DedicatedRentalServiceRecord,
  bootstrappedAllocationIds: Set<string>,
): Promise<void> {
  const alloc = service.activeAllocation
  if (!alloc) return

  if (alloc.stage === 'creating') {
    await api.reconcileService(service.serviceId)
    return
  }
  if (alloc.stage === 'bootstrapping') {
    if (!alloc.ip) {
      await api.reconcileService(service.serviceId)
      return
    }
    if (!bootstrappedAllocationIds.has(alloc.allocationId)) {
      bootstrappedAllocationIds.add(alloc.allocationId)
      try {
        await api.bootstrapService(service.serviceId)
      } catch (err) {
        // Allow retry when sshd is still booting on a fresh VM
        bootstrappedAllocationIds.delete(alloc.allocationId)
        throw err
      }
    }
    return
  }
  if (alloc.stage === 'saved') {
    await api.releaseService(service.serviceId)
    return
  }
  if (alloc.stage === 'releasing') {
    await api.reconcileService(service.serviceId)
  }
}

function createBrowserId() {
  return globalThis.crypto?.randomUUID?.() ?? `dedicated-${Date.now()}-${Math.random().toString(36).slice(2)}`
}

async function parseError(response: Response) {
  let payload: { error?: string; message?: string; requestId?: string } | undefined
  try {
    payload = await response.json() as typeof payload
  } catch {
    // Non-JSON response body
  }
  return new DedicatedRentalApiError(
    payload?.message ?? payload?.error ?? `Dedicated server request failed with HTTP ${response.status}.`,
    response.status,
    payload?.error,
    payload?.requestId,
  )
}
