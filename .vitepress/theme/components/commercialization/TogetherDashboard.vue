<template>
  <main class="together-dashboard">
    <header class="dashboard-header">
      <div class="header-copy">
        <p class="eyebrow">{{ t('commercial.dashboard.eyebrow') }}</p>
        <h1>{{ t('commercial.dashboard.title') }}</h1>
        <p class="header-subtitle">{{ t('commercial.dashboard.subtitle') }}</p>
      </div>
      <div class="header-actions">
        <a :href="billingUrl" class="action-btn secondary">{{ t('commercial.dashboard.billingLink') }}</a>
        <a :href="plansUrl" class="action-btn secondary">{{ t('commercial.dashboard.explorePlans') }}</a>
        <a :href="accountUrl" class="action-btn secondary">{{ t('commercial.dashboard.accountLink') }}</a>
        <button
          v-if="!initializing && accountSession.session"
          type="button"
          class="action-btn secondary"
          :disabled="loading || mutating"
          @click="refreshAll"
        >
          {{ loading ? t('commercial.common.refreshing') : t('commercial.common.refresh') }}
        </button>
      </div>
    </header>

    <p v-if="message" :class="['dashboard-notice', { error }]" role="status">{{ message }}</p>

    <section v-if="initializing" class="state-card">
      <p>{{ t('commercial.common.loading') }}</p>
    </section>

    <section v-else-if="!accountSession.session" class="state-card sign-in-card">
      <div>
        <h2>{{ t('commercial.dashboard.signInTitle') }}</h2>
        <p>{{ t('commercial.dashboard.signInDescription') }}</p>
      </div>
      <div class="sign-in-actions">
        <a :href="accountUrl" class="action-btn primary">{{ t('commercial.common.signIn') }}</a>
        <a :href="landingUrl" class="action-btn secondary">{{ t('commercial.dashboard.backToTogether') }}</a>
      </div>
    </section>

    <div v-else class="dashboard-body">
      <!-- 1. Overview Strip -->
      <section class="account-overview">
        <article>
          <small>{{ t('commercial.server.balance') }}</small>
          <strong>{{ balance ? money(balance.available) : '—' }}</strong>
          <a :href="billingUrl">{{ t('commercial.server.addFunds') }} →</a>
        </article>
        <article>
          <small>{{ t('commercial.plus.aiEscalationAllowance') }}</small>
          <strong>{{ number(aiEscalationsRemaining) }}</strong>
          <span>{{ t('commercial.plus.aiEscalationUnit') }}</span>
          <span>{{ t('commercial.plus.aiEscalationUsage', { consumed: number(aiEscalationsConsumed), included: number(aiEscalationsIncluded) }) }}</span>
        </article>
        <article v-if="aiIncluded > 0">
          <small>{{ t('commercial.plus.aiAllowance') }}</small>
          <strong>{{ number(aiRemaining) }}</strong>
          <span>{{ t('commercial.plus.aiUnits') }}</span>
          <span>{{ t('commercial.plus.aiUsage', { consumed: number(aiConsumed), included: number(aiIncluded) }) }}</span>
        </article>
        <article>
          <small>{{ t('commercial.plus.turnAllowance') }}</small>
          <strong>{{ bytes(turnRemaining) }}</strong>
          <span>{{ t('commercial.plus.turnEgress') }}</span>
          <span>{{ t('commercial.plus.turnUsage', { consumed: bytes(turnConsumed), included: bytes(turnIncluded) }) }}</span>
        </article>
        <p v-if="overviewStatusLine">{{ overviewStatusLine }}</p>
      </section>

      <!-- 2. Together Home Subscription Card -->
      <section class="home-card">
        <div class="home-card-header">
          <div>
            <p class="eyebrow">{{ t('commercial.dashboard.homeSectionEyebrow') }}</p>
            <h2>{{ t('commercial.dashboard.homeSectionTitle') }}</h2>
          </div>
          <span :class="['status-pill', homeStatusTone]">{{ homeStatusLabel }}</span>
        </div>

        <div class="home-card-grid">
          <div class="home-details">
            <p class="home-perks">{{ t('commercial.dashboard.homePerks', { escalations: homeAiEscalationsCount }) }}</p>
            <dl v-if="subscription && subscription.status !== 'cancelled'" class="home-meta">
              <div>
                <dt>{{ t('commercial.dashboard.billingSourceLabel') }}</dt>
                <dd>
                  <template v-if="subscription.billingSource === 'waffo_subscription'">
                    {{ t('commercial.plus.billingSourceWaffo') }}
                    <span v-if="subscription.paymentLast4"> · •••• {{ subscription.paymentLast4 }}</span>
                  </template>
                  <template v-else>
                    {{ t('commercial.dashboard.billingSourceWallet') }}
                  </template>
                </dd>
              </div>
              <div>
                <dt>{{ subscription.cancelAtPeriodEnd ? t('commercial.dashboard.endsOnLabel') : t('commercial.dashboard.renewsOnLabel') }}</dt>
                <dd>{{ date(subscription.currentPeriodEndsAt) }}</dd>
              </div>
            </dl>
            <p v-else class="home-empty-note">{{ t('commercial.dashboard.homeNotSubscribedDesc') }}</p>
          </div>

          <div class="home-actions">
            <template v-if="subscription?.status === 'payment_due'">
              <a :href="homeFundingUrl" class="action-btn primary">{{ t('commercial.dashboard.addFundsToRecover') }}</a>
            </template>
            <template v-else-if="subscription?.status === 'active' && subscription.cancelAtPeriodEnd">
              <button type="button" class="action-btn primary" :disabled="mutating || loading" @click="reactivate">
                {{ t('commercial.plus.reactivate') }}
              </button>
            </template>
            <template v-else-if="subscription?.status === 'active'">
              <a
                v-if="subscription.billingSource !== 'waffo_subscription'"
                :href="plansUrl"
                class="action-btn primary"
              >
                {{ t('commercial.dashboard.extendWithPass') }}
              </a>
              <button type="button" class="action-btn secondary" :disabled="mutating || loading" @click="cancel">
                {{ t('commercial.plus.cancel') }}
              </button>
            </template>
            <template v-else>
              <a :href="plansUrl" class="action-btn primary">
                {{ t('commercial.dashboard.subscribeHome', { price: homeMonthlyPriceFormatted }) }}
              </a>
            </template>
          </div>
        </div>
      </section>

      <!-- 3. Together Lodge — Dedicated Cloud Servers -->
      <section v-if="dedicatedRentalEnabled" class="lodge-section">
        <div class="lodge-section-bar">
          <div>
            <p class="eyebrow">{{ t('commercial.dashboard.lodgeSectionEyebrow') }}</p>
            <h2>{{ t('commercial.dashboard.lodgeSectionTitle') }}</h2>
          </div>
          <a :href="plansUrl" class="action-btn primary">{{ t('commercial.dashboard.launchServer') }}</a>
        </div>

        <DedicatedRentalPanel
          ref="dedicatedPanelRef"
          :api-base-url="billingBaseUrl"
          :enabled="dedicatedRentalEnabled"
          :balance="balance"
          :show-empty-state="true"
          @balance-changed="refresh"
        />
      </section>
    </div>

    <!-- 4. Quick Links Footer -->
    <footer class="dashboard-footer">
      <div class="footer-links">
        <a :href="billingUrl">{{ t('commercial.dashboard.footerBilling') }}</a>
        <a :href="accountUrl">{{ t('commercial.dashboard.footerAccount') }}</a>
        <a :href="landingUrl">{{ t('commercial.dashboard.footerPlans') }}</a>
        <a :href="termsUrl" target="_blank" rel="noopener">{{ t('commercial.checkout.terms') }}</a>
        <a :href="privacyUrl" target="_blank" rel="noopener">{{ t('commercial.checkout.privacy') }}</a>
      </div>
      <span class="footer-operator">{{ t('commercial.plus.serviceOperator') }}</span>
    </footer>
  </main>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { accountSession, initializeAccountSession, refreshAccountSession } from '../../lib/accountSession'
