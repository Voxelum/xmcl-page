<template>
  <section v-if="enabled" class="dedicated-panel">
    <header class="dedicated-header">
      <div>
        <p class="eyebrow">{{ t('commercial.dedicated.eyebrow') }}</p>
        <h2>{{ t('commercial.dedicated.title') }}</h2>
        <p class="dedicated-subtitle">{{ t('commercial.dedicated.description') }}</p>
      </div>
      <div v-if="accountSession.session" class="dedicated-header-actions">
        <button
          type="button"
          class="secondary"
          :disabled="loading || busy"
          @click="refresh"
        >
          {{ loading ? t('commercial.common.loading') : t('commercial.dedicated.refresh') }}
        </button>
      </div>
    </header>

    <p v-if="notice" :class="['dedicated-notice', { error: noticeError }]" role="status">{{ notice }}</p>

    <section v-if="regionGroups.length" class="dedicated-catalog">
      <div class="region-selector" role="tablist" :aria-label="t('commercial.dedicated.regionSelectorLabel')">
        <button
          v-for="region in regionGroups"
          :key="region.regionCode"
          type="button"
          role="tab"
          :aria-selected="selectedRegionCode === region.regionCode"
          :class="[
            'region-pill',
            {
              active: selectedRegionCode === region.regionCode,
              'coming-soon': region.availabilityStatus === 'coming_soon',
            },
          ]"
          @click="selectedRegionCode = region.regionCode"
        >
          <div class="region-pill-top">
            <span class="region-pill-name">{{ region.regionName }}</span>
            <span v-if="region.availabilityStatus === 'coming_soon'" class="region-badge coming-soon">
              {{ t('commercial.dedicated.comingSoonBadge') }}
            </span>
            <span v-else-if="region.recommended" class="region-badge recommended">
              {{ t('commercial.dedicated.recommendedBadge') }}
            </span>
          </div>
          <div class="region-pill-meta">
            <span v-if="region.regionGroup">{{ region.regionGroup }}</span>
            <span class="region-pill-price">
              {{ t('commercial.dedicated.fromHourly', {
                hourly: money({ currency: region.currency, amountMinor: region.startingHourlyMinor }),
              }) }}
            </span>
          </div>
        </button>
      </div>

      <p v-if="selectedRegion?.availabilityStatus === 'coming_soon'" class="region-coming-soon-notice">
        {{ t('commercial.dedicated.comingSoonNotice', { region: selectedRegion.regionName }) }}
      </p>

      <div v-if="selectedRegionOffers.length" class="dedicated-offers">
        <article
          v-for="offer in selectedRegionOffers"
          :key="`${offer.offerId}@${offer.version}`"
          :class="['dedicated-offer-card', { 'is-coming-soon': isOfferComingSoon(offer) }]"
        >
          <div class="offer-top">
            <span class="offer-region">{{ offer.regionName || selectedRegion?.regionName || offer.regionCode }}</span>
            <span v-if="isOfferComingSoon(offer)" class="offer-badge coming-soon">
              {{ t('commercial.dedicated.comingSoonBadge') }}
            </span>
            <span v-else-if="offer.recommendedPlayers" class="offer-badge">
              {{ offer.recommendedPlayers }}
            </span>
            <span v-else class="offer-badge">{{ t('commercial.dedicated.stagingBadge') }}</span>
          </div>
          <h3>{{ offer.displayName }}</h3>
          <p v-if="offer.description" class="offer-description">{{ offer.description }}</p>
          <div class="offer-pricing">
            <strong>{{ money({ currency: offer.currency, amountMinor: offer.monthlyBaseMinor }) }}</strong>
            <span>{{ t('commercial.dedicated.perMonth') }}</span>
            <span class="offer-hourly">
              {{ t('commercial.dedicated.hourlyRate', {
                hourly: money({ currency: offer.currency, amountMinor: offer.hourlyMinor }),
                hours: Math.max(1, Math.round(offer.minimumSeconds / 3600)),
              }) }}
            </span>
          </div>
          <dl class="offer-specs">
            <div>
              <dt>{{ t('commercial.plus.catalog.cpu') }}</dt>
              <dd>{{ offer.vcpu }} vCPU</dd>
            </div>
            <div>
              <dt>{{ t('commercial.plus.catalog.memory') }}</dt>
              <dd>{{ offer.memoryGiB }} GiB</dd>
            </div>
            <div>
              <dt>{{ t('commercial.plus.catalog.storage') }}</dt>
              <dd>{{ offer.maxStorageGiB }} GiB</dd>
            </div>
          </dl>
          <div class="offer-create">
            <input
              v-model="newServiceNames[offer.offerId]"
              type="text"
              maxlength="48"
              :placeholder="t('commercial.dedicated.namePlaceholder')"
              :disabled="busy || isOfferComingSoon(offer)"
            />
            <div class="subdomain-input-group">
              <input
                v-model="newServiceSubdomains[offer.offerId]"
                type="text"
                maxlength="32"
                :placeholder="t('commercial.dedicated.subdomainPlaceholder')"
                :disabled="busy || isOfferComingSoon(offer)"
              />
              <span class="subdomain-suffix">.{{ effectiveDnsBaseDomain }}</span>
            </div>
            <button
              type="button"
              :disabled="busy || !accountSession.session || isOfferComingSoon(offer)"
              @click="createService(offer)"
            >
              {{ isOfferComingSoon(offer)
                ? t('commercial.dedicated.comingSoonButton')
                : busy
                  ? t('commercial.dedicated.working')
                  : t('commercial.dedicated.subscribe') }}
            </button>
          </div>
        </article>
      </div>
    </section>

    <section v-if="services.length" class="dedicated-services">
      <article
        v-for="service in services"
        :key="service.serviceId"
        class="dedicated-service-card"
      >
        <div class="service-header">
          <div>
            <div class="service-title-row">
              <h3>{{ service.name }}</h3>
              <span :class="['stage-pill', stageTone(service)]">
                {{ stageLabel(service) }}
              </span>
            </div>
            <p class="service-meta">
              {{ service.offer.displayName }} ·
              {{ money({ currency: service.offer.currency, amountMinor: service.offer.hourlyMinor }) }}{{ t('commercial.dedicated.perHourShort') }} ·
              {{ t('commercial.dedicated.generation', { count: service.generation }) }}
            </p>
          </div>

          <div class="service-actions">
            <button
              v-if="canStart(service)"
              type="button"
              :disabled="busyServiceId === service.serviceId"
              @click="startService(service)"
            >
              {{ busyServiceId === service.serviceId ? t('commercial.dedicated.working') : t('commercial.dedicated.start') }}
            </button>
            <button
              v-if="canStop(service)"
              type="button"
              class="secondary"
              :disabled="busyServiceId === service.serviceId"
              @click="stopService(service)"
            >
              {{ busyServiceId === service.serviceId ? t('commercial.dedicated.working') : t('commercial.dedicated.stop') }}
            </button>
          </div>
        </div>

        <p class="stage-hint">{{ stageDescription(service) }}</p>

        <div v-if="serviceAddress(service)" class="address-box">
          <div>
            <small>{{ t('commercial.dedicated.addressLabel') }}</small>
            <code>{{ serviceAddress(service) }}</code>
          </div>
          <button
            type="button"
            class="secondary"
            @click="copyAddress(service)"
          >
            {{ copiedServiceId === service.serviceId ? t('commercial.dedicated.copied') : t('commercial.dedicated.copyAddress') }}
          </button>
        </div>

        <div class="subdomain-row">
          <template v-if="editingSubdomainServiceId === service.serviceId">
            <div class="subdomain-input-group">
              <input
                v-model="editingSubdomainValue"
                type="text"
                maxlength="32"
                :placeholder="t('commercial.dedicated.subdomainPlaceholder')"
                :disabled="savingSubdomainServiceId === service.serviceId"
                @keyup.enter="saveSubdomain(service)"
              />
              <span class="subdomain-suffix">.{{ effectiveDnsBaseDomain }}</span>
            </div>
            <div class="subdomain-edit-actions">
              <button
                type="button"
                :disabled="savingSubdomainServiceId === service.serviceId || !editingSubdomainValue.trim()"
                @click="saveSubdomain(service)"
              >
                {{ savingSubdomainServiceId === service.serviceId ? t('commercial.dedicated.working') : t('commercial.dedicated.subdomainSave') }}
              </button>
              <button
                type="button"
                class="secondary"
                :disabled="savingSubdomainServiceId === service.serviceId"
                @click="cancelEditSubdomain"
              >
                {{ t('commercial.dedicated.subdomainCancel') }}
              </button>
            </div>
          </template>
          <template v-else>
            <div class="subdomain-display">
              <small>{{ t('commercial.dedicated.subdomainLabel') }}</small>
              <code>{{ service.hostname || (service.subdomain ? `${service.subdomain}.${effectiveDnsBaseDomain}` : '—') }}</code>
            </div>
            <button
              type="button"
              class="secondary"
              :disabled="busyServiceId === service.serviceId || savingSubdomainServiceId === service.serviceId"
              @click="startEditSubdomain(service)"
            >
              {{ t('commercial.dedicated.subdomainEdit') }}
            </button>
          </template>
        </div>

        <div class="service-footer">
          <div class="service-footer-info">
            <span v-if="service.canonical">
              {{ t('commercial.dedicated.lastSaved', {
                size: formatBytes(service.canonical.sizeBytes),
                time: formatDateTime(service.canonical.committedAt),
              }) }}
            </span>
            <span v-else>{{ t('commercial.dedicated.noSnapshotYet') }}</span>
            <span v-if="service.activeAllocation?.lastError" class="service-error">
              {{ service.activeAllocation.lastError }}
            </span>
          </div>
          <div class="service-footer-actions">
            <button
              v-if="service.canonical"
              type="button"
              class="subtle-action"
              :disabled="downloadingServiceId === service.serviceId || busyServiceId === service.serviceId"
              @click="downloadWorld(service)"
            >
              {{ downloadingServiceId === service.serviceId ? t('commercial.dedicated.working') : t('commercial.dedicated.downloadWorld') }}
            </button>
            <button
              v-if="canCancel(service)"
              type="button"
              class="subtle-action danger"
              :disabled="busyServiceId === service.serviceId"
              @click="cancelService(service)"
            >
              {{ busyServiceId === service.serviceId ? t('commercial.dedicated.working') : t('commercial.dedicated.cancelService') }}
            </button>
          </div>
        </div>
      </article>
    </section>

    <p v-else-if="accountSession.session && !loading && loaded" class="dedicated-empty">
      {{ t('commercial.dedicated.empty') }}
    </p>
  </section>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, reactive, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { accountSession, initializeAccountSession, refreshAccountSession } from '../../lib/accountSession'
