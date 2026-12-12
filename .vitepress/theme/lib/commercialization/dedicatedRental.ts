import {
  createBrowserId,
  dpopJsonRequest,
  type DpopErrorFactory,
  type DpopRequestAuthOptions,
} from './dpopFetch'

export interface DedicatedRentalOffer {
  offerId: string
  version: number
  displayName: string
  tier?: 'camp' | 'lodge' | 'village'
  description?: string
  recommendedPlayers?: string
  provider: 'azure-aci' | 'lightnode' | (string & {})
  billingMode?: 'hourly' | 'monthly_flat'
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
  sshPort?: number
  sshHostFingerprint?: string
  sshPinnedAt?: string
  enrollmentConsumed?: boolean
  savedRevisionId?: string
  lastError?: string | null
  lastHeartbeatAt?: string
  leaseExpiresAt: string
  graceStartedAt?: string
  graceExpiresAt?: string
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

export interface DedicatedRentalServiceFunding {
  poolAvailableMinor: number
  poolReservedMinor: number
  currency: string
  estimatedHoursFromPool: number
  shareCode?: string
  shareEnabled: boolean
  totalContributedMinor: number
  contributionCount: number
}

export interface DedicatedRentalFundingLink {
  shareCode?: string
  enabled?: boolean
  shareEnabled: boolean
  poolAvailableMinor?: number
  poolReservedMinor?: number
  totalContributedMinor?: number
  contributionCount?: number
}

export interface PublicDedicatedFundingSummary {
  shareCode: string
  serviceName: string
  hostname?: string
  region: string
  regionLabel: string
  tier: string
  tierLabel: string
  hourlyMinor: number
  monthlyBaseMinor: number
  currency: string
  poolAvailableMinor: number
  estimatedHoursFromPool: number
  totalContributedMinor: number
  contributionCount: number
  minAmountMinor: number
  presetAmountsMinor: number[]
}

export interface PublicDedicatedFundingOrderStatus {
  order: import('./billing').WaffoOrder
  poolAvailableMinor: number
  estimatedHoursFromPool: number
  totalContributedMinor: number
  contributionCount: number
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
  funding?: DedicatedRentalServiceFunding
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

export interface DedicatedRentalApiOptions extends DpopRequestAuthOptions {
  baseUrl: string
  createIdempotencyKey?: () => string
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
  getFundingLink?(serviceId: string): Promise<DedicatedRentalFundingLink>
  createOrRotateFundingLink?(serviceId: string, options?: { rotate?: boolean }): Promise<DedicatedRentalFundingLink>
  disableFundingLink?(serviceId: string): Promise<DedicatedRentalFundingLink>
}

const RESERVED_SUBDOMAINS = new Set([
  'www', 'api', 'api-staging', 'app', 'play', 'play-staging', 'staging', 'admin', 'root', 'mail', 'smtp',
  'imap', 'pop', 'ns', 'ns1', 'ns2', 'dns', 'ftp', 'ssh', 'vpn', 'cdn',
  'static', 'assets', 'media', 'blog', 'docs', 'help', 'support', 'status',
  'auth', 'login', 'oauth', 'account', 'accounts', 'billing', 'pay', 'shop',
  'store', 'xmcl', 'minecraft', 'mojang', 'microsoft', 'server', 'servers',
  'localhost', 'test', 'dev', 'prod', 'beta', 'alpha', 'preview', 'demo',
])

export function getDedicatedTierLimits(tier?: string): { maxViewDistance: number; maxPlayers: number } {
  if (tier === 'village') return { maxViewDistance: 16, maxPlayers: 40 }
  if (tier === 'lodge') return { maxViewDistance: 12, maxPlayers: 20 }
  return { maxViewDistance: 10, maxPlayers: 10 }
}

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

export interface DedicatedOfferRegionGroup {
  regionCode: string
  regionName: string
  regionGroup?: string
  continent?: 'asia' | 'europe' | 'north-america' | 'south-america' | string
  available: boolean
  minHourlyMinor: number
  currency: string
  offers: DedicatedRentalOffer[]
}

export interface DedicatedRegionMapCoord {
  x: number
  y: number
  lat: number
  lon: number
  labelAnchor?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left' | 'top' | 'bottom'
}

export const DEDICATED_REGION_MAP_WIDTH = 1000
export const DEDICATED_REGION_MAP_HEIGHT = 480

export function projectLatLonToWorldMap(lat: number, lon: number): { x: number; y: number } {
  const clampedLon = Math.max(-180, Math.min(180, lon))
  const clampedLat = Math.max(-60, Math.min(80, lat))
  const x = Math.round(((clampedLon + 180) / 360) * DEDICATED_REGION_MAP_WIDTH * 10) / 10
  const y = Math.round(((80 - clampedLat) / 140) * DEDICATED_REGION_MAP_HEIGHT * 10) / 10
  return { x, y }
}

function makeRegionCoord(
  lat: number,
  lon: number,
  labelAnchor: DedicatedRegionMapCoord['labelAnchor'],
): DedicatedRegionMapCoord {
  const { x, y } = projectLatLonToWorldMap(lat, lon)
  return { x, y, lat, lon, labelAnchor }
}

export const DEDICATED_REGION_COORDINATES: Record<string, DedicatedRegionMapCoord> = {
  'us-siliconvalley-2': makeRegionCoord(37.35, -121.95, 'top-left'),
  'us-washington-1': makeRegionCoord(38.9, -77.0, 'top-left'),
  'br-saopaulo-1': makeRegionCoord(-23.5, -46.6, 'bottom-right'),
  'ger-frankfurt-1': makeRegionCoord(50.1, 8.7, 'top-right'),
  'sgp-singapore-1': makeRegionCoord(1.35, 103.8, 'bottom-left'),
  'cn-taiwan-2': makeRegionCoord(25.03, 121.56, 'top-right'),
}

const CONTINENT_FALLBACK_COORDINATES: Record<string, DedicatedRegionMapCoord> = {
  'north-america': makeRegionCoord(40.0, -98.0, 'top-left'),
  'south-america': makeRegionCoord(-16.0, -58.0, 'bottom-right'),
  europe: makeRegionCoord(49.0, 12.0, 'top-right'),
  asia: makeRegionCoord(26.0, 108.0, 'top-right'),
  africa: makeRegionCoord(4.0, 20.0, 'bottom-right'),
  oceania: makeRegionCoord(-25.0, 134.0, 'bottom-right'),
}

export function getDedicatedRegionMapCoord(
  regionCode: string,
  continent?: string,
): DedicatedRegionMapCoord {
  const direct = DEDICATED_REGION_COORDINATES[regionCode]
  if (direct) return direct
  const normalizedContinent = continent?.toLowerCase().trim()
  if (normalizedContinent && CONTINENT_FALLBACK_COORDINATES[normalizedContinent]) {
    return CONTINENT_FALLBACK_COORDINATES[normalizedContinent]
  }
  return DEDICATED_REGION_COORDINATES['cn-taiwan-2']
}

const TIER_SORT_ORDER: Record<'camp' | 'lodge' | 'village' | 'custom', number> = {
  camp: 0,
  lodge: 1,
  village: 2,
  custom: 3,
}

export type DedicatedPlayerTier = 'camp' | 'lodge' | 'village'

export const DEFAULT_DEDICATED_PLAYER_TIER: DedicatedPlayerTier = 'lodge'

export const DEDICATED_PLAYER_TIER_ORDER: readonly DedicatedPlayerTier[] = ['camp', 'lodge', 'village']

export interface DedicatedPlayerTierOption {
  tier: DedicatedPlayerTier
  offer: DedicatedRentalOffer
  recommended: boolean
}

export function getDedicatedPlayerTierOptionsForRegion(
  offers: DedicatedRentalOffer[],
  regionCode: string,
): DedicatedPlayerTierOption[] {
  const byTier = new Map<DedicatedPlayerTier, DedicatedRentalOffer>()
  for (const offer of offers) {
    if (offer.regionCode !== regionCode) continue
    const tier = inferDedicatedOfferTier(offer)
    if (tier !== 'custom' && !byTier.has(tier)) {
      byTier.set(tier, offer)
    }
  }
  if (byTier.size === 0) {
    for (const offer of offers) {
      const tier = inferDedicatedOfferTier(offer)
      if (tier !== 'custom' && !byTier.has(tier)) {
        byTier.set(tier, offer)
      }
    }
  }
  return DEDICATED_PLAYER_TIER_ORDER
    .filter((tier) => byTier.has(tier))
    .map((tier) => ({
      tier,
      offer: byTier.get(tier)!,
      recommended: tier === DEFAULT_DEDICATED_PLAYER_TIER,
    }))
}

export function resolveDedicatedOfferForTier(
  offers: DedicatedRentalOffer[],
  regionCode: string,
  preferredTier: DedicatedPlayerTier = DEFAULT_DEDICATED_PLAYER_TIER,
): DedicatedRentalOffer | undefined {
  const regionOptions = getDedicatedPlayerTierOptionsForRegion(offers, regionCode)
  const exactInRegion = regionOptions.find((opt) => opt.tier === preferredTier && opt.offer.regionCode === regionCode)
  if (exactInRegion) return exactInRegion.offer

  const defaultInRegion = regionOptions.find((opt) => opt.tier === DEFAULT_DEDICATED_PLAYER_TIER && opt.offer.regionCode === regionCode)
  if (defaultInRegion) return defaultInRegion.offer

  const firstInRegion = regionOptions.find((opt) => opt.offer.regionCode === regionCode)
  if (firstInRegion) return firstInRegion.offer

  const fallbackTier = regionOptions.find((opt) => opt.tier === preferredTier)
  return fallbackTier?.offer ?? regionOptions[0]?.offer ?? offers[0]
}

export function inferDedicatedOfferTier(
  offer: Pick<DedicatedRentalOffer, 'offerId' | 'tier' | 'displayName'>,
): 'camp' | 'lodge' | 'village' | 'custom' {
  if (offer.tier === 'camp' || offer.tier === 'lodge' || offer.tier === 'village') {
    return offer.tier
  }
  const normalized = `${offer.offerId} ${offer.displayName || ''}`.toLowerCase()
  if (/\bcamp\b/.test(normalized) || normalized.includes('together-camp')) return 'camp'
  if (/\blodge\b/.test(normalized) || normalized.includes('together-lodge')) return 'lodge'
  if (/\bvillage\b/.test(normalized) || normalized.includes('together-village')) return 'village'
  return 'custom'
}

export function groupDedicatedOffersByRegion(offers: DedicatedRentalOffer[]): DedicatedOfferRegionGroup[] {
  const grouped = new Map<string, {
    regionCode: string
    regionName: string
    regionGroup?: string
    continent?: DedicatedOfferRegionGroup['continent']
    currency: string
    minHourlyMinor: number
    available: boolean
    offers: Array<{ index: number; offer: DedicatedRentalOffer }>
  }>()

  for (let i = 0; i < offers.length; i++) {
    const offer = offers[i]
    const key = offer.regionCode
    const display = (offer.displayName || '').trim()
    const regionMatch = display.match(/\(([^)]+)\)\s*$/)
    const inferredRegionName = offer.regionName?.trim() || regionMatch?.[1]?.trim() || offer.regionCode

    const existing = grouped.get(key)
    if (!existing) {
      grouped.set(key, {
        regionCode: key,
        regionName: inferredRegionName,
        regionGroup: offer.regionGroup,
        continent: offer.continent,
        currency: offer.currency,
        minHourlyMinor: offer.hourlyMinor,
        available: offer.availabilityStatus !== 'coming_soon',
        offers: [{ index: i, offer }],
      })
      continue
    }

    if (!existing.regionName && inferredRegionName) existing.regionName = inferredRegionName
    if (!existing.regionGroup && offer.regionGroup) existing.regionGroup = offer.regionGroup
    if (!existing.continent && offer.continent) existing.continent = offer.continent
    existing.minHourlyMinor = Math.min(existing.minHourlyMinor, offer.hourlyMinor)
    existing.available = existing.available || offer.availabilityStatus !== 'coming_soon'
    existing.offers.push({ index: i, offer })
  }