import {
  BillingApiClient,
  BillingApiError,
  formatIsoMoney,
  type BillingBalance,
  type XmclPlusAllowances,
  type XmclPlusOffer,
  type XmclPlusSubscription,
} from '../../lib/commercialization/billing'
import { createAccountSessionAuth } from '../../lib/commercialization/dpopFetch'
import DedicatedRentalPanel from './DedicatedRentalPanel.vue'

const { locale, t } = useI18n()

const initializing = ref(true)
const loading = ref(false)
const mutating = ref(false)
const error = ref(false)
const message = ref('')

const offer = ref<XmclPlusOffer>()
const subscription = ref<XmclPlusSubscription | null>(null)
const allowances = ref<XmclPlusAllowances>()
const balance = ref<BillingBalance>()

const dedicatedRentalEnabled = import.meta.env.VITE_DEDICATED_RENTAL_ENABLED === 'true'
const dedicatedPanelRef = ref<{ refresh?: () => Promise<void> } | null>(null)

const billingBaseUrl = (import.meta.env.VITE_BILLING_API_BASE || '').replace(/\/$/, '')
const api = billingBaseUrl
  ? new BillingApiClient({
      baseUrl: billingBaseUrl,
      ...createAccountSessionAuth(
        async () => {
          await initializeAccountSession()
          return accountSession.session
        },
        refreshAccountSession,
      ),
    })
  : undefined