import { formatIsoMoney } from '../../lib/commercialization/billing'
import {
  advanceDedicatedRentalStep,
  DedicatedRentalApiClient,
  DedicatedRentalApiError,
  formatDedicatedAddress,
  groupOffersByRegion,
  isDedicatedTransitionalStage,
  resolveRecommendedRegionCode,
  sanitizeSubdomainSuggestion,
  type DedicatedRentalOffer,
  type DedicatedRentalServiceRecord,
} from '../../lib/commercialization/dedicatedRental'

const props = defineProps<{
  apiBaseUrl: string
  enabled: boolean
}>()

const emit = defineEmits<{
  balanceChanged: []
}>()

const { locale, t } = useI18n()
const loading = ref(false)
const loaded = ref(false)
const busy = ref(false)
const busyServiceId = ref<string>()
const downloadingServiceId = ref<string>()
const copiedServiceId = ref<string>()
const notice = ref('')
const noticeError = ref(false)
const offers = ref<DedicatedRentalOffer[]>([])
const dnsBaseDomain = ref<string>()
const recommendedRegionCode = ref<string>()
const selectedRegionCode = ref<string>()
const services = ref<DedicatedRentalServiceRecord[]>([])
const newServiceNames = reactive<Record<string, string>>({})
const newServiceSubdomains = reactive<Record<string, string>>({})
const editingSubdomainServiceId = ref<string>()
const editingSubdomainValue = ref('')
const savingSubdomainServiceId = ref<string>()
const bootstrappedAllocations = new Set<string>()
let pollTimer: number | undefined
let polling = false

