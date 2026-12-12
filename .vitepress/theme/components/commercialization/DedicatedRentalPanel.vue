<template>
  <div v-if="enabled" class="dedicated-panel-host">
    <section v-if="services.length || notice" ref="panelRootRef" class="dedicated-panel">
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

      <!-- Active servers list -->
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
              <span class="region-tag">{{ service.offer.regionName || service.offer.regionCode }}</span>
            </div>
            <p class="service-meta">
              {{ service.offer.displayName }} ·
              {{ service.offer.vcpu }} vCPU · {{ service.offer.memoryGiB }} GiB ·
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
            <button
              v-if="service.activeAllocation"
              type="button"
              class="secondary"
              @click="toggleConsole(service)"
            >
              {{ openConsoleServiceId === service.serviceId ? t('commercial.dedicated.hideConsole') : t('commercial.dedicated.console') }}
            </button>
            <button
              type="button"
              class="secondary"
              @click="toggleSettings(service)"
            >
              {{ openSettingsServiceId === service.serviceId ? t('commercial.dedicated.hideSettings') : t('commercial.dedicated.settings') }}
            </button>
            <button
              v-if="service.canonical"
              type="button"
              class="secondary"
              :disabled="busyServiceId === service.serviceId"
              @click="downloadWorld(service)"
            >
              {{ t('commercial.dedicated.downloadWorld') }}
            </button>
            <button
              v-if="canStart(service)"
              type="button"
              class="danger"
              :disabled="busyServiceId === service.serviceId"
              @click="cancelService(service)"
            >
              {{ t('commercial.dedicated.cancelService') }}
            </button>
          </div>
        </div>

        <p class="stage-hint">{{ stageDescription(service) }}</p>

        <!-- 4-step progress stepper during transitional phases -->
        <ol v-if="progressSteps(service).length" class="progress-stepper">
          <li
            v-for="(step, idx) in progressSteps(service)"
            :key="step.key"
            :class="['step-item', step.state]"
          >
            <span class="step-num">{{ step.state === 'done' ? '✓' : idx + 1 }}</span>
            <span class="step-label">{{ step.label }}</span>
          </li>
        </ol>

        <!-- Always-visible connection address -->
        <div v-if="servicePrimaryAddress(service)" class="address-box">
          <div>
            <small>{{ t('commercial.dedicated.addressLabel') }}</small>
            <code>{{ servicePrimaryAddress(service) }}</code>
          </div>
          <div class="address-actions">
            <span v-if="service.activeAllocation?.stage === 'ready'" class="players-badge">
              {{ t('commercial.dedicated.playersOnline', {
                count: service.activeAllocation.onlinePlayers ?? 0,
                max: service.serverSettings?.maxPlayers ?? 10,
              }) }}
            </span>
            <button
              type="button"
              class="secondary"
              @click="copyAddress(service)"
            >
              {{ copiedServiceId === service.serviceId ? t('commercial.dedicated.copied') : t('commercial.dedicated.copyAddress') }}
            </button>
          </div>
        </div>

        <!-- Inline live console -->
        <div v-if="openConsoleServiceId === service.serviceId && service.activeAllocation" class="inline-console">
          <div class="console-header">
            <strong>{{ t('commercial.dedicated.consoleTitle') }}</strong>
            <div class="console-header-actions">
              <span class="console-players">
                {{ t('commercial.dedicated.playersOnline', {
                  count: consoleSnapshot?.onlinePlayers ?? service.activeAllocation.onlinePlayers ?? 0,
                  max: service.serverSettings?.maxPlayers ?? 10,
                }) }}
              </span>
              <button type="button" class="secondary small" @click="refreshConsole(service.serviceId)">
                {{ t('commercial.dedicated.refresh') }}
              </button>
            </div>
          </div>
          <pre class="console-log">{{ (consoleSnapshot?.lines ?? service.activeAllocation.consoleTail ?? []).join('\n') || t('commercial.dedicated.consoleEmpty') }}</pre>
          <div v-if="service.activeAllocation.stage === 'ready'" class="console-cmd-bar">
            <div class="quick-cmds">
              <button
                v-for="cmd in ['/list', '/save-all', '/say ']"
                :key="cmd"
                type="button"
                class="secondary small"
                @click="applyQuickCommand(service.serviceId, cmd)"
              >
                {{ cmd.trim() }}
              </button>
            </div>
            <div class="cmd-input-row">
              <input
                v-model="consoleCommand"
                type="text"
                :placeholder="t('commercial.dedicated.consolePlaceholder')"
                :disabled="sendingCommand"
                @keyup.enter="sendConsoleCommand(service.serviceId)"
              />
              <button
                type="button"
                :disabled="sendingCommand || !consoleCommand.trim()"
                @click="sendConsoleCommand(service.serviceId)"
              >
                {{ t('commercial.dedicated.consoleSend') }}
              </button>
            </div>
          </div>
        </div>

        <!-- Inline server settings drawer -->
        <div v-if="openSettingsServiceId === service.serviceId" class="inline-settings">
          <div class="settings-grid">
            <label>
              <span>{{ t('commercial.dedicated.namePlaceholder') }}</span>
              <input v-model="settingsDraft.name" type="text" maxlength="48" />
            </label>
            <label>
              <span>MOTD</span>
              <input v-model="settingsDraft.motd" type="text" maxlength="80" />
            </label>
            <label>
              <span>{{ t('commercial.dedicated.maxPlayers') }}</span>
              <input v-model.number="settingsDraft.maxPlayers" type="number" min="1" :max="tierLimits(service.offer).maxPlayers" />
            </label>
            <label>
              <span>{{ t('commercial.dedicated.viewDistance') }}</span>
              <input v-model.number="settingsDraft.viewDistance" type="number" min="4" :max="tierLimits(service.offer).viewDistance" />
            </label>
            <label>
              <span>{{ t('commercial.dedicated.gamemode') }}</span>
              <select v-model="settingsDraft.gamemode">
                <option value="survival">survival</option>
                <option value="creative">creative</option>
                <option value="adventure">adventure</option>
                <option value="spectator">spectator</option>
              </select>
            </label>
            <label>
              <span>{{ t('commercial.dedicated.difficulty') }}</span>
              <select v-model="settingsDraft.difficulty">
                <option value="peaceful">peaceful</option>
                <option value="easy">easy</option>
                <option value="normal">normal</option>
                <option value="hard">hard</option>
              </select>
            </label>
            <label>
              <span>{{ t('commercial.dedicated.idleAutoStop') }}</span>
              <select v-model.number="settingsDraft.idleAutoStopMinutes">
                <option :value="0">{{ t('commercial.dedicated.autoStopOff') }}</option>
                <option :value="15">15 min</option>
                <option :value="20">20 min</option>
                <option :value="30">30 min</option>
                <option :value="60">60 min</option>
              </select>
            </label>
          </div>
          <div class="settings-toggles">
            <label class="toggle-item"><input v-model="settingsDraft.onlineMode" type="checkbox" /> {{ t('commercial.dedicated.onlineMode') }}</label>
            <label class="toggle-item"><input v-model="settingsDraft.pvp" type="checkbox" /> PvP</label>
            <label class="toggle-item"><input v-model="settingsDraft.whitelistEnabled" type="checkbox" /> {{ t('commercial.dedicated.whitelist') }}</label>
          </div>
          <div class="settings-actions">
            <button type="button" :disabled="savingSettings" @click="saveSettings(service)">
              {{ savingSettings ? t('commercial.dedicated.working') : t('commercial.dedicated.subdomainSave') }}
            </button>
            <button type="button" class="secondary" :disabled="savingSettings" @click="openSettingsServiceId = undefined">
              {{ t('commercial.dedicated.subdomainCancel') }}
            </button>
          </div>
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
          <span v-if="service.canonical">
            {{ t('commercial.dedicated.lastSaved', {
              size: formatBytes(service.canonical.sizeBytes),
              time: formatDateTime(service.canonical.committedAt),
            }) }}
            · {{ service.offer.maxStorageGiB }} GiB
          </span>
          <span v-else>{{ t('commercial.dedicated.noSnapshotYet') }}</span>
          <span v-if="service.activeAllocation?.lastError" class="service-error">
            {{ service.activeAllocation.lastError }}
          </span>
        </div>
      </article>
      </section>
    </section>

    <!-- Create Server Modal Dialog -->
    <dialog ref="createDialogRef" class="create-dialog" @close="onCreateDialogClose">
      <form v-if="createTargetOffer" method="dialog" @submit.prevent="submitCreateDialog">
        <button type="button" class="dialog-close" :aria-label="t('commercial.plus.confirm.close')" @click="closeCreateDialog">×</button>
        <p class="eyebrow">{{ t('commercial.dedicated.createDialogEyebrow') }}</p>
        <h2>{{ t('commercial.dedicated.createDialogTitle', { plan: tierTitle(createTargetOffer) }) }}</h2>
        <div class="create-summary">
          <div class="create-summary-top">
            <span class="create-summary-region">{{ createTargetOffer.regionName || createTargetOffer.regionCode }}</span>
            <span class="create-summary-specs">
              {{ createTargetOffer.vcpu }} vCPU · {{ createTargetOffer.memoryGiB }} GiB · {{ createTargetOffer.maxStorageGiB }} GiB
            </span>
          </div>
          <div class="create-summary-price">
            <strong>{{ money({ currency: createTargetOffer.currency, amountMinor: createTargetOffer.monthlyBaseMinor }) }}</strong>
            <span>{{ t('commercial.dedicated.perMonth') }}</span>
            <span class="create-summary-hourly">
              + {{ money({ currency: createTargetOffer.currency, amountMinor: createTargetOffer.hourlyMinor }) }}{{ t('commercial.dedicated.perHourShort') }}
            </span>
          </div>
        </div>

        <p v-if="createDialogError" class="dedicated-notice error" role="alert">{{ createDialogError }}</p>

        <label class="create-field">
          <span>{{ t('commercial.dedicated.namePlaceholder') }}</span>
          <input
            v-model="createDraftName"
            type="text"
            maxlength="48"
            :placeholder="t('commercial.dedicated.namePlaceholder')"
            :disabled="busy"
          />
        </label>

        <label class="create-field">
          <span>{{ t('commercial.dedicated.subdomainLabel') }}</span>
          <div class="subdomain-input-group">
            <input
              v-model="createDraftSubdomain"
              type="text"
              maxlength="32"
              :placeholder="t('commercial.dedicated.subdomainPlaceholder')"
              :disabled="busy"
            />
            <span class="subdomain-suffix">.{{ effectiveDnsBaseDomain }}</span>
          </div>
        </label>

        <div class="create-dialog-actions">
          <button type="button" class="secondary" :disabled="busy" @click="closeCreateDialog">
            {{ t('commercial.dedicated.subdomainCancel') }}
          </button>
          <button type="submit" :disabled="busy || !accountSession.session">
            {{ busy ? t('commercial.dedicated.working') : t('commercial.dedicated.subscribe') }}
          </button>
        </div>
      </form>
    </dialog>
  </div>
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
  isDedicatedTransitionalStage,
  sanitizeSubdomainSuggestion,
  type DedicatedRentalConsoleSnapshot,
  type DedicatedRentalOffer,
  type DedicatedRentalServerSettings,
  type DedicatedRentalServiceRecord,
} from '../../lib/commercialization/dedicatedRental'