const landingUrl = computed(() => `/${locale.value}/together/`)
const plansUrl = computed(() => `/${locale.value}/together/#plans`)
const billingUrl = computed(() => `/${locale.value}/together/billing`)
const accountUrl = computed(() => `/${locale.value}/together/account/`)

const supportedLegalLocales = new Set([
  'en', 'uk', 'ru', 'zh', 'zh-TW', 'de', 'fr', 'fr-CA', 'es', 'es-MX',
  'it', 'pl', 'pt', 'ro', 'hu', 'sl', 'hr', 'el', 'jp', 'ko', 'ar',
  'be', 'kk', 'tr', 'vi', 'hi', 'bn', 'jv', 'lol',
])
const legalLocale = computed(() => (supportedLegalLocales.has(locale.value) ? locale.value : 'en'))
const termsUrl = computed(() => `https://www.xmcl.app/${legalLocale.value}/together/terms`)
const privacyUrl = computed(() => `https://www.xmcl.app/${legalLocale.value}/together/privacy`)

const homeFundingUrl = computed(() => {
  const requiredMinor = offer.value?.monthlyPrice.amountMinor ?? 299
  const availableMinor = balance.value?.available.amountMinor ?? 0
  const params = new URLSearchParams({
    reason: 'home-insufficient-balance',
    amountMinor: String(Math.max(1, requiredMinor - availableMinor)),
    currency: offer.value?.monthlyPrice.currency ?? 'USD',
  })
  return `${billingUrl.value}?${params}`
})

const homeMonthlyPriceFormatted = computed(() => {
  const currency = offer.value?.monthlyPrice.currency ?? offer.value?.currency ?? 'USD'
  const amountMinor = offer.value?.monthlyPrice.amountMinor ?? offer.value?.monthlyPriceMinor ?? 299
  return money({ currency, amountMinor })
})

const DEFAULT_AI_ESCALATIONS = 10
const homeAiEscalationsCount = computed(() =>
  allowances.value?.aiEscalations?.perPlusPerPeriod
  ?? offer.value?.aiEscalationsPerPeriod
  ?? DEFAULT_AI_ESCALATIONS)

const aiEscalationsIncluded = computed(() => allowances.value?.aiEscalations?.included ?? 0)
const aiEscalationsConsumed = computed(() => allowances.value?.aiEscalations?.consumed ?? 0)
const aiEscalationsRemaining = computed(() => allowances.value?.aiEscalations?.remaining ?? 0)
const aiIncluded = computed(() => allowances.value?.aiUnits.included ?? 0)
const aiConsumed = computed(() => allowances.value?.aiUnits.consumed ?? 0)
const aiRemaining = computed(() => allowances.value?.aiUnits.remaining ?? 0)
const turnIncluded = computed(() => allowances.value?.turnEgressBytes.included ?? 0)
const turnConsumed = computed(() => allowances.value?.turnEgressBytes.consumed ?? 0)
const turnRemaining = computed(() => allowances.value?.turnEgressBytes.remaining ?? 0)

const overviewStatusLine = computed(() => {
  if (allowances.value?.aiUnits.meteringStatus === 'not_configured') {
    return t('commercial.plus.meteringUnavailable')
  }
  if (subscription.value?.status === 'active') {
    return subscription.value.cancelAtPeriodEnd
      ? t('commercial.plus.cancelsOn', { date: date(subscription.value.currentPeriodEndsAt) })
      : t('commercial.dashboard.periodEndsOn', { date: date(subscription.value.currentPeriodEndsAt) })
  }
  return ''
})

const homeStatusTone = computed(() => {
  if (!subscription.value || subscription.value.status === 'cancelled') return 'neutral'
  if (subscription.value.status === 'payment_due') return 'danger'
  if (subscription.value.cancelAtPeriodEnd) return 'warning'
  return 'active'
})

const homeStatusLabel = computed(() => {
  if (!subscription.value || subscription.value.status === 'cancelled') {
    return t('commercial.dashboard.statusNotSubscribed')
  }
  if (subscription.value.status === 'payment_due') {
    return t('commercial.dashboard.statusPaymentDue')
  }
  if (subscription.value.cancelAtPeriodEnd) {
    return t('commercial.plus.cancelsOn', { date: date(subscription.value.currentPeriodEndsAt) })
  }
  return t('commercial.dashboard.statusActive')
})