const effectiveDnsBaseDomain = computed(() => {
  if (dnsBaseDomain.value?.trim()) return dnsBaseDomain.value.trim()
  return props.apiBaseUrl.includes('staging') ? 'play-staging.xmcl.app' : 'play.xmcl.app'
})

const suggestedSubdomain = computed(() => {
  for (const identity of accountSession.identities) {
    const candidate = sanitizeSubdomainSuggestion(identity.displayName)
    if (candidate) return candidate
  }
  return ''
})

const api = computed(() => props.enabled && props.apiBaseUrl
  ? new DedicatedRentalApiClient({
      baseUrl: props.apiBaseUrl,
      getSession: async () => {
        await initializeAccountSession()
        return accountSession.session
      },
      refreshSession: refreshAccountSession,
    })
  : undefined)

const regionGroups = computed(() =>
  groupOffersByRegion(offers.value, {
    recommendedRegionCode: recommendedRegionCode.value,
  }),
)

const selectedRegion = computed(() =>
  regionGroups.value.find((g) => g.regionCode === selectedRegionCode.value) ?? regionGroups.value[0],
)

const selectedRegionOffers = computed(() => selectedRegion.value?.offers ?? [])

const hasTransitionalService = computed(() =>
  services.value.some((s) => isDedicatedTransitionalStage(s.activeAllocation?.stage)),
)

