<template>
  <main class="fund-page">
    <section v-if="loading" class="fund-card fund-status">
      <p>{{ t('commercial.common.loading') }}</p>
    </section>

    <section v-else-if="!shareCode || loadError" class="fund-card fund-status">
      <p class="eyebrow">XMCL TOGETHER</p>
      <h1>{{ t('commercial.fund.invalidTitle') }}</h1>
      <p class="muted">{{ loadError || t('commercial.fund.invalidDesc') }}</p>
      <a class="back-link" href="./">{{ t('commercial.fund.exploreTogether') }} →</a>
    </section>

    <section v-else-if="summary" class="fund-card">
      <header class="fund-header">
        <div>
          <p class="eyebrow">{{ t('commercial.fund.eyebrow') }}</p>
          <h1>{{ summary.serviceName }}</h1>
          <p v-if="summary.hostname" class="hostname"><code>{{ summary.hostname }}</code></p>
        </div>
        <div class="badges">
          <span class="badge">{{ summary.tierLabel }}</span>
          <span class="badge muted-badge">{{ summary.regionLabel }}</span>
          <span class="badge muted-badge">
            {{ money(summary.hourlyMinor) }}{{ t('commercial.dedicated.perHourShort') }}
          </span>
        </div>
      </header>

      <div class="pool-stats">
        <article>
          <small>{{ t('commercial.fund.currentPool') }}</small>
          <strong>{{ money(summary.poolAvailableMinor) }}</strong>
          <span>≈ {{ summary.estimatedHoursFromPool.toFixed(1) }} {{ t('commercial.dedicated.hoursShort') }}</span>
        </article>
        <article>
          <small>{{ t('commercial.fund.totalContributed') }}</small>
          <strong>{{ money(summary.totalContributedMinor) }}</strong>
          <span>{{ t('commercial.fund.contributions', { count: summary.contributionCount }) }}</span>
        </article>
      </div>

      <p class="trust-note">{{ t('commercial.fund.trustNote') }}</p>

      <div v-if="completedCelebration" class="celebration-box" role="status">
        <strong>{{ t('commercial.fund.thanksTitle') }}</strong>
        <p>{{ t('commercial.fund.thanksDesc', { hours: summary.estimatedHoursFromPool.toFixed(1) }) }}</p>
        <button type="button" class="secondary" @click="completedCelebration = false">
          {{ t('commercial.fund.chipInAgain') }}
        </button>
      </div>

      <form v-else class="fund-form" @submit.prevent="startChipIn">
        <div class="presets">
          <button
            v-for="preset in effectivePresets"
            :key="preset"
            type="button"
            :class="['preset-btn', { selected: amountMinor === preset }]"
            :disabled="busy"
            @click="amountText = (preset / 100).toFixed(2)"
          >
            <strong>{{ money(preset) }}</strong>
            <span>≈ {{ estimateRuntimeHours(preset, summary.hourlyMinor) }} {{ t('commercial.dedicated.hoursShort') }}</span>
          </button>
        </div>

        <div class="custom-row">
          <label class="field">
            <span>{{ t('commercial.checkout.amount') }} ({{ summary.currency }})</span>
            <input
              v-model="amountText"
              type="number"
              :min="(summary.minAmountMinor / 100).toFixed(2)"
              step="0.01"
              inputmode="decimal"
              :disabled="busy"
            />
            <small class="hours-preview">
              {{ t('commercial.fund.estimatedPlayTime', {
                amount: money(Math.max(0, amountMinor)),
                hours: estimateRuntimeHours(amountMinor, summary.hourlyMinor),
                tier: summary.tierLabel,
              }) }}
            </small>
          </label>

          <label class="field">
            <span>{{ t('commercial.fund.nicknameLabel') }}</span>
            <input
              v-model="contributorLabel"
              type="text"
              maxlength="32"
              :placeholder="t('commercial.fund.nicknamePlaceholder')"
              :disabled="busy"
            />
          </label>
        </div>

        <p v-if="message" :class="['notice', { error }]" role="status">{{ message }}</p>

        <div
          v-if="activeOrder?.approvalUrl && isWaffoCheckoutUrl(activeOrder.approvalUrl) && !isOrderSettled(activeOrder)"
          class="order-link-box"
        >
          <span>{{ t('commercial.plus.checkout.waitingPayment') }}</span>
          <a :href="activeOrder.approvalUrl" target="_blank" rel="noopener noreferrer">
            {{ t('commercial.checkout.openCheckout') }} ↗
          </a>
        </div>

        <label class="consent-checkbox">
          <input v-model="acceptedLegal" type="checkbox" :disabled="busy" />
          <span>
            {{ t('commercial.checkout.legalNote') }}
            <a :href="legalUrls.termsUrl" target="_blank" rel="noopener">{{ t('commercial.checkout.terms') }}</a>
            {{ t('commercial.checkout.and') }}
            <a :href="legalUrls.privacyUrl" target="_blank" rel="noopener">{{ t('commercial.checkout.privacy') }}</a>.
            {{ withdrawalConsentNote }}
          </span>
        </label>

        <button
          type="submit"
          class="primary-cta"
          :disabled="busy || !acceptedLegal || amountMinor < summary.minAmountMinor"
        >
          {{ busy
            ? t('commercial.checkout.preparing')
            : t('commercial.fund.chipInCta', { amount: money(Math.max(summary.minAmountMinor, amountMinor)) })
          }}
        </button>

        <p class="provider-note">{{ t('commercial.checkout.providerNote') }}</p>
      </form>
    </section>
  </main>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { formatIsoMoney, type WaffoOrder } from '../../lib/commercialization/billing'