  return Array.from(grouped.values()).map((group) => ({
    regionCode: group.regionCode,
    regionName: group.regionName,
    regionGroup: group.regionGroup,
    continent: group.continent,
    available: group.available,
    minHourlyMinor: group.minHourlyMinor,
    currency: group.currency,
    offers: [...group.offers]
      .sort((a, b) => {
        const diff = TIER_SORT_ORDER[inferDedicatedOfferTier(a.offer)] - TIER_SORT_ORDER[inferDedicatedOfferTier(b.offer)]
        return diff !== 0 ? diff : a.index - b.index
      })
      .map((item) => item.offer),
  }))
}

const EAST_ASIA_TIMEZONES = new Set([
  'Asia/Shanghai', 'Asia/Chongqing', 'Asia/Harbin', 'Asia/Urumqi',
  'Asia/Taipei', 'Asia/Hong_Kong', 'Asia/Macau', 'Asia/Tokyo',
  'Asia/Seoul', 'Asia/Pyongyang', 'Asia/Ulaanbaatar', 'Asia/Vladivostok',
  'Asia/Sakhalin', 'Asia/Yakutsk', 'Asia/Irkutsk',
])

const SE_ASIA_INDIA_OCEANIA_TIMEZONES = new Set([
  'Asia/Singapore', 'Asia/Kuala_Lumpur', 'Asia/Bangkok', 'Asia/Ho_Chi_Minh',
  'Asia/Saigon', 'Asia/Jakarta', 'Asia/Makassar', 'Asia/Jayapura',
  'Asia/Manila', 'Asia/Kolkata', 'Asia/Calcutta', 'Asia/Karachi',
  'Asia/Dhaka', 'Asia/Colombo', 'Asia/Kathmandu', 'Asia/Yangon',
  'Asia/Rangoon', 'Asia/Phnom_Penh', 'Asia/Vientiane', 'Asia/Brunei',
  'Pacific/Auckland', 'Pacific/Fiji',
])

const EUROPE_MENA_AFRICA_TIMEZONES = new Set([
  'Atlantic/Reykjavik', 'Atlantic/Canary', 'Atlantic/Madeira',
  'Asia/Dubai', 'Asia/Riyadh', 'Asia/Qatar', 'Asia/Kuwait',
  'Asia/Jerusalem', 'Asia/Tehran', 'Asia/Istanbul',
  'Asia/Yekaterinburg', 'Asia/Novosibirsk', 'Asia/Omsk',
  'Asia/Almaty', 'Asia/Tashkent', 'Asia/Baku', 'Asia/Tbilisi', 'Asia/Yerevan',
])

const SOUTH_AMERICA_TIMEZONES = new Set([
  'America/Sao_Paulo', 'America/Fortaleza', 'America/Recife', 'America/Bahia',
  'America/Belem', 'America/Manaus', 'America/Cuiaba', 'America/Campo_Grande',
  'America/Buenos_Aires', 'America/Santiago', 'America/Bogota', 'America/Lima',
  'America/Caracas', 'America/Guayaquil', 'America/La_Paz', 'America/Asuncion',
  'America/Montevideo', 'America/Guyana', 'America/Paramaribo', 'America/Cayenne',
])

function inferRegionFromTimeZone(timeZone?: string): string | undefined {
  const tz = timeZone?.trim()
  if (!tz) return undefined
  if (EAST_ASIA_TIMEZONES.has(tz)) return 'cn-taiwan-2'
  if (SE_ASIA_INDIA_OCEANIA_TIMEZONES.has(tz) || tz.startsWith('Australia/') || tz.startsWith('Indian/')) {
    return 'sgp-singapore-1'
  }
  if (EUROPE_MENA_AFRICA_TIMEZONES.has(tz) || tz.startsWith('Europe/') || tz.startsWith('Africa/')) {
    return 'ger-frankfurt-1'
  }
  if (SOUTH_AMERICA_TIMEZONES.has(tz) || tz.startsWith('America/Argentina/')) {
    return 'br-saopaulo-1'
  }
  if (
    tz.startsWith('America/')
    || tz.startsWith('US/')
    || tz.startsWith('Canada/')
    || tz.startsWith('Mexico/')
    || tz === 'Pacific/Honolulu'
  ) {
    return 'us-siliconvalley-2'
  }
  return undefined
}

function inferRegionFromLocaleTag(tag?: string): string | undefined {
  const normalized = tag?.trim().replace(/_/g, '-').toLowerCase()
  if (!normalized) return undefined
  if (
    normalized === 'zh-cn' || normalized === 'zh-tw' || normalized === 'zh-hk'
    || normalized === 'zh-mo' || normalized === 'zh-hans' || normalized === 'zh-hant'
    || normalized.startsWith('ja') || normalized.startsWith('ko')
  ) {
    return 'cn-taiwan-2'
  }
  if (
    normalized === 'pt-br' || normalized === 'es-ar' || normalized === 'es-cl'
    || normalized === 'es-co' || normalized === 'es-pe' || normalized === 'es-ve'
    || normalized === 'es-uy' || normalized === 'es-ec' || normalized === 'es-py'
    || normalized === 'es-bo'
  ) {
    return 'br-saopaulo-1'
  }
  if (
    normalized === 'en-in' || normalized === 'en-sg' || normalized === 'en-au'
    || normalized === 'en-nz' || normalized === 'zh-sg'
    || normalized.startsWith('hi') || normalized.startsWith('id')
    || normalized.startsWith('vi') || normalized.startsWith('th') || normalized.startsWith('ms')
  ) {
    return 'sgp-singapore-1'
  }
  if (normalized === 'en-us' || normalized === 'en-ca' || normalized === 'es-mx' || normalized === 'fr-ca') {
    return 'us-siliconvalley-2'
  }
  if (
    normalized === 'es-es' || normalized === 'en-gb'
    || normalized.startsWith('de') || normalized.startsWith('fr') || normalized.startsWith('ru')
    || normalized.startsWith('pl') || normalized.startsWith('uk') || normalized.startsWith('tr')
    || normalized.startsWith('it') || normalized.startsWith('nl') || normalized.startsWith('sv')
    || normalized.startsWith('cs') || normalized.startsWith('pt')
  ) {
    return 'ger-frankfurt-1'
  }
  if (normalized.startsWith('zh')) return 'cn-taiwan-2'
  return undefined
}

export function inferNearestDedicatedRegion(input: {
  recommendedRegionCode?: string
  timeZone?: string
  locale?: string
  languages?: readonly string[]
  availableRegionCodes?: readonly string[]
}): string {
  const available = input.availableRegionCodes?.length
    ? new Set(input.availableRegionCodes)
    : undefined
  const isAllowed = (code?: string): code is string =>
    Boolean(code && (!available || available.has(code)))

  if (isAllowed(input.recommendedRegionCode)) return input.recommendedRegionCode

  const byTz = inferRegionFromTimeZone(input.timeZone)
  if (isAllowed(byTz)) return byTz

  const localeCandidates: string[] = []
  if (input.locale) localeCandidates.push(input.locale)
  if (input.languages?.length) localeCandidates.push(...input.languages)
  for (const tag of localeCandidates) {
    const byLocale = inferRegionFromLocaleTag(tag)
    if (isAllowed(byLocale)) return byLocale
  }

  if (input.availableRegionCodes?.length) return input.availableRegionCodes[0]
  return 'cn-taiwan-2'
}

export const DEFAULT_EXAMPLE_WEEKLY_HOURS = 8

export function estimateMonthlyTotalForWeeklyHours(
  offer: Pick<DedicatedRentalOffer, 'monthlyBaseMinor' | 'hourlyMinor'>,
  weeklyHours = DEFAULT_EXAMPLE_WEEKLY_HOURS,
): number {
  return offer.monthlyBaseMinor + Math.round(weeklyHours * 4 * offer.hourlyMinor)
}

const TYPICAL_MONTHLY_HOST_BASELINE_MINOR: Record<'camp' | 'lodge' | 'village', number> = {
  camp: 1790,
  lodge: 2380,
  village: 3500,
}

export function estimateMonthlySavingsForWeeklyHours(
  offer: Pick<DedicatedRentalOffer, 'offerId' | 'tier' | 'displayName' | 'monthlyBaseMinor' | 'hourlyMinor' | 'billingMode'>,
  weeklyHours = DEFAULT_EXAMPLE_WEEKLY_HOURS,
): number {
  if (offer.billingMode === 'monthly_flat' || offer.hourlyMinor <= 0) return 0
  const tier = inferDedicatedOfferTier(offer)
  if (tier === 'custom') return 0
  const baseline = TYPICAL_MONTHLY_HOST_BASELINE_MINOR[tier] ?? 0
  if (baseline <= 0) return 0
  const estimated = estimateMonthlyTotalForWeeklyHours(offer, weeklyHours)
  return Math.max(0, baseline - estimated)
}

export const DEFAULT_DEDICATED_FALLBACK_OFFERS: DedicatedRentalOffer[] = [
  // East Asia — Taipei II
  {
    offerId: 'together-camp-tpe',
    version: 1,
    displayName: 'Together Camp (Taipei II)',
    tier: 'camp',
    recommendedPlayers: '2–6 players',
    provider: 'azure-aci',
    billingMode: 'hourly',
    regionCode: 'cn-taiwan-2',
    zoneCode: 'taiwannorth',
    packageCode: 'aci-2c6g-taiwannorth',
    vcpu: 2,
    memoryGiB: 6,
    maxStorageGiB: 10,
    currency: 'USD',
    monthlyBaseMinor: 399,
    hourlyMinor: 26,
    minimumSeconds: 3600,
    regionName: 'Taipei II',
    continent: 'asia',
    regionGroup: 'East Asia',
    availabilityStatus: 'available',
  },
  {
    offerId: 'together-lodge-tpe',
    version: 1,
    displayName: 'Together Lodge (Taipei II)',
    tier: 'lodge',
    recommendedPlayers: '4–12 players',
    provider: 'azure-aci',
    billingMode: 'hourly',
    regionCode: 'cn-taiwan-2',
    zoneCode: 'taiwannorth',
    packageCode: 'aci-3c8g-taiwannorth',
    vcpu: 3,
    memoryGiB: 8,
    maxStorageGiB: 25,
    currency: 'USD',
    monthlyBaseMinor: 399,
    hourlyMinor: 43,
    minimumSeconds: 3600,
    regionName: 'Taipei II',
    continent: 'asia',
    regionGroup: 'East Asia',
    availabilityStatus: 'available',
  },
  {
    offerId: 'together-village-tpe',
    version: 1,
    displayName: 'Together Village (Taipei II)',
    tier: 'village',
    recommendedPlayers: '8–25 players',
    provider: 'azure-aci',
    billingMode: 'hourly',
    regionCode: 'cn-taiwan-2',
    zoneCode: 'taiwannorth',
    packageCode: 'aci-4c16g-taiwannorth',
    vcpu: 4,
    memoryGiB: 16,
    maxStorageGiB: 50,
    currency: 'USD',
    monthlyBaseMinor: 399,
    hourlyMinor: 64,
    minimumSeconds: 3600,
    regionName: 'Taipei II',
    continent: 'asia',
    regionGroup: 'East Asia',
    availabilityStatus: 'available',
  },
  // Europe — Frankfurt
  {
    offerId: 'together-camp-fra',
    version: 1,
    displayName: 'Together Camp (Frankfurt)',
    tier: 'camp',
    recommendedPlayers: '2–6 players',
    provider: 'azure-aci',
    billingMode: 'hourly',
    regionCode: 'ger-frankfurt-1',
    zoneCode: 'germanywestcentral',
    packageCode: 'aci-2c6g-germanywestcentral',
    vcpu: 2,
    memoryGiB: 6,
    maxStorageGiB: 10,
    currency: 'USD',
    monthlyBaseMinor: 399,
    hourlyMinor: 24,
    minimumSeconds: 3600,
    regionName: 'Frankfurt',
    continent: 'europe',
    regionGroup: 'Europe',
    availabilityStatus: 'available',
  },
  {
    offerId: 'together-lodge-fra',
    version: 1,
    displayName: 'Together Lodge (Frankfurt)',
    tier: 'lodge',
    recommendedPlayers: '4–12 players',
    provider: 'azure-aci',
    billingMode: 'hourly',
    regionCode: 'ger-frankfurt-1',
    zoneCode: 'germanywestcentral',
    packageCode: 'aci-3c8g-germanywestcentral',
    vcpu: 3,
    memoryGiB: 8,
    maxStorageGiB: 25,
    currency: 'USD',
    monthlyBaseMinor: 399,
    hourlyMinor: 38,
    minimumSeconds: 3600,
    regionName: 'Frankfurt',
    continent: 'europe',
    regionGroup: 'Europe',
    availabilityStatus: 'available',
  },
  {
    offerId: 'together-village-fra',
    version: 1,
    displayName: 'Together Village (Frankfurt)',
    tier: 'village',
    recommendedPlayers: '8–25 players',
    provider: 'azure-aci',
    billingMode: 'hourly',
    regionCode: 'ger-frankfurt-1',
    zoneCode: 'germanywestcentral',
    packageCode: 'aci-4c16g-germanywestcentral',
    vcpu: 4,
    memoryGiB: 16,
    maxStorageGiB: 50,
    currency: 'USD',
    monthlyBaseMinor: 399,
    hourlyMinor: 57,
    minimumSeconds: 3600,
    regionName: 'Frankfurt',
    continent: 'europe',
    regionGroup: 'Europe',
    availabilityStatus: 'available',
  },
  // North America — Silicon Valley II
  {
    offerId: 'together-camp-sjc',
    version: 1,
    displayName: 'Together Camp (Silicon Valley II)',
    tier: 'camp',
    recommendedPlayers: '2–6 players',
    provider: 'azure-aci',
    billingMode: 'hourly',
    regionCode: 'us-siliconvalley-2',
    zoneCode: 'westus2',
    packageCode: 'aci-2c6g-westus2',
    vcpu: 2,
    memoryGiB: 6,
    maxStorageGiB: 10,
    currency: 'USD',
    monthlyBaseMinor: 399,
    hourlyMinor: 21,
    minimumSeconds: 3600,
    regionName: 'Silicon Valley II',
    continent: 'north-america',
    regionGroup: 'North America',
    availabilityStatus: 'available',
  },
  {
    offerId: 'together-lodge-sjc',
    version: 1,
    displayName: 'Together Lodge (Silicon Valley II)',
    tier: 'lodge',
    recommendedPlayers: '4–12 players',
    provider: 'azure-aci',
    billingMode: 'hourly',
    regionCode: 'us-siliconvalley-2',
    zoneCode: 'westus2',
    packageCode: 'aci-3c8g-westus2',
    vcpu: 3,
    memoryGiB: 8,
    maxStorageGiB: 25,
    currency: 'USD',
    monthlyBaseMinor: 399,
    hourlyMinor: 34,
    minimumSeconds: 3600,
    regionName: 'Silicon Valley II',
    continent: 'north-america',
    regionGroup: 'North America',
    availabilityStatus: 'available',
  },
  {
    offerId: 'together-village-sjc',
    version: 1,
    displayName: 'Together Village (Silicon Valley II)',
    tier: 'village',
    recommendedPlayers: '8–25 players',
    provider: 'azure-aci',
    billingMode: 'hourly',
    regionCode: 'us-siliconvalley-2',
    zoneCode: 'westus2',
    packageCode: 'aci-4c16g-westus2',
    vcpu: 4,
    memoryGiB: 16,
    maxStorageGiB: 50,
    currency: 'USD',
    monthlyBaseMinor: 399,
    hourlyMinor: 51,
    minimumSeconds: 3600,
    regionName: 'Silicon Valley II',
    continent: 'north-america',
    regionGroup: 'North America',
    availabilityStatus: 'available',
  },
  // Southeast Asia — Singapore
  {
    offerId: 'together-camp-sin',
    version: 1,
    displayName: 'Together Camp (Singapore)',
    tier: 'camp',
    recommendedPlayers: '2–6 players',
    provider: 'azure-aci',
    billingMode: 'hourly',
    regionCode: 'sgp-singapore-1',
    zoneCode: 'southeastasia',
    packageCode: 'aci-2c6g-southeastasia',
    vcpu: 2,
    memoryGiB: 6,
    maxStorageGiB: 10,
    currency: 'USD',
    monthlyBaseMinor: 399,
    hourlyMinor: 26,
    minimumSeconds: 3600,
    regionName: 'Singapore',
    continent: 'asia',
    regionGroup: 'Southeast Asia',
    availabilityStatus: 'available',
  },
  {
    offerId: 'together-lodge-sin',
    version: 1,
    displayName: 'Together Lodge (Singapore)',
    tier: 'lodge',
    recommendedPlayers: '4–12 players',
    provider: 'azure-aci',
    billingMode: 'hourly',
    regionCode: 'sgp-singapore-1',
    zoneCode: 'southeastasia',
    packageCode: 'aci-3c8g-southeastasia',
    vcpu: 3,
    memoryGiB: 8,
    maxStorageGiB: 25,
    currency: 'USD',
    monthlyBaseMinor: 399,
    hourlyMinor: 43,
    minimumSeconds: 3600,
    regionName: 'Singapore',
    continent: 'asia',
    regionGroup: 'Southeast Asia',
    availabilityStatus: 'available',
  },
  {
    offerId: 'together-village-sin',
    version: 1,
    displayName: 'Together Village (Singapore)',
    tier: 'village',
    recommendedPlayers: '8–25 players',
    provider: 'azure-aci',
    billingMode: 'hourly',
    regionCode: 'sgp-singapore-1',
    zoneCode: 'southeastasia',
    packageCode: 'aci-4c16g-southeastasia',
    vcpu: 4,
    memoryGiB: 16,
    maxStorageGiB: 50,
    currency: 'USD',
    monthlyBaseMinor: 399,
    hourlyMinor: 64,
    minimumSeconds: 3600,
    regionName: 'Singapore',
    continent: 'asia',
    regionGroup: 'Southeast Asia',
    availabilityStatus: 'available',
  },
  // South America — São Paulo
  {
    offerId: 'together-camp-gru',
    version: 1,
    displayName: 'Together Camp (São Paulo)',
    tier: 'camp',
    recommendedPlayers: '2–6 players',
    provider: 'azure-aci',
    billingMode: 'hourly',
    regionCode: 'br-saopaulo-1',
    zoneCode: 'brazilsouth',
    packageCode: 'aci-2c6g-brazilsouth',
    vcpu: 2,
    memoryGiB: 6,
    maxStorageGiB: 10,
    currency: 'USD',
    monthlyBaseMinor: 399,
    hourlyMinor: 40,
    minimumSeconds: 3600,
    regionName: 'São Paulo',
    continent: 'south-america',
    regionGroup: 'South America',
    availabilityStatus: 'available',
  },
  {
    offerId: 'together-lodge-gru',
    version: 1,
    displayName: 'Together Lodge (São Paulo)',
    tier: 'lodge',
    recommendedPlayers: '4–12 players',
    provider: 'azure-aci',
    billingMode: 'hourly',
    regionCode: 'br-saopaulo-1',
    zoneCode: 'brazilsouth',
    packageCode: 'aci-3c8g-brazilsouth',
    vcpu: 3,
    memoryGiB: 8,
    maxStorageGiB: 25,
    currency: 'USD',
    monthlyBaseMinor: 399,
    hourlyMinor: 64,
    minimumSeconds: 3600,
    regionName: 'São Paulo',
    continent: 'south-america',
    regionGroup: 'South America',
    availabilityStatus: 'available',
  },
  {
    offerId: 'together-village-gru',
    version: 1,
    displayName: 'Together Village (São Paulo)',
    tier: 'village',
    recommendedPlayers: '8–25 players',
    provider: 'azure-aci',
    billingMode: 'hourly',
    regionCode: 'br-saopaulo-1',
    zoneCode: 'brazilsouth',
    packageCode: 'aci-4c16g-brazilsouth',
    vcpu: 4,
    memoryGiB: 16,
    maxStorageGiB: 50,
    currency: 'USD',
    monthlyBaseMinor: 399,
    hourlyMinor: 96,
    minimumSeconds: 3600,
    regionName: 'São Paulo',
    continent: 'south-america',
    regionGroup: 'South America',
    availabilityStatus: 'available',
  },
]

const DEDICATED_ERROR_FACTORY: DpopErrorFactory<DedicatedRentalApiError> = {
  authRequired: () => new DedicatedRentalApiError('Sign in to manage dedicated servers.', 401, 'authentication_required'),
  networkError: () => new DedicatedRentalApiError('The dedicated rental service could not be reached.', 0, 'network_error'),
  httpError: (status, message, code, requestId) => new DedicatedRentalApiError(message, status, code, requestId),
  isInstance: (error): error is DedicatedRentalApiError => error instanceof DedicatedRentalApiError,
  getStatus: (error) => error.status,
  getCode: (error) => error.code,
}

export class DedicatedRentalApiClient implements DedicatedRentalApi {
  private readonly createIdempotencyKey: () => string

