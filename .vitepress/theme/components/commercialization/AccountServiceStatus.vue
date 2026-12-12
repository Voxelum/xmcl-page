<template>
  <section class="service-status">
    <header>
      <div>
        <p class="eyebrow">XMCL TOGETHER</p>
        <h2>{{ t('commercial.billing.title') }}</h2>
      </div>
      <div class="header-actions">
        <a class="together-link" href="../dashboard">{{ t('commercial.dashboard.navTitle') }} →</a>
        <a class="together-link secondary-link" href="../">{{ t('commercial.plus.eyebrow') }} →</a>
        <button type="button" :disabled="loading || !accountSession.session" @click="refresh">
          {{ t('commercial.common.refresh') }}
        </button>
      </div>
    </header>

    <p v-if="!accountSession.session && !loading" class="notice">{{ t('commercial.billing.signInDescription') }}</p>
    <p v-else-if="error" class="notice error" role="alert">{{ error }}</p>
    <div v-else-if="balance && allowances" class="summary">
      <article>
        <span>{{ t('commercial.server.balance') }}</span>
        <strong>{{ money(balance.available) }}</strong>
        <a href="../billing">{{ t('commercial.plus.addFunds') }}</a>
      </article>
      <article>
        <span>Together Home</span>
        <strong>{{ plusStatus }}</strong>
        <small v-if="plusBillingSourceLabel" class="source-pill">{{ plusBillingSourceLabel }}</small>
        <small>{{ plusPeriod }}</small>
      </article>
      <article>
        <span>{{ t('commercial.plus.aiEscalationAllowance') }}</span>
        <strong>{{ number(allowances.aiEscalations?.remaining ?? 0) }}</strong>
        <small>{{ usage(allowances.aiEscalations?.consumed ?? 0, allowances.aiEscalations?.included ?? 0) }}</small>
      </article>
      <article v-if="allowances.aiUnits.included > 0">
        <span>{{ t('commercial.plus.aiAllowance') }}</span>
        <strong>{{ number(allowances.aiUnits.remaining) }}</strong>
        <small>{{ usage(allowances.aiUnits.consumed, allowances.aiUnits.included) }}</small>
      </article>
      <article>
        <span>{{ t('commercial.plus.turnAllowance') }}</span>
        <strong>{{ bytes(allowances.turnEgressBytes.remaining) }}</strong>
        <small>{{ usageBytes(allowances.turnEgressBytes.consumed, allowances.turnEgressBytes.included) }}</small>
      </article>
    </div>
  </section>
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
  type XmclPlusSubscription,
} from '../../lib/commercialization/billing'
import { createAccountSessionAuth } from '../../lib/commercialization/dpopFetch'

const { locale, t } = useI18n()
const loading = ref(true)
const error = ref('')
const balance = ref<BillingBalance>()
const allowances = ref<XmclPlusAllowances>()
const subscription = ref<XmclPlusSubscription | null>(null)
const baseUrl = (import.meta.env.VITE_BILLING_API_BASE || '').replace(/\/$/, '')
const api = baseUrl ? new BillingApiClient({
  baseUrl,
  ...createAccountSessionAuth(
    async () => {
      await initializeAccountSession()
      return accountSession.session
    },
    refreshAccountSession,
  ),
}) : undefined
const plusStatus = computed(() =>
  subscription.value?.cancelAtPeriodEnd
    ? t('commercial.plus.status.cancelled')
    : subscription.value && subscription.value.status !== 'cancelled'
    ? t('commercial.plus.status.active')
    : t('commercial.plus.status.inactive')
)
const plusPeriod = computed(() =>
  subscription.value && subscription.value.status !== 'cancelled'
    ? periodLabel(subscription.value.currentPeriodEndsAt, subscription.value.cancelAtPeriodEnd)
    : '—'
)
const plusBillingSourceLabel = computed(() => {
  const sub = subscription.value
  if (!sub || sub.status === 'cancelled') return ''
  if (sub.billingSource === 'waffo_subscription') {
    const suffix = sub.paymentLast4 ? ` · •••• ${sub.paymentLast4}` : ''
    return `${t('commercial.plus.billingSourceWaffo')}${suffix}`
  }
  return ''
})

onMounted(async () => {
  await initializeAccountSession()
  await refresh()
})

async function refresh() {
  if (!accountSession.session || !api) {
    loading.value = false
    return
  }
  loading.value = true
  error.value = ''
  try {
    [balance.value, allowances.value, subscription.value] = await Promise.all([
      api.getBalance(),
      api.getXmclPlusAllowances(),
      api.getXmclPlusStatus(),
    ])
  } catch (cause) {
    error.value = cause instanceof BillingApiError ? cause.message : String(cause)
  } finally {
    loading.value = false
  }
}

function money(value: { currency: string; amountMinor: number }) {
  return formatIsoMoney(value, locale.value)
}
function number(value: number) {
  return new Intl.NumberFormat(locale.value).format(value)
}
function bytes(value: number) {
  return `${new Intl.NumberFormat(locale.value, { maximumFractionDigits: 2 }).format(value / 1_000_000_000)} GB`
}
function usage(consumed: number, included: number) {
  return `${number(consumed)} / ${number(included)}`
}
function usageBytes(consumed: number, included: number) {
  return `${bytes(consumed)} / ${bytes(included)}`
}
function periodLabel(value: string, cancels = false) {
  const formatted = new Intl.DateTimeFormat(locale.value, { dateStyle: 'medium' }).format(new Date(value))
  return cancels
    ? t('commercial.plus.cancelsOn', { date: formatted })
    : t('commercial.plus.renewsOn', { date: formatted })
}
</script>

<style scoped>
.service-status { color: var(--xmcl-ink); display: grid; gap: 18px; margin: -44px auto 70px; max-width: 980px; padding: 0 16px; }
.service-status > header { align-items: end; display: flex; gap: 12px; justify-content: space-between; }
.header-actions { align-items: center; display: flex; gap: 10px; }
.together-link { color: var(--xmcl-orange); font-size: 13px; font-weight: 700; text-decoration: none; }
.eyebrow { color: var(--xmcl-orange); font-size: 10px; font-weight: 850; letter-spacing: .12em; margin: 0; }
h2 { margin: 4px 0 0; }
button { background: transparent; border: 1px solid var(--xmcl-line); border-radius: 999px; color: inherit; cursor: pointer; font-weight: 700; padding: 7px 14px; }
.summary { display: grid; gap: 12px; grid-template-columns: repeat(auto-fit, minmax(190px, 1fr)); }
.summary article { background: var(--xmcl-card); border: 1px solid var(--xmcl-line); border-radius: 14px; display: grid; gap: 5px; padding: 15px; }
.summary span, .summary small, .notice { color: var(--xmcl-muted); font-size: 12px; }
.summary strong { font-size: 20px; }
.summary a { color: var(--xmcl-orange); font-size: 12px; font-weight: 700; text-decoration: none; }
.notice { background: var(--xmcl-card); border: 1px solid var(--xmcl-line); border-radius: 14px; margin: 0; padding: 14px 16px; }
.notice.error { border-color: rgba(239, 68, 68, .45); color: #ef4444; }
</style>