import {
  DedicatedFundingApiClient,
  DedicatedRentalApiError,
  type PublicDedicatedFundingSummary,
} from '../../lib/commercialization/dedicatedRental'
import {
  createCheckoutIntentKey,
  estimateRuntimeHours,
  getCurrentCheckoutSuccessUrl,
  getLegalUrls,
  getWithdrawalConsentNote,
  isOrderSettled,
  isWaffoCheckoutUrl,
  mapLocaleToWaffoLanguage,
} from '../../lib/commercialization/waffo'

const { locale, t } = useI18n()
const baseUrl = (import.meta.env.VITE_BILLING_API_BASE || '').replace(/\/$/, '')
const api = baseUrl ? new DedicatedFundingApiClient({ baseUrl }) : undefined

const loading = ref(true)
const loadError = ref('')
const shareCode = ref('')
const summary = ref<PublicDedicatedFundingSummary>()
const amountText = ref('10.00')
const contributorLabel = ref('')
const acceptedLegal = ref(false)
const busy = ref(false)
const error = ref(false)
const message = ref('')
const activeOrder = ref<WaffoOrder>()
const completedCelebration = ref(false)
let pollTimer: ReturnType<typeof setInterval> | undefined

const amountMinor = computed(() => {
  const parsed = Number(amountText.value)
  const minor = Math.round(parsed * 100)
  return Number.isFinite(parsed) && Math.abs(parsed * 100 - minor) < 0.000001 ? minor : 0
})

const effectivePresets = computed(() =>
  summary.value?.presetAmountsMinor?.length ? summary.value.presetAmountsMinor : [500, 1000, 2000],
)
const legalUrls = computed(() => getLegalUrls(locale.value))
const withdrawalConsentNote = computed(() => getWithdrawalConsentNote(locale.value))

