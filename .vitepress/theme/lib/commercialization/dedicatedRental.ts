import {
  createDpopProof,
  isDpopSession,
  type DpopSession,
} from '../dpop'

export interface DedicatedRentalOffer {
  offerId: string
  version: number
  displayName: string
  tier?: 'camp' | 'lodge' | 'village'
  description?: string
  recommendedPlayers?: string
  provider: 'lightnode' | 'azure-aci'
  regionCode: string
  zoneCode: string
  packageCode: string
  vcpu: number
  memoryGiB: number
  maxStorageGiB: number
  currency: string
  monthlyBaseMinor: number
  hourlyMinor: number
  minimumSeconds: number
  regionName?: string
  continent?: 'asia' | 'europe' | 'north-america' | 'south-america'
  regionGroup?: string
  pricingTier?: 'premium' | 'standard'
  availabilityStatus?: 'available' | 'coming_soon'
}

export interface DedicatedRentalOffersCatalog {
  offers: DedicatedRentalOffer[]
  dnsBaseDomain?: string
  recommendedRegionCode?: string
  clientCountry?: string
}

export interface DedicatedRentalServerSettings {
  onlineMode?: boolean
  motd?: string
  maxPlayers?: number
  viewDistance?: number
  difficulty?: 'peaceful' | 'easy' | 'normal' | 'hard'
  gamemode?: 'survival' | 'creative' | 'adventure' | 'spectator'
  pvp?: boolean
  whitelistEnabled?: boolean
}

export interface DedicatedRentalConsoleSnapshot {
  allocationId?: string
  stage?: DedicatedRentalAllocationStage
  lines: string[]
  onlinePlayers?: number
  onlinePlayerNames?: string[]
  idleSince?: string
  idleAutoStopMinutes?: number
  lastHeartbeatAt?: string
  lastError?: string | null
  pendingCommandsCount?: number
}

export interface DedicatedRentalWorldDownload {
  url: string
  revisionId: string
  sizeBytes: number
  sha256: string
  expiresAt: string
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
  onlinePlayers?: number
  onlinePlayerNames?: string[]
  idleSince?: string
  consoleTail?: string[]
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
  status: 'active' | 'past_due' | 'cancelled'
  generation: number
  activeAllocationId?: string | null
  canonical?: DedicatedRentalCanonicalSnapshot
  serverSettings?: DedicatedRentalServerSettings
  idleAutoStopMinutes?: number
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
  updateSettings(serviceId: string, input: {
    name?: string
    idleAutoStopMinutes?: number
    serverSettings?: DedicatedRentalServerSettings
  }): Promise<DedicatedRentalServiceRecord>
  cancelService(serviceId: string): Promise<DedicatedRentalServiceRecord>
  getConsole(serviceId: string): Promise<DedicatedRentalConsoleSnapshot>
  sendConsoleCommand(serviceId: string, command: string): Promise<{ commandId: string; command: string; createdAt: string }>
  getWorldDownload(serviceId: string): Promise<DedicatedRentalWorldDownload>
  resetWorld(serviceId: string): Promise<DedicatedRentalServiceRecord>
  startService(serviceId: string): Promise<DedicatedRentalAllocation>
  reconcileService(serviceId: string): Promise<DedicatedRentalReconcileResult>
  bootstrapService(serviceId: string): Promise<DedicatedRentalBootstrapResult>
  stopService(serviceId: string): Promise<DedicatedRentalAllocation>
  releaseService(serviceId: string, options?: { forceEmergency?: boolean }): Promise<DedicatedRentalReleaseResult>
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
      clientCountry?: string
    }>('/v1/dedicated-rental/offers', { method: 'GET' })
    return {
      offers: res.offers ?? [],
      dnsBaseDomain: res.dnsBaseDomain,
      recommendedRegionCode: res.recommendedRegionCode,
      clientCountry: res.clientCountry,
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

  updateSettings(serviceId: string, input: {
    name?: string
    idleAutoStopMinutes?: number
    serverSettings?: DedicatedRentalServerSettings
  }): Promise<DedicatedRentalServiceRecord> {
    return this.request<DedicatedRentalServiceRecord>(
      `/v1/dedicated-rental/services/${encodeURIComponent(serviceId)}`,
      {
        method: 'PATCH',
        body: JSON.stringify(input),
      },
    )
  }

  cancelService(serviceId: string): Promise<DedicatedRentalServiceRecord> {
    return this.request<DedicatedRentalServiceRecord>(
      `/v1/dedicated-rental/services/${encodeURIComponent(serviceId)}/cancel`,
      { method: 'POST' },
    )
  }

  getConsole(serviceId: string): Promise<DedicatedRentalConsoleSnapshot> {
    return this.request<DedicatedRentalConsoleSnapshot>(
      `/v1/dedicated-rental/services/${encodeURIComponent(serviceId)}/console`,
      { method: 'GET' },
    )
  }

  sendConsoleCommand(serviceId: string, command: string): Promise<{ commandId: string; command: string; createdAt: string }> {
    return this.request<{ commandId: string; command: string; createdAt: string }>(
      `/v1/dedicated-rental/services/${encodeURIComponent(serviceId)}/console`,
      {
        method: 'POST',
        body: JSON.stringify({ command }),
      },
    )
  }

  getWorldDownload(serviceId: string): Promise<DedicatedRentalWorldDownload> {
    return this.request<DedicatedRentalWorldDownload>(
      `/v1/dedicated-rental/services/${encodeURIComponent(serviceId)}/world/download`,
      { method: 'GET' },
    )
  }

  resetWorld(serviceId: string): Promise<DedicatedRentalServiceRecord> {
    return this.request<DedicatedRentalServiceRecord>(
      `/v1/dedicated-rental/services/${encodeURIComponent(serviceId)}/world/reset`,
      { method: 'POST' },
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

  private async request<T>(
    path: string,
    init: { method: 'GET' | 'POST' | 'PUT' | 'PATCH'; body?: string; idempotencyKey?: string },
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