watch(() => accountSession.session?.accountId, (accountId) => {
  if (props.enabled && accountId) void refresh()
  else {
    offers.value = []
    recommendedRegionCode.value = undefined
    selectedRegionCode.value = undefined
    services.value = []
    loaded.value = false
    stopPolling()
  }
})

watch(hasTransitionalService, (active) => {
  if (active) startPolling()
  else stopPolling()
})

onMounted(() => {
  if (props.enabled && accountSession.session) void refresh()
})

onBeforeUnmount(() => {
  stopPolling()
})

function startPolling() {
  if (pollTimer !== undefined) return
  pollTimer = window.setInterval(() => {
    void pollTick()
  }, 6000)
}

function stopPolling() {
  if (pollTimer !== undefined) {
    window.clearInterval(pollTimer)
    pollTimer = undefined
  }
}

async function pollTick() {
  if (polling || !api.value || !accountSession.session) return
  polling = true
  try {
    const transitional = services.value.filter((s) =>
      isDedicatedTransitionalStage(s.activeAllocation?.stage),
    )
    for (const service of transitional) {
      try {
        await advanceDedicatedRentalStep(api.value, service, bootstrappedAllocations)
      } catch (err) {
        // Fresh VMs may still be warming up sshd; surface only non-transient errors.
        if (err instanceof DedicatedRentalApiError && err.status !== 502 && err.status !== 503 && err.status !== 409) {
          noticeError.value = true
          notice.value = err.message
        }
      }
    }
    const previousActive = services.value.map((s) => s.activeAllocation?.stage).join(',')
    const nextServices = await api.value.listServices()
    services.value = nextServices
    const nextActive = nextServices.map((s) => s.activeAllocation?.stage).join(',')
    if (previousActive !== nextActive) {
      emit('balanceChanged')
    }
  } finally {
    polling = false
  }
}

async function refresh() {
  if (!api.value || !accountSession.session) return
  loading.value = true
  noticeError.value = false
  try {
    const [catalog, nextServices] = await Promise.all([
      api.value.listOffersCatalog(),
      api.value.listServices(),
    ])
    offers.value = catalog.offers
    dnsBaseDomain.value = catalog.dnsBaseDomain
    recommendedRegionCode.value = catalog.recommendedRegionCode
    const groups = groupOffersByRegion(catalog.offers, {
      recommendedRegionCode: catalog.recommendedRegionCode,
    })
    if (!selectedRegionCode.value || !groups.some((g) => g.regionCode === selectedRegionCode.value)) {
      selectedRegionCode.value = resolveRecommendedRegionCode(groups, {
        recommendedRegionCode: catalog.recommendedRegionCode,
      })
    }
    for (const offer of catalog.offers) {
      if (newServiceSubdomains[offer.offerId] === undefined && suggestedSubdomain.value) {
        newServiceSubdomains[offer.offerId] = suggestedSubdomain.value
      }
    }
    services.value = nextServices
    loaded.value = true
    notice.value = ''
  } catch (err) {
    if (err instanceof DedicatedRentalApiError && err.status === 404) {
      offers.value = []
      services.value = []
      loaded.value = true
      return
    }
    noticeError.value = true
    notice.value = err instanceof Error ? err.message : t('commercial.dedicated.loadError')
  } finally {
    loading.value = false
  }
}