const props = defineProps<{
  apiBaseUrl: string
  enabled: boolean
}>()

const emit = defineEmits<{
  balanceChanged: []
  catalogLoaded: [payload: {
    offers: DedicatedRentalOffer[]
    recommendedRegionCode?: string
    dnsBaseDomain?: string
  }]
}>()

const { locale, t } = useI18n()
const panelRootRef = ref<HTMLElement | null>(null)
const createDialogRef = ref<HTMLDialogElement | null>(null)
const createTargetOffer = ref<DedicatedRentalOffer>()
const createDraftName = ref('')
const createDraftSubdomain = ref('')
const createDialogError = ref('')
const loading = ref(false)
const loaded = ref(false)
const busy = ref(false)
const busyServiceId = ref<string>()
const copiedServiceId = ref<string>()
const notice = ref('')
const noticeError = ref(false)
const offers = ref<DedicatedRentalOffer[]>([])
const dnsBaseDomain = ref<string>()
const recommendedRegionCode = ref<string>()
const services = ref<DedicatedRentalServiceRecord[]>([])
const editingSubdomainServiceId = ref<string>()
const editingSubdomainValue = ref('')
const savingSubdomainServiceId = ref<string>()
const openConsoleServiceId = ref<string>()
const consoleSnapshot = ref<DedicatedRentalConsoleSnapshot>()
const consoleCommand = ref('')
const sendingCommand = ref(false)
const openSettingsServiceId = ref<string>()
const savingSettings = ref(false)
const settingsDraft = reactive<{
  name: string
  motd: string
  maxPlayers: number
  viewDistance: number
  gamemode: NonNullable<DedicatedRentalServerSettings['gamemode']>
  difficulty: NonNullable<DedicatedRentalServerSettings['difficulty']>
  onlineMode: boolean
  pvp: boolean
  whitelistEnabled: boolean
  idleAutoStopMinutes: number
}>({
  name: '',
  motd: '',
  maxPlayers: 10,
  viewDistance: 10,
  gamemode: 'survival',
  difficulty: 'normal',
  onlineMode: true,
  pvp: true,
  whitelistEnabled: false,
  idleAutoStopMinutes: 20,
})
const bootstrappedAllocations = new Set<string>()
let pollTimer: number | undefined
let consoleTimer: number | undefined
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