onMounted(() => {
  window.setTimeout(() => void initializeDashboard(), 0)
})

async function initializeDashboard() {
  await initializeAccountSession()
  initializing.value = false
  if (accountSession.session) {
    await refresh()
  }
}

async function refreshAll() {
  await Promise.all([
    refresh(),
    dedicatedPanelRef.value?.refresh?.(),
  ])
}

async function refresh() {
  if (!api) {
    error.value = true
    message.value = t('commercial.plus.disabled')
    return
  }
  loading.value = true
  error.value = false
  try {
    const [nextOffer, nextSubscription, nextAllowances, nextBalance] = await Promise.all([
      api.getXmclPlusOffer(),
      api.getXmclPlusStatus(),
      api.getXmclPlusAllowances(),
      api.getBalance(),
    ])
    offer.value = nextOffer
    subscription.value = nextSubscription
    allowances.value = nextAllowances
    balance.value = nextBalance
    message.value = ''
  } catch (cause) {
    error.value = true
    message.value = cause instanceof BillingApiError ? cause.message : t('commercial.plus.loadError')
  } finally {
    loading.value = false
  }
}

async function reactivate() {
  if (!api) return
  mutating.value = true
  error.value = false
  try {
    await api.reactivateXmclPlus()
    await refresh()
  } catch (cause) {
    error.value = true
    message.value = cause instanceof BillingApiError ? cause.message : t('commercial.plus.subscribeError')
  } finally {
    mutating.value = false
  }
}

async function cancel() {
  if (!api) return
  mutating.value = true
  error.value = false
  try {
    await api.cancelXmclPlus()
    await refresh()
  } catch (cause) {
    error.value = true
    message.value = cause instanceof BillingApiError ? cause.message : t('commercial.plus.cancelError')
  } finally {
    mutating.value = false
  }
}

function money(value: { currency: string; amountMinor: number }) {
  return formatIsoMoney(value, locale.value)
}
function date(value: string) {
  return new Intl.DateTimeFormat(locale.value, { dateStyle: 'medium' }).format(new Date(value))
}
function number(value: number) {
  return new Intl.NumberFormat(locale.value).format(value)
}
function bytes(value: number) {
  if (value === 0) return '0 GB'
  return `${new Intl.NumberFormat(locale.value, { maximumFractionDigits: 1 }).format(value / 1_000_000_000)} GB`
}
</script>

<style scoped>
.together-dashboard {
  color: var(--xmcl-ink);
  margin: 0 auto;
  max-width: 1280px;
  padding: clamp(32px, 5vw, 64px) clamp(20px, 4vw, 48px) 96px;
}

h1, h2, h3, p, dl, dt, dd { margin: 0; }

.eyebrow {
  color: var(--xmcl-orange);
  font-size: 10px;
  font-weight: 850;
  letter-spacing: .13em;
  text-transform: uppercase;
}

.dashboard-header {
  align-items: end;
  border-bottom: 1px solid var(--xmcl-line);
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
  justify-content: space-between;
  margin-bottom: 28px;
  padding-bottom: 24px;
}

.header-copy {
  display: grid;
  gap: 8px;
  max-width: 680px;
}

.header-copy h1 {
  font-size: clamp(32px, 4.5vw, 52px);
  letter-spacing: -.045em;
  line-height: 1;
}

.header-subtitle {
  color: var(--xmcl-muted);
  font-size: 15px;
  line-height: 1.5;
}