function formatDedicatedError(err: unknown, fallbackKey: string): string {
  if (err instanceof DedicatedRentalApiError) {
    if (err.code === 'subdomain_taken' || err.status === 409 && err.message.toLowerCase().includes('subdomain')) {
      return t('commercial.dedicated.subdomainTaken')
    }
    if (err.code === 'subdomain_reserved') {
      return t('commercial.dedicated.subdomainReserved')
    }
    if (err.code === 'invalid_subdomain') {
      return t('commercial.dedicated.subdomainInvalid')
    }
    return err.message
  }
  return err instanceof Error ? err.message : t(fallbackKey)
}

async function createService(offer: DedicatedRentalOffer) {
  if (!api.value || isOfferComingSoon(offer)) return
  busy.value = true
  noticeError.value = false
  notice.value = ''
  try {
    await api.value.createService({
      offerId: offer.offerId,
      offerVersion: offer.version,
      name: newServiceNames[offer.offerId],
      subdomain: newServiceSubdomains[offer.offerId],
    })
    newServiceNames[offer.offerId] = ''
    newServiceSubdomains[offer.offerId] = ''
    await refresh()
    emit('balanceChanged')
  } catch (err) {
    noticeError.value = true
    notice.value = formatDedicatedError(err, 'commercial.dedicated.createError')
  } finally {
    busy.value = false
  }
}

function startEditSubdomain(service: DedicatedRentalServiceRecord) {
  editingSubdomainServiceId.value = service.serviceId
  editingSubdomainValue.value = service.subdomain ?? ''
}

function cancelEditSubdomain() {
  editingSubdomainServiceId.value = undefined
  editingSubdomainValue.value = ''
}

async function saveSubdomain(service: DedicatedRentalServiceRecord) {
  if (!api.value) return
  const nextSubdomain = editingSubdomainValue.value.trim().toLowerCase()
  if (!nextSubdomain) return
  savingSubdomainServiceId.value = service.serviceId
  noticeError.value = false
  notice.value = ''
  try {
    const updated = await api.value.updateSubdomain(service.serviceId, nextSubdomain)
    services.value = services.value.map((s) =>
      s.serviceId === service.serviceId
        ? { ...s, subdomain: updated.subdomain, hostname: updated.hostname, updatedAt: updated.updatedAt }
        : s,
    )
    editingSubdomainServiceId.value = undefined
    editingSubdomainValue.value = ''
    notice.value = t('commercial.dedicated.subdomainUpdated')
  } catch (err) {
    noticeError.value = true
    notice.value = formatDedicatedError(err, 'commercial.dedicated.subdomainError')
  } finally {
    savingSubdomainServiceId.value = undefined
  }
}

async function startService(service: DedicatedRentalServiceRecord) {
  if (!api.value) return
  busyServiceId.value = service.serviceId
  noticeError.value = false
  notice.value = ''
  try {
    await api.value.startService(service.serviceId)
    await refresh()
    emit('balanceChanged')
  } catch (err) {
    noticeError.value = true
    notice.value = err instanceof Error ? err.message : t('commercial.dedicated.startError')
  } finally {
    busyServiceId.value = undefined
  }
}

async function stopService(service: DedicatedRentalServiceRecord) {
  if (!api.value) return
  busyServiceId.value = service.serviceId
  noticeError.value = false
  notice.value = ''
  try {
    await api.value.stopService(service.serviceId)
    await refresh()
  } catch (err) {
    noticeError.value = true
    notice.value = err instanceof Error ? err.message : t('commercial.dedicated.stopError')
  } finally {
    busyServiceId.value = undefined
  }
}

async function downloadWorld(service: DedicatedRentalServiceRecord) {
  if (!api.value || !service.canonical) return
  downloadingServiceId.value = service.serviceId
  noticeError.value = false
  notice.value = ''
  try {
    const result = await api.value.getDedicatedRentalWorldDownload(service.serviceId)
    window.open(result.downloadUrl, '_blank', 'noopener,noreferrer')
  } catch (err) {
    noticeError.value = true
    notice.value = err instanceof Error ? err.message : t('commercial.dedicated.downloadWorldError')
  } finally {
    downloadingServiceId.value = undefined
  }
}