  constructor(private readonly options: DedicatedRentalApiOptions) {
    this.createIdempotencyKey = options.createIdempotencyKey ?? (() => createBrowserId('dedicated'))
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

  async getFundingLink(serviceId: string): Promise<DedicatedRentalFundingLink> {
    const raw = await this.request<Partial<DedicatedRentalFundingLink>>(
      `/v1/dedicated-rental/services/${encodeURIComponent(serviceId)}/funding-link`,
      { method: 'GET' },
    )
    return normalizeFundingLink(raw)
  }

  async createOrRotateFundingLink(serviceId: string, options?: { rotate?: boolean }): Promise<DedicatedRentalFundingLink> {
    const raw = await this.request<Partial<DedicatedRentalFundingLink>>(
      `/v1/dedicated-rental/services/${encodeURIComponent(serviceId)}/funding-link`,
      {
        method: 'POST',
        body: JSON.stringify({ ...(options?.rotate ? { rotate: true } : {}) }),
        idempotencyKey: this.createIdempotencyKey(),
      },
    )
    return normalizeFundingLink(raw)
  }

  async disableFundingLink(serviceId: string): Promise<DedicatedRentalFundingLink> {
    const raw = await this.request<Partial<DedicatedRentalFundingLink>>(
      `/v1/dedicated-rental/services/${encodeURIComponent(serviceId)}/funding-link`,
      {
        method: 'DELETE',
        idempotencyKey: this.createIdempotencyKey(),
      },
    )
    return normalizeFundingLink(raw)
  }

  private request<T>(
    path: string,
    init: { method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'; body?: string; idempotencyKey?: string },
  ): Promise<T> {
    return dpopJsonRequest(
      this.options.baseUrl,
      path,
      init,
      {
        ...this.options,
        retryAttempts: this.options.retryAttempts ?? 0,
        createRequestId: this.options.createRequestId ?? (() => createBrowserId('dedicated')),
      },
      DEDICATED_ERROR_FACTORY,
      'Dedicated server request',
    )
  }
}

/**
 * Advances a single transitional Dedicated Rental v1 allocation one safe step:
 * - `creating` -> calls `/reconcile` until compute IP is assigned and stage moves to `bootstrapping`
 * - `bootstrapping` (with IP) -> calls one-shot `/bootstrap` (for VM providers that need SSH bootstrap)
 * - `saved` -> calls `/release` to free compute resources and settle billing
 * - `releasing` -> calls `/reconcile` until provider confirms absent and billing finalizes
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
        // Allow retry while bootstrap transport is still coming up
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

function normalizeFundingLink(raw: Partial<DedicatedRentalFundingLink>): DedicatedRentalFundingLink {
  const isEnabled = Boolean(raw.shareEnabled ?? raw.enabled)
  return {
    ...raw,
    enabled: isEnabled,
    shareEnabled: isEnabled,
  }
}

export interface DedicatedFundingApiOptions {
  baseUrl: string
  fetch?: typeof globalThis.fetch
  createIdempotencyKey?: () => string
}

export interface CreatePublicFundingOrderInput {
  amountMinor: number
  contributorLabel?: string
  language?: string
  successUrl?: string
  idempotencyKey?: string
}

/**
 * Standalone public (unauthenticated) client for Friend AA / Chip-In pages.
 */
export class DedicatedFundingApiClient {
  private readonly baseUrl: string
  private readonly fetchImpl: typeof globalThis.fetch
  private readonly createIdempotencyKey: () => string

  constructor(options: DedicatedFundingApiOptions) {
    this.baseUrl = options.baseUrl.replace(/\/$/, '')
    this.fetchImpl = options.fetch ?? globalThis.fetch.bind(globalThis)
    this.createIdempotencyKey = options.createIdempotencyKey ?? (() => createBrowserId('fund'))
  }

  getSummary(shareCode: string): Promise<PublicDedicatedFundingSummary> {
    return this.request<PublicDedicatedFundingSummary>(
      `/v1/public/dedicated-funding/${encodeURIComponent(shareCode)}`,
      { method: 'GET' },
    )
  }

  createOrder(
    shareCode: string,
    input: CreatePublicFundingOrderInput,
  ): Promise<import('./billing').WaffoOrder> {
    const idempotencyKey = input.idempotencyKey ?? this.createIdempotencyKey()
    const trimmedLabel = input.contributorLabel?.trim().slice(0, 32)
    return this.request<import('./billing').WaffoOrder>(
      `/v1/public/dedicated-funding/${encodeURIComponent(shareCode)}/orders`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Idempotency-Key': idempotencyKey,
        },
        body: JSON.stringify({
          amountMinor: input.amountMinor,
          ...(trimmedLabel ? { contributorLabel: trimmedLabel } : {}),
          ...(input.language ? { language: input.language } : {}),
          ...(input.successUrl ? { successUrl: input.successUrl } : {}),
        }),
      },
    )
  }