function resolveShareCode(): string {
  if (typeof window === 'undefined') return ''
  const fromQuery = new URLSearchParams(window.location.search).get('code')?.trim()
  if (fromQuery) return fromQuery
  const fromHash = window.location.hash.replace(/^#/, '').trim()
  return fromHash
}

onMounted(async () => {
  window.addEventListener('visibilitychange', onReturnToPage)
  window.addEventListener('focus', onReturnToPage)
  shareCode.value = resolveShareCode()
  if (!shareCode.value || !api) {
    loading.value = false
    if (!api) loadError.value = t('commercial.plus.disabled')
    return
  }
  try {
    summary.value = await api.getSummary(shareCode.value)
    const defaultPreset = summary.value.presetAmountsMinor?.[1] ?? summary.value.presetAmountsMinor?.[0] ?? Math.max(500, summary.value.minAmountMinor)
    amountText.value = (defaultPreset / 100).toFixed(2)
  } catch (err) {
    loadError.value = err instanceof DedicatedRentalApiError ? err.message : t('commercial.fund.invalidDesc')
  } finally {
    loading.value = false
  }
})

onBeforeUnmount(() => {
  window.removeEventListener('visibilitychange', onReturnToPage)
  window.removeEventListener('focus', onReturnToPage)
  stopPolling()
})

async function startChipIn() {
  if (!api || !summary.value || !shareCode.value || !acceptedLegal.value) return
  if (amountMinor.value < summary.value.minAmountMinor) {
    error.value = true
    message.value = t('commercial.checkout.minAmount', { amount: money(summary.value.minAmountMinor) })
    return
  }
  busy.value = true
  error.value = false
  message.value = ''
  try {
    const order = await api.createOrder(shareCode.value, {
      amountMinor: amountMinor.value,
      contributorLabel: contributorLabel.value || undefined,
      language: mapLocaleToWaffoLanguage(locale.value),
      successUrl: getCurrentCheckoutSuccessUrl(),
      idempotencyKey: createCheckoutIntentKey('friend-fund'),
    })
    activeOrder.value = order
    if (!order.approvalUrl || !isWaffoCheckoutUrl(order.approvalUrl)) {
      throw new Error(t('commercial.checkout.unsafeUrl'))
    }
    const opened = window.open(order.approvalUrl, '_blank', 'noopener,noreferrer')
    message.value = opened ? t('commercial.checkout.opened') : t('commercial.checkout.blocked')
    startPolling()
  } catch (err) {
    error.value = true
    message.value = err instanceof DedicatedRentalApiError ? err.message : String(err)
  } finally {
    busy.value = false
  }
}

function startPolling() {
  stopPolling()
  pollTimer = setInterval(() => {
    void pollOrder()
  }, 2500)
}

function stopPolling() {
  if (pollTimer) clearInterval(pollTimer)
  pollTimer = undefined
}

function onReturnToPage() {
  if (document.visibilityState === 'visible' && activeOrder.value && !isOrderSettled(activeOrder.value)) {
    void pollOrder()
  }
}

async function pollOrder() {
  if (!api || !shareCode.value || !activeOrder.value) return
  try {
    const res = await api.getOrderStatus(shareCode.value, activeOrder.value.orderId)
    activeOrder.value = res.order
    if (summary.value) {
      summary.value = {
        ...summary.value,
        poolAvailableMinor: res.poolAvailableMinor,
        estimatedHoursFromPool: res.estimatedHoursFromPool,
        totalContributedMinor: res.totalContributedMinor,
        contributionCount: res.contributionCount,
      }
    }
    if (res.order.status === 'completed' || res.order.fulfillment?.status === 'fulfilled') {
      stopPolling()
      completedCelebration.value = true
      message.value = ''
      error.value = false
    } else if (res.order.status === 'cancelled' || res.order.status === 'failed' || res.order.fulfillment?.status === 'failed') {
      stopPolling()
      error.value = true
      message.value = t('commercial.plus.checkout.paymentNotCompleted')
    }
  } catch {
    // Keep polling on transient network error
  }
}

function money(minor: number) {
  return formatIsoMoney({ currency: summary.value?.currency ?? 'USD', amountMinor: minor }, locale.value)
}
</script>

<style scoped>
.fund-page { color: var(--xmcl-ink); margin: 0 auto; max-width: 720px; padding: clamp(36px, 6vw, 72px) 16px 96px; }
.fund-card {
  background: var(--xmcl-panel);
  border: 1px solid var(--xmcl-line);
  border-radius: 18px;
  display: grid;
  gap: 20px;
  padding: clamp(22px, 4vw, 34px);
}
.fund-status { text-align: center; }
.eyebrow { color: var(--xmcl-orange); font-size: 10px; font-weight: 850; letter-spacing: .13em; margin: 0; text-transform: uppercase; }
h1 { font-size: clamp(26px, 4vw, 36px); letter-spacing: -.03em; margin: 4px 0 0; }
.hostname { margin: 6px 0 0; }
.hostname code { background: var(--xmcl-paper); border: 1px solid var(--xmcl-line); border-radius: 6px; font-size: 13px; padding: 3px 8px; }
.fund-header { align-items: start; display: flex; flex-wrap: wrap; gap: 14px; justify-content: space-between; }
.badges { display: flex; flex-wrap: wrap; gap: 6px; }
.badge { background: var(--xmcl-lime); border: 1px solid var(--xmcl-ink); border-radius: 999px; color: #17211f; font-size: 11px; font-weight: 800; padding: 4px 10px; }
.muted-badge { background: var(--xmcl-paper); border-color: var(--xmcl-line); color: var(--xmcl-ink); }
.pool-stats { display: grid; gap: 12px; grid-template-columns: repeat(2, minmax(0, 1fr)); }
.pool-stats article {
  background: var(--xmcl-paper);
  border: 1px solid var(--xmcl-line);
  border-radius: 12px;
  display: grid;
  gap: 3px;
  padding: 14px;
}
.pool-stats small, .pool-stats span, .muted { color: var(--xmcl-muted); font-size: 12px; }
.pool-stats strong { font-size: 22px; }
.trust-note {
  background: color-mix(in srgb, var(--xmcl-lime) 14%, var(--xmcl-paper));
  border-left: 3px solid var(--xmcl-lime);
  border-radius: 8px;
  color: var(--xmcl-ink);
  font-size: 13px;
  margin: 0;
  padding: 10px 14px;
}
.celebration-box {
  background: color-mix(in srgb, var(--xmcl-lime) 24%, var(--xmcl-paper));
  border: 1px solid var(--xmcl-ink);
  border-radius: 12px;
  display: grid;
  gap: 8px;
  padding: 18px;
  text-align: center;
}
.fund-form { display: grid; gap: 16px; }
.presets { display: grid; gap: 10px; grid-template-columns: repeat(3, minmax(0, 1fr)); }
.preset-btn {
  background: var(--xmcl-paper);
  border: 1px solid var(--xmcl-line);
  border-radius: 12px;
  color: var(--xmcl-ink);
  cursor: pointer;
  display: grid;
  gap: 3px;
  padding: 12px;
  text-align: center;
}
.preset-btn.selected {
  background: color-mix(in srgb, var(--xmcl-lime) 24%, var(--xmcl-paper));
  border-color: var(--xmcl-ink);
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--xmcl-lime) 45%, transparent);
}
.preset-btn strong { font-size: 17px; }
.preset-btn span { color: var(--xmcl-orange); font-size: 11px; font-weight: 750; }
.custom-row { display: grid; gap: 12px; grid-template-columns: repeat(2, minmax(0, 1fr)); }
.field { display: grid; gap: 6px; font-size: 12px; font-weight: 700; }
.field input {
  background: var(--xmcl-paper);
  border: 1px solid var(--xmcl-line);
  border-radius: 10px;
  color: var(--xmcl-ink);
  font: inherit;
  font-size: 15px;
  padding: 10px 12px;
}
.hours-preview { color: var(--xmcl-orange); font-size: 12px; font-weight: 700; }
.notice { background: var(--xmcl-paper); border: 1px solid var(--xmcl-line); border-radius: 10px; font-size: 13px; margin: 0; padding: 10px 14px; }
.notice.error { border-color: #bd3f2b; color: #bd3f2b; }
.order-link-box {
  align-items: center;
  background: var(--xmcl-paper);
  border: 1px solid var(--xmcl-line);
  border-radius: 10px;
  display: flex;
  font-size: 12px;
  justify-content: space-between;
  padding: 10px 14px;
}
.order-link-box a { color: var(--xmcl-orange); font-weight: 800; text-decoration: none; }
.consent-checkbox { align-items: flex-start; color: var(--xmcl-muted); cursor: pointer; display: flex; font-size: 11px; gap: 8px; line-height: 1.45; }
.consent-checkbox input { flex: 0 0 auto; margin-top: 2px; }
.consent-checkbox a { color: var(--xmcl-ink); font-weight: 700; }
.primary-cta {
  background: var(--xmcl-lime);
  border: 1px solid var(--xmcl-ink);
  border-radius: 10px;
  color: #17211f;
  cursor: pointer;
  font: inherit;
  font-size: 14px;
  font-weight: 850;
  padding: 13px 18px;
}
.primary-cta:disabled { cursor: not-allowed; opacity: .55; }
.secondary { background: transparent; border: 1px solid var(--xmcl-line); border-radius: 8px; color: var(--xmcl-ink); cursor: pointer; font: inherit; font-size: 12px; font-weight: 700; padding: 8px 14px; }
.provider-note { color: var(--xmcl-muted); font-size: 12px; margin: 0; text-align: center; }
.back-link { color: var(--xmcl-orange); font-weight: 800; text-decoration: none; }
@media (max-width: 600px) {
  .pool-stats, .presets, .custom-row { grid-template-columns: 1fr; }
}
</style>