async function cancelService(service: DedicatedRentalServiceRecord) {
  if (!api.value || !canCancel(service)) return
  const confirmed = window.confirm(
    t('commercial.dedicated.cancelConfirm', { name: service.name }),
  )
  if (!confirmed) return
  busyServiceId.value = service.serviceId
  noticeError.value = false
  notice.value = ''
  try {
    await api.value.cancelDedicatedRentalService(service.serviceId)
    await refresh()
    emit('balanceChanged')
    notice.value = t('commercial.dedicated.cancelSuccess', { name: service.name })
  } catch (err) {
    noticeError.value = true
    notice.value = err instanceof Error ? err.message : t('commercial.dedicated.cancelError')
  } finally {
    busyServiceId.value = undefined
  }
}

function isOfferComingSoon(offer: DedicatedRentalOffer) {
  return offer.availabilityStatus === 'coming_soon'
}

function canCancel(service: DedicatedRentalServiceRecord) {
  return service.status === 'active' && !service.activeAllocation
}

async function copyAddress(service: DedicatedRentalServiceRecord) {
  const addr = serviceAddress(service)
  if (!addr) return
  try {
    await navigator.clipboard.writeText(addr)
    copiedServiceId.value = service.serviceId
    window.setTimeout(() => {
      if (copiedServiceId.value === service.serviceId) copiedServiceId.value = undefined
    }, 2000)
  } catch {
    noticeError.value = true
    notice.value = addr
  }
}

function canStart(service: DedicatedRentalServiceRecord) {
  return service.status === 'active' && !service.activeAllocation
}

function canStop(service: DedicatedRentalServiceRecord) {
  const stage = service.activeAllocation?.stage
  return stage === 'ready' || stage === 'enrolled'
}

function serviceAddress(service: DedicatedRentalServiceRecord) {
  if (service.activeAllocation?.stage !== 'ready') return ''
  return formatDedicatedAddress(service.activeAllocation, service.hostname)
}

function stageTone(service: DedicatedRentalServiceRecord) {
  const stage = service.activeAllocation?.stage
  if (!stage) return 'idle'
  if (stage === 'ready') return 'ready'
  if (stage === 'failed') return 'failed'
  return 'working'
}

function stageLabel(service: DedicatedRentalServiceRecord) {
  const stage = service.activeAllocation?.stage ?? 'idle'
  return t(`commercial.dedicated.stage.${stage}`)
}

function stageDescription(service: DedicatedRentalServiceRecord) {
  const stage = service.activeAllocation?.stage ?? 'idle'
  return t(`commercial.dedicated.stageHint.${stage}`)
}