const hasTransitionalService = computed(() =>
  services.value.some((s) => isDedicatedTransitionalStage(s.activeAllocation?.stage)),
)

watch(() => accountSession.session?.accountId, (accountId) => {
  if (props.enabled && accountId) void refresh()
  else {
    offers.value = []
    services.value = []
    loaded.value = false
    stopPolling()
    stopConsolePolling()
  }
})

watch(hasTransitionalService, (active) => {
  if (active) startPolling()
  else stopPolling()
})

watch(openConsoleServiceId, (id) => {
  if (id) {
    void refreshConsole(id)
    startConsolePolling(id)
  } else {
    stopConsolePolling()
    consoleSnapshot.value = undefined
  }
})

onMounted(() => {
  if (props.enabled && accountSession.session) void refresh()
})

onBeforeUnmount(() => {
  stopPolling()
  stopConsolePolling()
})

function openCreateDialog(offer: DedicatedRentalOffer) {
  createTargetOffer.value = offer
  createDraftName.value = ''
  createDraftSubdomain.value = suggestedSubdomain.value
  createDialogError.value = ''
  createDialogRef.value?.showModal()
}

function closeCreateDialog() {
  createDialogRef.value?.close()
}

function onCreateDialogClose() {
  createTargetOffer.value = undefined
  createDialogError.value = ''
}