  getOrderStatus(shareCode: string, orderId: string): Promise<PublicDedicatedFundingOrderStatus> {
    return this.request<PublicDedicatedFundingOrderStatus>(
      `/v1/public/dedicated-funding/${encodeURIComponent(shareCode)}/orders/${encodeURIComponent(orderId)}`,
      { method: 'GET' },
    )
  }

  private async request<T>(path: string, init: RequestInit): Promise<T> {
    let response: Response
    try {
      response = await this.fetchImpl(`${this.baseUrl}${path}`, {
        ...init,
        headers: {
          Accept: 'application/json',
          ...(init.headers || {}),
        },
      })
    } catch {
      throw new DedicatedRentalApiError('The funding service could not be reached.', 0, 'network_error')
    }
    const text = await response.text()
    let data: unknown
    try {
      data = text ? JSON.parse(text) : undefined
    } catch {
      data = undefined
    }
    if (!response.ok) {
      const obj = (data && typeof data === 'object') ? data as Record<string, unknown> : undefined
      const code = typeof obj?.error === 'string'
        ? obj.error
        : typeof obj?.code === 'string'
        ? obj.code
        : undefined
      const message = typeof obj?.message === 'string'
        ? obj.message
        : code || `Request failed (${response.status})`
      throw new DedicatedRentalApiError(message, response.status, code)
    }
    return data as T
  }
}