function money(value: { currency: string; amountMinor: number }) {
  return formatIsoMoney(value, locale.value)
}

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KiB`
  return `${(bytes / (1024 * 1024)).toFixed(2)} MiB`
}

function formatDateTime(iso: string) {
  return new Intl.DateTimeFormat(locale.value, { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(iso))
}
</script>

<style scoped>
.dedicated-panel { background: var(--xmcl-panel); border: 1px solid var(--xmcl-line); border-radius: 16px; display: grid; gap: 20px; padding: 24px; }
.dedicated-header { align-items: end; display: flex; gap: 24px; justify-content: space-between; }
.dedicated-header h2 { font-size: 26px; letter-spacing: -.035em; margin: 4px 0 6px; }
.dedicated-subtitle { color: var(--xmcl-muted); font-size: 13px; line-height: 1.5; max-width: 640px; margin: 0; }
.eyebrow { color: var(--xmcl-orange); font-size: 10px; font-weight: 850; letter-spacing: .13em; margin: 0; text-transform: uppercase; }
.dedicated-notice { background: color-mix(in srgb, var(--xmcl-ink) 5%, transparent); border: 1px solid var(--xmcl-line); border-radius: 10px; font-size: 13px; margin: 0; padding: 12px 14px; }
.dedicated-notice.error { border-color: #bd3f2b; color: #bd3f2b; }
.dedicated-catalog { display: grid; gap: 16px; }
.region-selector { display: flex; flex-wrap: wrap; gap: 10px; }
.region-pill { align-items: flex-start; background: color-mix(in srgb, var(--xmcl-ink) 3%, transparent); border: 1px solid var(--xmcl-line); border-radius: 12px; color: var(--xmcl-ink); cursor: pointer; display: flex; flex: 1 1 170px; flex-direction: column; gap: 6px; padding: 11px 14px; text-align: left; transition: border-color .15s ease, background .15s ease; white-space: normal; }
.region-pill:hover { border-color: color-mix(in srgb, var(--xmcl-ink) 35%, transparent); }
.region-pill.active { background: color-mix(in srgb, var(--xmcl-lime) 14%, var(--xmcl-panel)); border-color: var(--xmcl-ink); box-shadow: 0 0 0 1px var(--xmcl-ink); }
.region-pill.coming-soon { opacity: .82; }
.region-pill-top { align-items: center; display: flex; gap: 6px; justify-content: space-between; width: 100%; }
.region-pill-name { font-size: 13px; font-weight: 800; letter-spacing: -.01em; }
.region-badge { border-radius: 999px; font-size: 9px; font-weight: 850; letter-spacing: .04em; padding: 2px 7px; text-transform: uppercase; white-space: nowrap; }
.region-badge.recommended { background: var(--xmcl-lime); color: #17211f; }
.region-badge.coming-soon { background: color-mix(in srgb, var(--xmcl-ink) 12%, transparent); color: var(--xmcl-muted); }
.region-pill-meta { align-items: center; color: var(--xmcl-muted); display: flex; font-size: 11px; font-weight: 600; gap: 8px; justify-content: space-between; width: 100%; }
.region-pill-price { color: var(--xmcl-orange); font-weight: 750; white-space: nowrap; }
.region-coming-soon-notice { background: color-mix(in srgb, var(--xmcl-ink) 4%, transparent); border: 1px dashed var(--xmcl-line); border-radius: 10px; color: var(--xmcl-muted); font-size: 12px; margin: 0; padding: 10px 14px; }
.dedicated-offers { display: grid; gap: 16px; grid-template-columns: repeat(3, minmax(0, 1fr)); }
.dedicated-offer-card { background: color-mix(in srgb, var(--xmcl-ink) 3%, transparent); border: 1px solid var(--xmcl-line); border-radius: 14px; display: flex; flex-direction: column; gap: 14px; padding: 20px; }
.dedicated-offer-card.is-coming-soon { opacity: .78; }
.offer-top { align-items: center; display: flex; justify-content: space-between; gap: 8px; }
.offer-region { color: var(--xmcl-orange); font-size: 10px; font-weight: 850; letter-spacing: .1em; text-transform: uppercase; }
.offer-badge { background: var(--xmcl-lime); border-radius: 999px; color: #17211f; font-size: 10px; font-weight: 850; padding: 3px 8px; }
.offer-badge.coming-soon { background: color-mix(in srgb, var(--xmcl-ink) 12%, transparent); color: var(--xmcl-muted); }
.dedicated-offer-card h3 { font-size: 20px; letter-spacing: -.03em; margin: 0; }
.offer-description { color: var(--xmcl-muted); font-size: 12px; line-height: 1.45; margin: -6px 0 0; }
.offer-pricing { align-items: baseline; display: flex; flex-wrap: wrap; gap: 4px 6px; }
.offer-pricing strong { font-size: 28px; letter-spacing: -.04em; line-height: 1.1; }
.offer-pricing span { color: var(--xmcl-muted); font-size: 12px; }
.offer-hourly { color: var(--xmcl-orange) !important; font-weight: 700; width: 100%; }
.offer-specs { border-bottom: 1px solid var(--xmcl-line); border-top: 1px solid var(--xmcl-line); display: grid; gap: 8px; grid-template-columns: repeat(3, minmax(0, 1fr)); margin: 0; padding: 12px 0; }
.offer-specs dt { color: var(--xmcl-muted); font-size: 10px; text-transform: uppercase; letter-spacing: .04em; }
.offer-specs dd { font-size: 13px; font-weight: 750; margin: 3px 0 0; }
.offer-create { display: flex; flex-direction: column; gap: 8px; margin-top: auto; }
.offer-create > input { background: var(--xmcl-panel); border: 1px solid var(--xmcl-line); border-radius: 8px; color: var(--xmcl-ink); font: inherit; font-size: 12px; min-width: 0; padding: 9px 11px; }
.subdomain-input-group { align-items: center; background: var(--xmcl-panel); border: 1px solid var(--xmcl-line); border-radius: 8px; display: flex; flex: 1; min-width: 0; overflow: hidden; }
.subdomain-input-group input { background: transparent; border: 0; color: var(--xmcl-ink); flex: 1; font: inherit; font-size: 12px; min-width: 0; outline: none; padding: 9px 0 9px 11px; }
.subdomain-suffix { color: var(--xmcl-muted); font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 11px; padding: 0 10px 0 4px; white-space: nowrap; }
.subdomain-row { align-items: center; background: var(--xmcl-panel); border: 1px solid var(--xmcl-line); border-radius: 10px; display: flex; gap: 12px; justify-content: space-between; padding: 10px 14px; }
.subdomain-display { min-width: 0; }
.subdomain-display small { color: var(--xmcl-muted); display: block; font-size: 10px; margin-bottom: 2px; }
.subdomain-display code { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 13px; font-weight: 700; word-break: break-all; }
.subdomain-edit-actions { display: flex; gap: 6px; }
.dedicated-services { display: grid; gap: 14px; }
.dedicated-service-card { background: color-mix(in srgb, var(--xmcl-ink) 3%, transparent); border: 1px solid var(--xmcl-line); border-radius: 14px; display: grid; gap: 12px; padding: 18px; }
.service-header { align-items: start; display: flex; gap: 16px; justify-content: space-between; }
.service-title-row { align-items: center; display: flex; flex-wrap: wrap; gap: 10px; }
.service-title-row h3 { font-size: 19px; margin: 0; }
.service-meta { color: var(--xmcl-muted); font-size: 12px; margin: 4px 0 0; }
.stage-pill { border-radius: 999px; font-size: 11px; font-weight: 800; padding: 3px 10px; }
.stage-pill.idle { background: color-mix(in srgb, var(--xmcl-ink) 10%, transparent); color: var(--xmcl-muted); }
.stage-pill.ready { background: color-mix(in srgb, #2e9b57 18%, transparent); color: #1d7a40; }
.stage-pill.working { background: color-mix(in srgb, var(--xmcl-orange) 16%, transparent); color: var(--xmcl-orange); }
.stage-pill.failed { background: color-mix(in srgb, #bd3f2b 16%, transparent); color: #bd3f2b; }
.service-actions { display: flex; gap: 8px; }
.stage-hint { color: var(--xmcl-muted); font-size: 12px; margin: 0; }
.address-box { align-items: center; background: var(--xmcl-panel); border: 1px solid var(--xmcl-line); border-radius: 10px; display: flex; gap: 12px; justify-content: space-between; padding: 12px 14px; }
.address-box small { color: var(--xmcl-muted); display: block; font-size: 10px; margin-bottom: 2px; }
.address-box code { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 15px; font-weight: 700; }
.service-footer { align-items: center; color: var(--xmcl-muted); display: flex; flex-wrap: wrap; font-size: 11px; gap: 12px; justify-content: space-between; }
.service-footer-info { display: flex; flex-wrap: wrap; gap: 10px; }
.service-footer-actions { display: flex; flex-wrap: wrap; gap: 8px; }
button.subtle-action { background: transparent; border: 1px solid var(--xmcl-line); border-radius: 7px; color: var(--xmcl-muted); font-size: 11px; font-weight: 700; padding: 5px 10px; }
button.subtle-action:hover:not(:disabled) { border-color: color-mix(in srgb, var(--xmcl-ink) 35%, transparent); color: var(--xmcl-ink); }
button.subtle-action.danger:hover:not(:disabled) { border-color: #bd3f2b; color: #bd3f2b; }
.service-error { color: #bd3f2b; font-weight: 700; }
.dedicated-empty { color: var(--xmcl-muted); font-size: 13px; margin: 0; }
button { background: var(--xmcl-lime); border: 1px solid var(--xmcl-ink); border-radius: 8px; color: #17211f; cursor: pointer; font: inherit; font-size: 12px; font-weight: 800; padding: 9px 14px; white-space: nowrap; }
button.secondary { background: transparent; border-color: var(--xmcl-line); color: var(--xmcl-ink); }
button:disabled { cursor: not-allowed; opacity: .55; }
@media (max-width: 960px) {
  .dedicated-offers { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (max-width: 640px) {
  .dedicated-offers { grid-template-columns: 1fr; }
  .dedicated-header, .service-header, .address-box, .subdomain-row, .offer-create { align-items: stretch; flex-direction: column; }
}
</style>