defineExpose({ openCreateDialog })

function tierLimits(offer: Pick<DedicatedRentalOffer, 'tier' | 'offerId'>): { viewDistance: number; maxPlayers: number } {
  const tier = offer.tier
  if (tier === 'village' || offer.offerId.includes('village')) return { viewDistance: 16, maxPlayers: 40 }
  if (tier === 'lodge' || offer.offerId.includes('lodge')) return { viewDistance: 12, maxPlayers: 20 }
  return { viewDistance: 10, maxPlayers: 10 }
}

function tierTitle(offer: DedicatedRentalOffer) {
  if (offer.tier === 'camp') return 'Together Camp'
  if (offer.tier === 'lodge') return 'Together Lodge'
  if (offer.tier === 'village') return 'Together Village'
  return offer.displayName
}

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

function startConsolePolling(serviceId: string) {
  stopConsolePolling()
  consoleTimer = window.setInterval(() => {
    if (openConsoleServiceId.value === serviceId) {
      void refreshConsole(serviceId)
    }
  }, 4000)
}

function stopConsolePolling() {
  if (consoleTimer !== undefined) {
    window.clearInterval(consoleTimer)
    consoleTimer = undefined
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
    emit('catalogLoaded', {
      offers: catalog.offers,
      recommendedRegionCode: catalog.recommendedRegionCode,
      dnsBaseDomain: catalog.dnsBaseDomain,
    })
    services.value = nextServices
    // Auto-open console when a server is actively running or starting
    if (!openConsoleServiceId.value) {
      const running = nextServices.find((s) => s.activeAllocation)
      if (running) openConsoleServiceId.value = running.serviceId
    }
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
    if (err.code === 'dedicated_start_rate_limited') {
      return t('commercial.dedicated.startRateLimited')
    }
    if (err.code === 'world_download_rate_limited') {
      return t('commercial.dedicated.downloadRateLimited')
    }
    return err.message
  }
  return err instanceof Error ? err.message : t(fallbackKey)
}