.header-actions {
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.action-btn {
  align-items: center;
  border-radius: 8px;
  cursor: pointer;
  display: inline-flex;
  font: inherit;
  font-size: 12px;
  font-weight: 800;
  justify-content: center;
  padding: 9px 14px;
  text-decoration: none;
  white-space: nowrap;
}

.action-btn.primary {
  background: var(--xmcl-lime);
  border: 1px solid var(--xmcl-ink);
  color: #17211f;
}

.action-btn.secondary {
  background: var(--xmcl-panel);
  border: 1px solid var(--xmcl-line);
  color: var(--xmcl-ink);
}

.action-btn.secondary:hover {
  border-color: var(--xmcl-ink);
}

.action-btn:disabled {
  cursor: not-allowed;
  opacity: .55;
}

.dashboard-notice {
  background: var(--xmcl-panel);
  border: 1px solid var(--xmcl-line);
  border-radius: 12px;
  font-size: 13px;
  margin-bottom: 20px;
  padding: 14px 18px;
}

.dashboard-notice.error {
  border-color: #bd3f2b;
  color: #bd3f2b;
}

.state-card {
  background: var(--xmcl-panel);
  border: 1px solid var(--xmcl-line);
  border-radius: 16px;
  padding: 28px;
}

.sign-in-card {
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  justify-content: space-between;
}

.sign-in-card h2 {
  font-size: 22px;
  letter-spacing: -.03em;
  margin-bottom: 6px;
}

.sign-in-card p {
  color: var(--xmcl-muted);
  font-size: 14px;
}

.sign-in-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.dashboard-body {
  display: grid;
  gap: 28px;
}

.account-overview {
  background: var(--xmcl-ink);
  border-radius: 14px;
  color: var(--xmcl-panel);
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
  overflow: hidden;
}

.account-overview article {
  display: grid;
  gap: 3px;
  padding: 18px 22px;
}

.account-overview article + article {
  border-left: 1px solid color-mix(in srgb, var(--xmcl-panel) 16%, transparent);
}

.account-overview small,
.account-overview span,
.account-overview > p {
  color: color-mix(in srgb, var(--xmcl-panel) 68%, transparent);
  font-size: 11px;
}

.account-overview strong {
  font-size: 24px;
  letter-spacing: -.025em;
}

.account-overview a {
  color: var(--xmcl-lime);
  font-size: 11px;
  font-weight: 800;
  margin-top: 4px;
  text-decoration: none;
  width: fit-content;
}

.account-overview > p {
  border-top: 1px solid color-mix(in srgb, var(--xmcl-panel) 16%, transparent);
  grid-column: 1 / -1;
  padding: 10px 22px;
}

.home-card {
  background: var(--xmcl-panel);
  border: 1px solid var(--xmcl-line);
  border-radius: 16px;
  display: grid;
  gap: 18px;
  padding: 24px 28px;
}

.home-card-header {
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  justify-content: space-between;
}

.home-card-header h2,
.lodge-section-bar h2 {
  font-size: 24px;
  letter-spacing: -.03em;
  margin-top: 4px;
}

.status-pill {
  border-radius: 999px;
  font-size: 11px;
  font-weight: 800;
  padding: 5px 11px;
}

.status-pill.active {
  background: var(--xmcl-lime);
  color: #17211f;
}

.status-pill.warning {
  background: color-mix(in srgb, var(--xmcl-orange) 16%, var(--xmcl-panel));
  color: var(--xmcl-orange);
}

.status-pill.danger {
  background: color-mix(in srgb, #bd3f2b 16%, var(--xmcl-panel));
  color: #bd3f2b;
}

.status-pill.neutral {
  background: color-mix(in srgb, var(--xmcl-ink) 8%, transparent);
  color: var(--xmcl-muted);
}

.home-card-grid {
  align-items: end;
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  justify-content: space-between;
}

.home-details {
  display: grid;
  gap: 12px;
  max-width: 680px;
}

.home-perks {
  color: var(--xmcl-ink);
  font-size: 14px;
  font-weight: 600;
  line-height: 1.5;
}

.home-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
}

.home-meta dt {
  color: var(--xmcl-muted);
  font-size: 11px;
  font-weight: 700;
  margin-bottom: 2px;
}

.home-meta dd {
  color: var(--xmcl-ink);
  font-size: 13px;
  font-weight: 750;
}

.home-empty-note {
  color: var(--xmcl-muted);
  font-size: 13px;
  line-height: 1.5;
}

.home-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.lodge-section {
  display: grid;
  gap: 16px;
}

.lodge-section-bar {
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  justify-content: space-between;
}

.dashboard-footer {
  border-top: 1px solid var(--xmcl-line);
  color: var(--xmcl-muted);
  display: flex;
  flex-wrap: wrap;
  font-size: 12px;
  gap: 16px;
  justify-content: space-between;
  margin-top: 56px;
  padding-top: 20px;
}

.footer-links {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
}

.footer-links a {
  color: var(--xmcl-ink);
  font-weight: 750;
  text-decoration: none;
}

.footer-links a:hover {
  text-decoration: underline;
}

@media (max-width: 640px) {
  .together-dashboard {
    padding-inline: 16px;
  }

  .account-overview article + article {
    border-left: 0;
    border-top: 1px solid color-mix(in srgb, var(--xmcl-panel) 16%, transparent);
  }

  .home-card {
    padding: 20px;
  }
}
</style>