async function submitCreateDialog() {
  const offer = createTargetOffer.value
  if (!api.value || !offer) return
  busy.value = true
  createDialogError.value = ''
  noticeError.value = false
  notice.value = ''
  try {
    await api.value.createService({
      offerId: offer.offerId,
      offerVersion: offer.version,
      name: createDraftName.value,
      subdomain: createDraftSubdomain.value,
    })
    closeCreateDialog()
    await refresh()
    emit('balanceChanged')
    panelRootRef.value?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  } catch (err) {
    createDialogError.value = formatDedicatedError(err, 'commercial.dedicated.createError')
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

function toggleConsole(service: DedicatedRentalServiceRecord) {
  openConsoleServiceId.value = openConsoleServiceId.value === service.serviceId ? undefined : service.serviceId
}

async function refreshConsole(serviceId: string) {
  if (!api.value) return
  try {
    consoleSnapshot.value = await api.value.getConsole(serviceId)
  } catch {
    // Keep last known console tail
  }
}

async function applyQuickCommand(serviceId: string, cmd: string) {
  if (cmd.endsWith(' ')) {
    consoleCommand.value = cmd
    return
  }
  consoleCommand.value = cmd
  await sendConsoleCommand(serviceId)
}

async function sendConsoleCommand(serviceId: string) {
  if (!api.value || !consoleCommand.value.trim()) return
  const cmd = consoleCommand.value.trim()
  sendingCommand.value = true
  noticeError.value = false
  try {
    await api.value.sendConsoleCommand(serviceId, cmd)
    consoleCommand.value = ''
    notice.value = t('commercial.dedicated.consoleSent', { command: cmd })
    window.setTimeout(() => void refreshConsole(serviceId), 1200)
  } catch (err) {
    noticeError.value = true
    notice.value = err instanceof Error ? err.message : t('commercial.dedicated.consoleError')
  } finally {
    sendingCommand.value = false
  }
}

function toggleSettings(service: DedicatedRentalServiceRecord) {
  if (openSettingsServiceId.value === service.serviceId) {
    openSettingsServiceId.value = undefined
    return
  }
  const s = service.serverSettings ?? {}
  settingsDraft.name = service.name
  settingsDraft.motd = s.motd ?? ''
  settingsDraft.maxPlayers = s.maxPlayers ?? 10
  settingsDraft.viewDistance = s.viewDistance ?? 10
  settingsDraft.gamemode = s.gamemode ?? 'survival'
  settingsDraft.difficulty = s.difficulty ?? 'normal'
  settingsDraft.onlineMode = s.onlineMode ?? true
  settingsDraft.pvp = s.pvp ?? true
  settingsDraft.whitelistEnabled = s.whitelistEnabled ?? false
  settingsDraft.idleAutoStopMinutes = service.idleAutoStopMinutes ?? 20
  openSettingsServiceId.value = service.serviceId
}

async function saveSettings(service: DedicatedRentalServiceRecord) {
  if (!api.value) return
  savingSettings.value = true
  noticeError.value = false
  const limits = tierLimits(service.offer)
  const clampedMaxPlayers = Math.max(1, Math.min(limits.maxPlayers, Math.round(settingsDraft.maxPlayers || limits.maxPlayers)))
  const clampedViewDistance = Math.max(4, Math.min(limits.viewDistance, Math.round(settingsDraft.viewDistance || limits.viewDistance)))
  settingsDraft.maxPlayers = clampedMaxPlayers
  settingsDraft.viewDistance = clampedViewDistance
  try {
    const updated = await api.value.updateSettings(service.serviceId, {
      name: settingsDraft.name.trim() || service.name,
      idleAutoStopMinutes: settingsDraft.idleAutoStopMinutes,
      serverSettings: {
        motd: settingsDraft.motd,
        maxPlayers: clampedMaxPlayers,
        viewDistance: clampedViewDistance,
        gamemode: settingsDraft.gamemode,
        difficulty: settingsDraft.difficulty,
        onlineMode: settingsDraft.onlineMode,
        pvp: settingsDraft.pvp,
        whitelistEnabled: settingsDraft.whitelistEnabled,
      },
    })
    services.value = services.value.map((s) =>
      s.serviceId === service.serviceId ? { ...s, ...updated, activeAllocation: s.activeAllocation } : s,
    )
    openSettingsServiceId.value = undefined
    notice.value = t('commercial.dedicated.settingsSaved')
  } catch (err) {
    noticeError.value = true
    notice.value = err instanceof Error ? err.message : t('commercial.dedicated.settingsError')
  } finally {
    savingSettings.value = false
  }
}

async function downloadWorld(service: DedicatedRentalServiceRecord) {
  if (!api.value) return
  busyServiceId.value = service.serviceId
  noticeError.value = false
  try {
    const res = await api.value.getWorldDownload(service.serviceId)
    window.open(res.url, '_blank', 'noopener')
  } catch (err) {
    noticeError.value = true
    notice.value = formatDedicatedError(err, 'commercial.dedicated.downloadError')
  } finally {
    busyServiceId.value = undefined
  }
}

async function cancelService(service: DedicatedRentalServiceRecord) {
  if (!api.value) return
  if (!window.confirm(t('commercial.dedicated.cancelConfirm', { name: service.name }))) return
  busyServiceId.value = service.serviceId
  noticeError.value = false
  try {
    await api.value.cancelService(service.serviceId)
    await refresh()
    emit('balanceChanged')
    notice.value = t('commercial.dedicated.cancelled')
  } catch (err) {
    noticeError.value = true
    notice.value = err instanceof Error ? err.message : t('commercial.dedicated.cancelError')
  } finally {
    busyServiceId.value = undefined
  }
}

async function startService(service: DedicatedRentalServiceRecord) {
  if (!api.value) return
  busyServiceId.value = service.serviceId
  noticeError.value = false
  notice.value = ''
  try {
    await api.value.startService(service.serviceId)
    openConsoleServiceId.value = service.serviceId
    await refresh()
    emit('balanceChanged')
  } catch (err) {
    noticeError.value = true
    notice.value = formatDedicatedError(err, 'commercial.dedicated.startError')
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

async function copyAddress(service: DedicatedRentalServiceRecord) {
  const addr = servicePrimaryAddress(service)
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

function progressSteps(service: DedicatedRentalServiceRecord): Array<{ key: string; label: string; state: 'done' | 'active' | 'pending' }> {
  const stage = service.activeAllocation?.stage
  if (!isDedicatedTransitionalStage(stage)) return []
  if (stage === 'stopping' || stage === 'saved' || stage === 'releasing') {
    const order = ['stopping', 'saved', 'releasing', 'done']
    const idx = order.indexOf(stage)
    const st = (i: number) => (i < idx ? 'done' : i === idx ? 'active' : 'pending') as const
    return [
      { key: 'save', label: t('commercial.dedicated.stepSave'), state: st(0) },
      { key: 'verify', label: t('commercial.dedicated.stepVerify'), state: st(1) },
      { key: 'release', label: t('commercial.dedicated.stepRelease'), state: st(2) },
      { key: 'settle', label: t('commercial.dedicated.stepSettle'), state: st(3) },
    ]
  }
  let idx = 0
  if (stage === 'bootstrapping') idx = 1
  else if (stage === 'enrolled') {
    const tail = service.activeAllocation?.consoleTail ?? []
    idx = tail.length > 0 ? 2 : 1
  }
  const st = (i: number) => (i < idx ? 'done' : i === idx ? 'active' : 'pending') as const
  return [
    { key: 'provision', label: t('commercial.dedicated.stepProvision'), state: st(0) },
    { key: 'sync', label: t('commercial.dedicated.stepSync'), state: st(1) },
    { key: 'boot', label: t('commercial.dedicated.stepBoot'), state: st(2) },
    { key: 'dns', label: t('commercial.dedicated.stepReady'), state: st(3) },
  ]
}

function canStart(service: DedicatedRentalServiceRecord) {
  return service.status === 'active' && !service.activeAllocation
}

function canStop(service: DedicatedRentalServiceRecord) {
  const stage = service.activeAllocation?.stage
  return stage === 'ready' || stage === 'enrolled'
}

function servicePrimaryAddress(service: DedicatedRentalServiceRecord) {
  if (service.hostname) return formatDedicatedAddress(service.activeAllocation, service.hostname)
  if (service.subdomain) return `${service.subdomain}.${effectiveDnsBaseDomain.value}`
  if (service.activeAllocation?.stage === 'ready') {
    return formatDedicatedAddress(service.activeAllocation)
  }
  return ''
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
.dedicated-panel-host { display: contents; }
.dedicated-panel { background: var(--xmcl-panel); border: 1px solid var(--xmcl-line); border-radius: 16px; display: grid; gap: 20px; padding: 24px; }
.create-dialog { background: var(--xmcl-panel); border: 1px solid var(--xmcl-line); border-radius: 18px; color: var(--xmcl-ink); max-width: 480px; padding: 0; width: calc(100% - 32px); }
.create-dialog::backdrop { background: color-mix(in srgb, var(--xmcl-ink) 64%, transparent); backdrop-filter: blur(3px); }
.create-dialog form { display: grid; gap: 14px; padding: 28px; position: relative; }
.create-dialog h2 { font-size: 24px; letter-spacing: -.035em; line-height: 1.1; margin: 0; }
.dialog-close { background: transparent; border: 0; color: var(--xmcl-muted); cursor: pointer; font-size: 24px; padding: 4px; position: absolute; right: 14px; top: 10px; }
.create-summary { background: color-mix(in srgb, var(--xmcl-ink) 4%, transparent); border: 1px solid var(--xmcl-line); border-radius: 12px; display: grid; gap: 6px; padding: 12px 14px; }
.create-summary-top { align-items: center; display: flex; gap: 8px; justify-content: space-between; font-size: 11px; }
.create-summary-region { color: var(--xmcl-orange); font-weight: 850; letter-spacing: .08em; text-transform: uppercase; }
.create-summary-specs { color: var(--xmcl-muted); font-weight: 700; }
.create-summary-price { align-items: baseline; display: flex; flex-wrap: wrap; gap: 6px; }
.create-summary-price strong { font-size: 24px; letter-spacing: -.04em; }
.create-summary-price span { color: var(--xmcl-muted); font-size: 12px; }
.create-summary-hourly { color: var(--xmcl-orange) !important; font-weight: 750; }
.create-field { display: grid; gap: 6px; }
.create-field > span { color: var(--xmcl-muted); font-size: 11px; font-weight: 750; }
.create-field > input { background: var(--xmcl-panel); border: 1px solid var(--xmcl-line); border-radius: 8px; color: var(--xmcl-ink); font: inherit; font-size: 13px; padding: 10px 12px; width: 100%; }
.create-dialog-actions { display: flex; gap: 10px; justify-content: flex-end; margin-top: 4px; }
.dedicated-header { align-items: end; display: flex; gap: 24px; justify-content: space-between; }
.dedicated-header h2 { font-size: 26px; letter-spacing: -.035em; margin: 4px 0 6px; }
.dedicated-subtitle { color: var(--xmcl-muted); font-size: 13px; line-height: 1.5; max-width: 640px; margin: 0; }
.eyebrow { color: var(--xmcl-orange); font-size: 10px; font-weight: 850; letter-spacing: .13em; margin: 0; text-transform: uppercase; }
.dedicated-notice { background: color-mix(in srgb, var(--xmcl-ink) 5%, transparent); border: 1px solid var(--xmcl-line); border-radius: 10px; font-size: 13px; margin: 0; padding: 12px 14px; }
.dedicated-notice.error { border-color: #bd3f2b; color: #bd3f2b; }
.region-bar { display: flex; flex-wrap: wrap; gap: 8px; }
.region-pill { align-items: center; background: transparent; border: 1px solid var(--xmcl-line); border-radius: 999px; color: var(--xmcl-ink); cursor: pointer; display: inline-flex; font-size: 12px; font-weight: 700; gap: 6px; padding: 7px 14px; }
.region-pill.active { background: var(--xmcl-lime); border-color: var(--xmcl-ink); color: #17211f; }
.region-pill-meta { font-size: 10px; font-weight: 600; opacity: .7; }
.region-pill-badge { background: color-mix(in srgb, var(--xmcl-ink) 14%, transparent); border-radius: 999px; font-size: 9px; font-weight: 850; padding: 2px 6px; text-transform: uppercase; }
.dedicated-offers { display: grid; gap: 16px; grid-template-columns: repeat(3, minmax(0, 1fr)); }
.dedicated-offer-card { background: color-mix(in srgb, var(--xmcl-ink) 3%, transparent); border: 1px solid var(--xmcl-line); border-radius: 14px; display: flex; flex-direction: column; gap: 12px; padding: 20px; transition: border-color .2s, box-shadow .2s; }
.dedicated-offer-card.highlighted { border-color: var(--xmcl-orange); box-shadow: 0 0 0 2px color-mix(in srgb, var(--xmcl-orange) 28%, transparent); }
.offer-top { align-items: center; display: flex; justify-content: space-between; gap: 8px; }
.offer-region { color: var(--xmcl-orange); font-size: 10px; font-weight: 850; letter-spacing: .1em; text-transform: uppercase; }
.offer-badge { background: var(--xmcl-lime); border-radius: 999px; color: #17211f; font-size: 10px; font-weight: 850; padding: 3px 8px; }
.dedicated-offer-card h3 { font-size: 20px; letter-spacing: -.03em; margin: 0; }
.offer-desc { color: var(--xmcl-muted); font-size: 12px; line-height: 1.45; margin: 0; }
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
.service-title-row { align-items: center; display: flex; flex-wrap: wrap; gap: 8px; }
.service-title-row h3 { font-size: 19px; margin: 0; }
.region-tag { background: color-mix(in srgb, var(--xmcl-ink) 8%, transparent); border-radius: 999px; color: var(--xmcl-muted); font-size: 11px; font-weight: 700; padding: 3px 9px; }
.service-meta { color: var(--xmcl-muted); font-size: 12px; margin: 4px 0 0; }
.stage-pill { border-radius: 999px; font-size: 11px; font-weight: 800; padding: 3px 10px; }
.stage-pill.idle { background: color-mix(in srgb, var(--xmcl-ink) 10%, transparent); color: var(--xmcl-muted); }
.stage-pill.ready { background: color-mix(in srgb, #2e9b57 18%, transparent); color: #1d7a40; }
.stage-pill.working { background: color-mix(in srgb, var(--xmcl-orange) 16%, transparent); color: var(--xmcl-orange); }
.stage-pill.failed { background: color-mix(in srgb, #bd3f2b 16%, transparent); color: #bd3f2b; }
.service-actions { display: flex; flex-wrap: wrap; gap: 6px; justify-content: flex-end; }
.stage-hint { color: var(--xmcl-muted); font-size: 12px; margin: 0; }
.progress-stepper { display: grid; gap: 8px; grid-template-columns: repeat(4, minmax(0, 1fr)); list-style: none; margin: 0; padding: 0; }
.step-item { align-items: center; background: var(--xmcl-panel); border: 1px solid var(--xmcl-line); border-radius: 10px; display: flex; font-size: 11px; font-weight: 700; gap: 8px; opacity: .55; padding: 8px 10px; }
.step-item.active { border-color: var(--xmcl-orange); color: var(--xmcl-orange); opacity: 1; }
.step-item.done { border-color: #2e9b57; color: #1d7a40; opacity: 1; }
.step-num { align-items: center; border: 1px solid currentColor; border-radius: 999px; display: inline-flex; flex-shrink: 0; font-size: 10px; height: 18px; justify-content: center; width: 18px; }
.address-box { align-items: center; background: var(--xmcl-panel); border: 1px solid var(--xmcl-line); border-radius: 10px; display: flex; gap: 12px; justify-content: space-between; padding: 12px 14px; }
.address-box small { color: var(--xmcl-muted); display: block; font-size: 10px; margin-bottom: 2px; }
.address-box code { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 15px; font-weight: 700; }
.address-actions { align-items: center; display: flex; gap: 10px; }
.players-badge { background: color-mix(in srgb, #2e9b57 14%, transparent); border-radius: 999px; color: #1d7a40; font-size: 11px; font-weight: 750; padding: 4px 10px; white-space: nowrap; }
.inline-console { background: #0d1218; border: 1px solid var(--xmcl-line); border-radius: 12px; color: #d8e2ec; display: grid; gap: 10px; padding: 14px; }
.console-header { align-items: center; display: flex; justify-content: space-between; gap: 10px; font-size: 12px; }
.console-header-actions { align-items: center; display: flex; gap: 8px; }
.console-players { color: #8ad8a5; font-size: 11px; font-weight: 700; }
.console-log { background: rgba(0, 0, 0, .35); border-radius: 8px; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 11px; line-height: 1.5; margin: 0; max-height: 220px; overflow: auto; padding: 10px 12px; white-space: pre-wrap; word-break: break-word; }
.console-cmd-bar { display: grid; gap: 8px; }
.quick-cmds { display: flex; flex-wrap: wrap; gap: 6px; }
.cmd-input-row { display: flex; gap: 8px; }
.cmd-input-row input { background: rgba(255, 255, 255, .06); border: 1px solid rgba(255, 255, 255, .16); border-radius: 8px; color: #fff; flex: 1; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 12px; padding: 8px 10px; }
.inline-console button.secondary { border-color: rgba(255, 255, 255, .22); color: #d8e2ec; }
.inline-settings { background: var(--xmcl-panel); border: 1px solid var(--xmcl-line); border-radius: 12px; display: grid; gap: 12px; padding: 14px; }
.settings-grid { display: grid; gap: 10px; grid-template-columns: repeat(3, minmax(0, 1fr)); }
.settings-grid label { display: grid; font-size: 11px; font-weight: 700; gap: 4px; color: var(--xmcl-muted); }
.settings-grid input, .settings-grid select { background: color-mix(in srgb, var(--xmcl-ink) 3%, transparent); border: 1px solid var(--xmcl-line); border-radius: 8px; color: var(--xmcl-ink); font: inherit; font-size: 12px; padding: 7px 9px; }
.settings-toggles { display: flex; flex-wrap: wrap; gap: 16px; font-size: 12px; font-weight: 600; }
.toggle-item { align-items: center; display: inline-flex; gap: 6px; }
.settings-actions { display: flex; gap: 8px; }
.service-footer { color: var(--xmcl-muted); display: flex; flex-wrap: wrap; font-size: 11px; gap: 12px; justify-content: space-between; }
.service-error { color: #bd3f2b; font-weight: 700; }
.dedicated-empty { color: var(--xmcl-muted); font-size: 13px; margin: 0; }
button { background: var(--xmcl-lime); border: 1px solid var(--xmcl-ink); border-radius: 8px; color: #17211f; cursor: pointer; font: inherit; font-size: 12px; font-weight: 800; padding: 9px 14px; white-space: nowrap; }
button.secondary { background: transparent; border-color: var(--xmcl-line); color: var(--xmcl-ink); }
button.danger { background: transparent; border-color: color-mix(in srgb, #bd3f2b 55%, transparent); color: #bd3f2b; }
button.small { font-size: 11px; padding: 5px 10px; }
button:disabled { cursor: not-allowed; opacity: .55; }
@media (max-width: 960px) {
  .dedicated-offers { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .progress-stepper, .settings-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (max-width: 640px) {
  .dedicated-offers, .progress-stepper, .settings-grid { grid-template-columns: 1fr; }
  .dedicated-header, .service-header, .address-box, .subdomain-row, .offer-create { align-items: stretch; flex-direction: column; }
}
</style>
