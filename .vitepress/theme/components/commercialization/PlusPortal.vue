<template>
  <main class="plus-portal">
    <header class="plus-hero">
      <div class="hero-copy">
        <p class="eyebrow">{{ t('commercial.plus.eyebrow') }}</p>
        <h1>{{ t('commercial.plus.title') }}</h1>
        <p>{{ t('commercial.plus.description') }} <a class="story-link" :href="storyUrl">{{ t('commercial.plus.storyLink') }}</a></p>
        <p class="project-boundary">{{ t('commercial.plus.projectBoundary') }}</p>
      </div>
      <div class="hero-note">
        <span>TOGETHER HOME · TOGETHER LODGE</span>
        <strong>{{ t('commercial.plus.catalog.heroNote') }}</strong>
      </div>
    </header>

    <section v-if="message" class="portal-feedback">
      <p :class="['notice', { error }]" role="status">
        <span>{{ message }}</span>
        <a v-if="showHomeActivatedLink" :href="dashboardUrl" class="inline-dashboard-link">
          {{ t('commercial.dashboard.goToDashboard') }} →
        </a>
      </p>
    </section>

    <section v-if="!initializing && accountSession.session && !loading" :class="['quick-access-bar', { compact: !hasActiveServices }]">
      <template v-if="hasActiveServices">
        <div class="quick-access-chips">
          <span v-if="homeIsActiveOrDue" :class="['status-chip', { warn: subscription?.status === 'payment_due' }]">
            {{ t('commercial.dashboard.chipHome') }}:
            <strong>{{ subscription?.status === 'payment_due' ? t('commercial.dashboard.statusPaymentDue') : t('commercial.dashboard.statusActive') }}</strong>
          </span>
          <span v-if="activeDedicatedCount > 0" class="status-chip">
            {{ t('commercial.dashboard.serversCount', { count: activeDedicatedCount }) }}
          </span>
          <span v-if="balance" class="status-chip">
            {{ t('commercial.server.balance') }}: <strong>{{ money(balance.available) }}</strong>
          </span>
        </div>
        <a :href="dashboardUrl" class="quick-access-cta">{{ t('commercial.dashboard.openDashboard') }} →</a>
      </template>
      <template v-else>
        <span class="quick-access-note">{{ t('commercial.dashboard.signedInNote') }}</span>
        <div class="quick-access-links">
          <a :href="dashboardUrl">{{ t('commercial.dashboard.navTitle') }} →</a>
          <a :href="billingUrl">{{ t('commercial.dashboard.billingLink') }}</a>
        </div>
      </template>
    </section>

    <DedicatedRentalPanel
      v-if="!initializing && dedicatedRentalEnabled && accountSession.session"
      ref="dedicatedPanelRef"
      :api-base-url="billingBaseUrl"
      :enabled="dedicatedRentalEnabled"
      :balance="balance"
      :dialog-only="true"
      @balance-changed="refresh"
      @catalog-loaded="onDedicatedCatalogLoaded"
      @service-created="onDedicatedServiceCreated"
    />

    <section class="runtime-story">
      <div class="runtime-copy">
        <p class="eyebrow">{{ t('commercial.plus.runtime.eyebrow') }}</p>
        <h2>{{ t('commercial.plus.runtime.title') }}</h2>
        <p>{{ t('commercial.plus.runtime.description') }}</p>
      </div>
      <ol>
        <li>
          <span>1</span>
          <div><strong>{{ t('commercial.plus.runtime.playTitle') }}</strong><p>{{ t('commercial.plus.runtime.playDescription') }}</p></div>
        </li>
        <li>
          <span>2</span>
          <div><strong>{{ t('commercial.plus.runtime.pauseTitle') }}</strong><p>{{ t('commercial.plus.runtime.pauseDescription') }}</p></div>
        </li>
      </ol>
    </section>

    <section id="plans" class="catalog">
      <header class="section-intro">
        <p class="eyebrow">{{ t('commercial.plus.catalog.eyebrow') }}</p>
        <h2>{{ t('commercial.plus.catalog.title') }}</h2>
        <p>{{ t('commercial.plus.catalog.description') }}</p>
      </header>

      <DedicatedRegionMap
        v-if="dedicatedRentalEnabled && dedicatedRegionGroups.length"
        :regions="dedicatedRegionGroups"
        :selected-region-code="dedicatedSelectedRegion"
        :nearest-region-code="dedicatedNearestRegion"
        @select="onSelectDedicatedRegion"
      />

      <div class="plan-grid">
        <!-- Card 1: Together Home -->
        <article :class="['plan-card', { selected: homePlan.selected }]">
          <div class="plan-topline">
            <span>{{ homePlan.location }}</span>
            <small v-if="subscription?.cancelAtPeriodEnd" class="ending-badge">
              {{ t('commercial.plus.cancelsOn', { date: date(subscription.currentPeriodEndsAt) }) }}
            </small>
            <small v-else-if="homePlan.selected" class="selected-badge">{{ t('commercial.server.current') }}</small>
          </div>
          <div class="plan-heading">
            <h3>Together Home</h3>
            <p class="audience-pill">{{ homePlan.players }}</p>
            <p class="plan-description">{{ homePlan.description }}</p>
          </div>
          <div class="value-callout">
            <strong class="value-primary">{{ homePlan.highlightTitle }}</strong>
            <span v-if="homePlan.highlightSub" class="value-savings">{{ homePlan.highlightSub }}</span>
          </div>
          <div class="price-breakdown">
            <p class="plan-price">
              <strong>{{ homePlan.price }}</strong>
              <span>{{ t('commercial.plus.catalog.perMonth') }}</span>
            </p>
            <p class="billing-caption">
              {{ t('commercial.plus.catalog.flatMonthly') }}
            </p>
          </div>
          <div class="ai-included">
            <span aria-hidden="true">✦</span>
            <p><strong>{{ t('commercial.plus.catalog.dedicatedAiIncluded', { count: homeAiEscalationsCount }) }}</strong>{{ t('commercial.plus.catalog.dedicatedAiIncludedDescription') }}</p>
          </div>
          <p class="tech-summary">{{ homePlan.techSummary }}</p>
          <div class="plan-action">
            <template v-if="accountSession.session">
              <div v-if="subscription?.billingSource === 'waffo_subscription' && subscription.status !== 'cancelled'" class="billing-source-tag">
                <span>{{ t('commercial.plus.billingSourceWaffo') }}</span>
                <span v-if="subscription.paymentLast4"> · •••• {{ subscription.paymentLast4 }}</span>
              </div>
              <a v-if="subscription?.status === 'payment_due'" :href="homeFundingUrl">{{ t('commercial.plus.addFunds') }}</a>
              <button v-else-if="!subscription || subscription.status === 'cancelled'" type="button" :disabled="mutating || loading" @click="openHomeCheckout">
                {{ t('commercial.plus.subscribe') }}
              </button>
              <button v-else-if="!subscription.cancelAtPeriodEnd" type="button" class="secondary" :disabled="mutating || loading" @click="cancel">
                {{ t('commercial.plus.cancel') }}
              </button>
              <div v-else class="reactivate-row">
                <span class="plan-state">{{ t('commercial.plus.cancelsOn', { date: date(subscription.currentPeriodEndsAt) }) }}</span>
                <button type="button" :disabled="mutating || loading" @click="reactivate">
                  {{ t('commercial.plus.reactivate') }}
                </button>
              </div>
            </template>
            <button v-else type="button" :disabled="mutating" @click="openHomeCheckout">
              {{ t('commercial.plus.subscribe') }}
            </button>
          </div>
        </article>

        <!-- Card 2: Unified Together Lodge -->
        <article class="plan-card recommended lodge-unified-card">
          <div class="plan-topline">
            <span>{{ lodgePlan.location }}</span>
            <small>{{ t('commercial.plus.catalog.recommended') }}</small>
          </div>
          <div class="plan-heading">
            <h3>Together Lodge</h3>
            <p class="audience-pill">{{ t('commercial.plus.catalog.lodge.subtitle') }}</p>
            <p class="plan-description">{{ lodgePlan.description }}</p>
          </div>

          <div v-if="lodgeTierOptions.length" class="player-tier-selector">
            <span class="player-tier-label">{{ t('commercial.plus.catalog.playerTierLabel') }}</span>
            <div class="player-tier-pills" role="radiogroup" :aria-label="t('commercial.plus.catalog.playerTierLabel')">
              <button
                v-for="opt in lodgeTierOptions"
                :key="opt.tier"
                type="button"
                role="radio"
                :aria-checked="selectedDedicatedTier === opt.tier"
                :class="['player-tier-pill', { selected: selectedDedicatedTier === opt.tier }]"
                @click="selectedDedicatedTier = opt.tier"
              >
                <strong>{{ t(`commercial.plus.catalog.tierOptions.${opt.tier}.range`) }}</strong>
                <small>{{ t(`commercial.plus.catalog.tierOptions.${opt.tier}.shortNote`) }}</small>
              </button>
            </div>
          </div>

          <div class="value-callout">
            <strong class="value-primary">{{ lodgePlan.highlightTitle }}</strong>
            <span v-if="lodgePlan.highlightSub" class="value-savings">{{ lodgePlan.highlightSub }}</span>
            <span class="value-experience">{{ lodgePlan.experienceHighlight }}</span>
          </div>

          <div class="price-breakdown">
            <p class="plan-price">
              <strong>{{ lodgePlan.price }}</strong>
              <span>{{ t('commercial.plus.catalog.perMonth') }}</span>
            </p>
            <p :class="['billing-caption', { metered: lodgePlan.runtime }]">
              {{ lodgePlan.runtime || t('commercial.plus.catalog.flatMonthly') }}
            </p>
          </div>

          <div class="ai-included">
            <span aria-hidden="true">✦</span>
            <p><strong>{{ t('commercial.plus.catalog.dedicatedAiIncluded', { count: dedicatedAiEscalationsCount }) }}</strong>{{ t('commercial.plus.catalog.dedicatedAiIncludedDescription') }}</p>
          </div>

          <p class="tech-summary">{{ lodgePlan.techSummary }}</p>

          <div class="plan-action">
            <template v-if="dedicatedRentalEnabled">
              <button
                v-if="accountSession.session"
                type="button"
                :disabled="!selectedLodgeOffer"
                @click="openSelectedLodgeCreateDialog"
              >
                {{ t('commercial.dedicated.subscribe') }}
              </button>
              <a v-else :href="accountUrl">{{ t('commercial.plus.catalog.signInToCreate') }}</a>
            </template>
            <button v-else type="button" disabled>{{ comingSoon }}</button>
          </div>
        </article>
      </div>

      <section v-if="initializing" class="portal-notice">{{ t('commercial.common.loading') }}</section>
      <section v-else-if="!accountSession.session" class="portal-notice sign-in">
        <div><strong>{{ t('commercial.plus.signInTitle') }}</strong><p>{{ t('commercial.plus.signInDescription') }}</p></div>
        <a :href="accountUrl">{{ t('commercial.common.signIn') }}</a>
      </section>
    </section>

    <section class="shared-experience">
      <div class="shared-heading">
        <p class="eyebrow">{{ t('commercial.plus.shared.eyebrow') }}</p>
        <h2>{{ t('commercial.plus.shared.title') }}</h2>
        <p>{{ t('commercial.plus.shared.description') }}</p>
      </div>
      <div class="shared-features">
        <article>
          <span>01</span>
          <div>
            <h3>{{ t('commercial.plus.shared.aiTitle') }}</h3>
            <p>{{ t('commercial.plus.shared.aiDescription') }}</p>
          </div>
        </article>
        <article>
          <span>02</span>
          <div>
            <h3>{{ t('commercial.plus.shared.worldTitle') }}</h3>
            <p>{{ t('commercial.plus.shared.worldDescription') }}</p>
          </div>
        </article>
      </div>
    </section>

    <footer class="service-legal">
      <span>{{ t('commercial.plus.serviceOperator') }}</span>
      <a :href="termsUrl" target="_blank" rel="noopener">{{ t('commercial.checkout.terms') }}</a>
      <a :href="privacyUrl" target="_blank" rel="noopener">{{ t('commercial.checkout.privacy') }}</a>
    </footer>

    <!-- Together Home Dual-Track Checkout Dialog -->
    <dialog ref="homeDialogRef" class="home-checkout-dialog" @close="onHomeDialogClose">
      <form method="dialog" @submit.prevent="startHomeWaffoCheckout">
        <button type="button" class="dialog-close" :aria-label="t('commercial.dedicated.close')" @click="closeHomeCheckout">×</button>
        <p class="eyebrow">TOGETHER HOME</p>
        <h2>{{ t('commercial.plus.checkout.title') }}</h2>

        <div class="track-switcher" role="tablist">
          <button
            v-if="subscriptionTrackEnabled"
            type="button"
            role="tab"
            :aria-selected="homeCheckoutMode === 'subscription'"
            :class="['track-option', { selected: homeCheckoutMode === 'subscription' }]"
            :disabled="homeCheckoutBusy"
            @click="homeCheckoutMode = 'subscription'"
          >
            <strong>{{ t('commercial.plus.checkout.autoRenewTitle') }}</strong>
            <span class="track-price">{{ homeMonthlyPriceFormatted }}{{ t('commercial.plus.catalog.perMonth') }}</span>
            <small>{{ t('commercial.plus.checkout.autoRenewNote') }}</small>
          </button>
          <button
            v-if="directPassTrackEnabled"
            type="button"
            role="tab"
            :aria-selected="homeCheckoutMode === 'pass'"
            :class="['track-option', { selected: homeCheckoutMode === 'pass' }]"
            :disabled="homeCheckoutBusy"
            @click="homeCheckoutMode = 'pass'"
          >
            <strong>{{ t('commercial.plus.checkout.directPassTitle') }}</strong>
            <span class="track-price">{{ selectedPassFormatted }}</span>
            <small>{{ t('commercial.plus.checkout.directPassNote') }}</small>
          </button>
        </div>

        <div v-if="homeCheckoutMode === 'pass'" class="pass-options">
          <button
            v-for="opt in effectivePassOptions"
            :key="opt.months"
            type="button"
            :class="['pass-chip', { selected: homePassMonths === opt.months }]"
            :disabled="homeCheckoutBusy"
            @click="homePassMonths = opt.months"
          >
            <strong>{{ t('commercial.plus.checkout.passMonths', { months: opt.months }) }}</strong>
            <span>{{ money({ currency: homeCurrency, amountMinor: opt.amountMinor }) }}</span>
          </button>
        </div>

        <p v-if="homeCheckoutMessage" :class="['notice', { error: homeCheckoutError }]" role="status">{{ homeCheckoutMessage }}</p>

        <div v-if="homeActiveOrder && homeActiveOrder.approvalUrl && isWaffoCheckoutUrl(homeActiveOrder.approvalUrl) && !isOrderSettled(homeActiveOrder)" class="order-link-box">
          <span>{{ t('commercial.plus.checkout.waitingPayment') }}</span>
          <a :href="homeActiveOrder.approvalUrl" target="_blank" rel="noopener noreferrer">{{ t('commercial.checkout.openCheckout') }} ↗</a>
        </div>

        <label class="consent-checkbox">
          <input v-model="homeAcceptedLegal" type="checkbox" :disabled="homeCheckoutBusy" />
          <span>
            {{ t('commercial.checkout.legalNote') }}
            <a :href="termsUrl" target="_blank" rel="noopener">{{ t('commercial.checkout.terms') }}</a>
            {{ t('commercial.checkout.and') }}
            <a :href="privacyUrl" target="_blank" rel="noopener">{{ t('commercial.checkout.privacy') }}</a>.
            {{ homeWithdrawalConsentNote }}
          </span>
        </label>

        <div class="dialog-actions">
          <button type="submit" class="primary-btn" :disabled="homeCheckoutBusy || !homeAcceptedLegal">
            {{ homeCheckoutBusy ? t('commercial.checkout.preparing') : t('commercial.plus.checkout.continueWaffo', { amount: homeCheckoutTotalFormatted }) }}
          </button>
          <button
            v-if="canPayHomeFromWallet"
            type="button"
            class="secondary wallet-btn"
            :disabled="homeCheckoutBusy || mutating"
            @click="subscribeFromWallet"
          >
            {{ t('commercial.plus.checkout.payFromWallet', { amount: homeMonthlyPriceFormatted }) }}
          </button>
        </div>
      </form>
    </dialog>
  </main>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { accountSession, initializeAccountSession, refreshAccountSession } from '../../lib/accountSession'
import { BillingApiClient, BillingApiError, formatIsoMoney, type BillingBalance, type WaffoOrder, type XmclPlusAllowances, type XmclPlusOffer, type XmclPlusPassOption, type XmclPlusSubscription } from '../../lib/commercialization/billing'
import {
  createCheckoutIntentKey,
  getCurrentCheckoutSuccessUrl,
  getWithdrawalConsentNote,
  isOrderSettled,
  isWaffoCheckoutUrl,
  mapLocaleToWaffoLanguage,
} from '../../lib/commercialization/waffo'
import {
  DEFAULT_DEDICATED_FALLBACK_OFFERS,
  DEFAULT_DEDICATED_PLAYER_TIER,
  DEFAULT_EXAMPLE_WEEKLY_HOURS,
  estimateMonthlySavingsForWeeklyHours,
  estimateMonthlyTotalForWeeklyHours,
  getDedicatedPlayerTierOptionsForRegion,
  getDedicatedTierLimits,
  groupDedicatedOffersByRegion,
  inferDedicatedOfferTier,
  inferNearestDedicatedRegion,
  resolveDedicatedOfferForTier,
  type DedicatedPlayerTier,
  type DedicatedRentalOffer,
} from '../../lib/commercialization/dedicatedRental'
import { createAccountSessionAuth } from '../../lib/commercialization/dpopFetch'
import DedicatedRegionMap from './DedicatedRegionMap.vue'
import DedicatedRentalPanel from './DedicatedRentalPanel.vue'

const { locale, t } = useI18n()
const initializing = ref(true)
const loading = ref(false)
const mutating = ref(false)
const error = ref(false)
const message = ref('')
const showHomeActivatedLink = ref(false)
const offer = ref<XmclPlusOffer>()
const subscription = ref<XmclPlusSubscription | null>(null)
const allowances = ref<XmclPlusAllowances>()
const balance = ref<BillingBalance>()
const dedicatedRentalEnabled = import.meta.env.VITE_DEDICATED_RENTAL_ENABLED === 'true'
const dedicatedPanelRef = ref<{ openCreateDialog: (offer: DedicatedRentalOffer) => void } | null>(null)
const dedicatedLiveOffers = ref<DedicatedRentalOffer[]>([])
const dedicatedRecommendedRegion = ref<string>()
const dedicatedUserPickedRegion = ref(false)
const dedicatedSelectedRegion = ref<string>('cn-taiwan-2')
const selectedDedicatedTier = ref<DedicatedPlayerTier>(DEFAULT_DEDICATED_PLAYER_TIER)

// Together Home dual-track checkout dialog state
const homeDialogRef = ref<HTMLDialogElement | null>(null)
const homeCheckoutMode = ref<'subscription' | 'pass'>('subscription')
const homePassMonths = ref<1 | 3 | 12>(1)
const homeAcceptedLegal = ref(false)
const homeCheckoutBusy = ref(false)
const homeCheckoutError = ref(false)
const homeCheckoutMessage = ref('')
const homeActiveOrder = ref<WaffoOrder>()
let homePollTimer: ReturnType<typeof setInterval> | undefined

const DEFAULT_PASS_OPTIONS: XmclPlusPassOption[] = [
  { months: 1, amountMinor: 299 },
  { months: 3, amountMinor: 897 },
  { months: 12, amountMinor: 2990 },
]
const homeCurrency = computed(() => offer.value?.monthlyPrice.currency ?? offer.value?.currency ?? 'USD')
const homeMonthlyMinor = computed(() => offer.value?.monthlyPrice.amountMinor ?? offer.value?.monthlyPriceMinor ?? 299)
const homeMonthlyPriceFormatted = computed(() => money({ currency: homeCurrency.value, amountMinor: homeMonthlyMinor.value }))
const subscriptionTrackEnabled = computed(() => offer.value?.checkoutModes?.subscription.enabled !== false)
const directPassTrackEnabled = computed(() => offer.value?.checkoutModes?.directPass.enabled !== false)
const effectivePassOptions = computed(() =>
  offer.value?.passOptions?.length ? offer.value.passOptions : DEFAULT_PASS_OPTIONS,
)
const selectedPassOption = computed(() =>
  effectivePassOptions.value.find(o => o.months === homePassMonths.value) ?? effectivePassOptions.value[0],
)
const selectedPassFormatted = computed(() =>
  money({ currency: homeCurrency.value, amountMinor: selectedPassOption.value?.amountMinor ?? homeMonthlyMinor.value }),
)
const homeCheckoutTotalFormatted = computed(() =>
  homeCheckoutMode.value === 'subscription' ? homeMonthlyPriceFormatted.value : selectedPassFormatted.value,
)
const canPayHomeFromWallet = computed(() =>
  (balance.value?.available.amountMinor ?? 0) >= homeMonthlyMinor.value,
)
const homeWithdrawalConsentNote = computed(() => getWithdrawalConsentNote(locale.value))

const effectiveDedicatedOffers = computed(() =>
  dedicatedLiveOffers.value.length ? dedicatedLiveOffers.value : DEFAULT_DEDICATED_FALLBACK_OFFERS,
)

const dedicatedRegionGroups = computed(() =>
  groupDedicatedOffersByRegion(effectiveDedicatedOffers.value),
)

const dedicatedNearestRegion = computed(() => {
  const availableRegionCodes = dedicatedRegionGroups.value.map((r) => r.regionCode)
  let timeZone: string | undefined
  let languages: readonly string[] | undefined
  if (typeof window !== 'undefined') {
    try {
      timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone
    } catch {
      // ignore
    }
    languages = navigator.languages
  }
  return inferNearestDedicatedRegion({
    recommendedRegionCode: dedicatedRecommendedRegion.value,
    timeZone,
    locale: locale.value,
    languages,
    availableRegionCodes,
  })
})

const billingBaseUrl = (import.meta.env.VITE_BILLING_API_BASE || '').replace(/\/$/, '')
const api = billingBaseUrl ? new BillingApiClient({
  baseUrl: billingBaseUrl,
  ...createAccountSessionAuth(
    async () => {
      await initializeAccountSession()
      return accountSession.session
    },
    refreshAccountSession,
  ),
}) : undefined
const accountUrl = computed(() => `/${locale.value}/together/account/`)
const billingUrl = computed(() => `/${locale.value}/together/billing`)
const dashboardUrl = computed(() => `/${locale.value}/together/dashboard`)
const storyUrl = computed(() => `/${locale.value}/together/story`)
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
const supportedLegalLocales = new Set(['en', 'uk', 'ru', 'zh', 'zh-TW', 'de', 'fr', 'fr-CA', 'es', 'es-MX', 'it', 'pl', 'pt', 'ro', 'hu', 'sl', 'hr', 'el', 'jp', 'ko', 'ar', 'be', 'kk', 'tr', 'vi', 'hi', 'bn', 'jv', 'lol'])
const legalLocale = computed(() => supportedLegalLocales.has(locale.value) ? locale.value : 'en')
const comingSoon = computed(() => locale.value === 'zh'
  ? '即将推出'
  : locale.value === 'zh-TW'
  ? '即將推出'
  : 'Coming soon')
const termsUrl = computed(() => `https://www.xmcl.app/${legalLocale.value}/together/terms`)
const privacyUrl = computed(() => `https://www.xmcl.app/${legalLocale.value}/together/privacy`)
const DEFAULT_AI_ESCALATIONS = 10
const homeAiEscalationsCount = computed(() =>
  allowances.value?.aiEscalations?.perPlusPerPeriod
  ?? offer.value?.aiEscalationsPerPeriod
  ?? DEFAULT_AI_ESCALATIONS)
const dedicatedAiEscalationsCount = computed(() =>
  allowances.value?.aiEscalations?.perServicePerPeriod ?? DEFAULT_AI_ESCALATIONS)
const homeIsActiveOrDue = computed(() =>
  subscription.value?.status === 'active' || subscription.value?.status === 'payment_due')
const activeDedicatedCount = computed(() =>
  (allowances.value?.sources ?? []).filter((s) => s.source === 'dedicated_rental').length)
const hasActiveServices = computed(() =>
  homeIsActiveOrDue.value || activeDedicatedCount.value > 0)

const lodgeTierOptions = computed(() =>
  getDedicatedPlayerTierOptionsForRegion(effectiveDedicatedOffers.value, dedicatedSelectedRegion.value),
)

const selectedLodgeOffer = computed(() =>
  resolveDedicatedOfferForTier(
    effectiveDedicatedOffers.value,
    dedicatedSelectedRegion.value,
    selectedDedicatedTier.value,
  ),
)

const activeLodgeTier = computed<DedicatedPlayerTier>(() => {
  const inferred = selectedLodgeOffer.value ? inferDedicatedOfferTier(selectedLodgeOffer.value) : 'custom'
  if (inferred !== 'custom') return inferred
  return selectedDedicatedTier.value
})

const homePlan = computed(() => ({
  location: t('commercial.plus.catalog.home.location'),
  players: t('commercial.plus.catalog.home.players'),
  description: t('commercial.plus.catalog.home.description'),
  highlightTitle: t('commercial.plus.catalog.home.highlightTitle'),
  highlightSub: t('commercial.plus.catalog.home.highlightSub'),
  price: offer.value ? money(offer.value.monthlyPrice) : '$2.99',
  techSummary: t('commercial.plus.catalog.home.techSummary'),
  selected: subscription.value?.status === 'active' || subscription.value?.status === 'payment_due',
}))

const lodgePlan = computed(() => {
  const currentOffer = selectedLodgeOffer.value
  const tier = activeLodgeTier.value
  const isMonthlyFlat = currentOffer?.billingMode === 'monthly_flat' || currentOffer?.hourlyMinor === 0
  const fallbackSpecs: Record<DedicatedPlayerTier, { cpu: number; memory: number; storage: number; runtime: string }> = {
    camp: { cpu: 2, memory: 6, storage: 10, runtime: '$0.21–$0.40' },
    lodge: { cpu: 3, memory: 8, storage: 25, runtime: '$0.34–$0.64' },
    village: { cpu: 4, memory: 16, storage: 50, runtime: '$0.51–$0.96' },
  }
  const fallback = fallbackSpecs[tier]
  const limits = getDedicatedTierLimits(tier)

  const price = currentOffer
    ? money({ currency: currentOffer.currency, amountMinor: currentOffer.monthlyBaseMinor })
    : '$3.99'

  const runtime = isMonthlyFlat
    ? ''
    : t('commercial.plus.catalog.runtime', {
        price: currentOffer
          ? money({ currency: currentOffer.currency, amountMinor: currentOffer.hourlyMinor })
          : fallback.runtime,
      })

  const highlightTitle = currentOffer && !isMonthlyFlat
    ? t('commercial.plus.catalog.weeklyValuePitch', {
        hours: DEFAULT_EXAMPLE_WEEKLY_HOURS,
        price: money({
          currency: currentOffer.currency,
          amountMinor: estimateMonthlyTotalForWeeklyHours(currentOffer, DEFAULT_EXAMPLE_WEEKLY_HOURS),
        }),
      })
    : ''

  const savingsMinor = currentOffer && !isMonthlyFlat
    ? estimateMonthlySavingsForWeeklyHours(currentOffer, DEFAULT_EXAMPLE_WEEKLY_HOURS)
    : 0
  const highlightSub = savingsMinor > 0 && currentOffer
    ? t('commercial.plus.catalog.weeklySavings', {
        savings: money({ currency: currentOffer.currency, amountMinor: savingsMinor }),
      })
    : ''

  const experienceHighlight = `${t(`commercial.plus.catalog.tierOptions.${tier}.shortNote`)} · ${t('commercial.plus.catalog.viewDistanceHighlight', { distance: limits.maxViewDistance })}`

  const techSummary = t('commercial.plus.catalog.techSummary', {
    cpu: currentOffer?.vcpu ?? fallback.cpu,
    memory: currentOffer?.memoryGiB ?? fallback.memory,
    storage: currentOffer?.maxStorageGiB ?? fallback.storage,
  })

  return {
    location: currentOffer?.regionName || t('commercial.plus.catalog.hosted'),
    description: t(`commercial.plus.catalog.${tier}.description`),
    highlightTitle,
    highlightSub,
    experienceHighlight,
    price,
    runtime,
    techSummary,
  }
})

function onSelectDedicatedRegion(regionCode: string) {
  dedicatedSelectedRegion.value = regionCode
  dedicatedUserPickedRegion.value = true
  const options = getDedicatedPlayerTierOptionsForRegion(effectiveDedicatedOffers.value, regionCode)
  if (options.length && !options.some((opt) => opt.tier === selectedDedicatedTier.value)) {
    const preferred = options.find((opt) => opt.tier === DEFAULT_DEDICATED_PLAYER_TIER) ?? options[0]
    selectedDedicatedTier.value = preferred.tier
  }
}

function onDedicatedCatalogLoaded(payload: {
  offers: DedicatedRentalOffer[]
  recommendedRegionCode?: string
  dnsBaseDomain?: string
}) {
  dedicatedLiveOffers.value = payload.offers
  dedicatedRecommendedRegion.value = payload.recommendedRegionCode
  if (!dedicatedUserPickedRegion.value) {
    dedicatedSelectedRegion.value = dedicatedNearestRegion.value
  }
  const options = getDedicatedPlayerTierOptionsForRegion(payload.offers, dedicatedSelectedRegion.value)
  if (options.length && !options.some((opt) => opt.tier === selectedDedicatedTier.value)) {
    const preferred = options.find((opt) => opt.tier === DEFAULT_DEDICATED_PLAYER_TIER) ?? options[0]
    selectedDedicatedTier.value = preferred.tier
  }
}

function openSelectedLodgeCreateDialog() {
  const target = selectedLodgeOffer.value
  if (target) {
    dedicatedPanelRef.value?.openCreateDialog(target)
  }
}

function onDedicatedServiceCreated() {
  window.location.assign(dashboardUrl.value)
}

onMounted(() => {
  dedicatedSelectedRegion.value = dedicatedNearestRegion.value
  window.addEventListener('visibilitychange', onHomeCheckoutReturn)
  window.addEventListener('focus', onHomeCheckoutReturn)
  window.setTimeout(() => void initializePortal(), 0)
})

onBeforeUnmount(() => {
  window.removeEventListener('visibilitychange', onHomeCheckoutReturn)
  window.removeEventListener('focus', onHomeCheckoutReturn)
  stopHomeOrderPolling()
})

async function initializePortal() {
  await initializeAccountSession()
  initializing.value = false
  if (accountSession.session) await refresh()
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

async function openHomeCheckout() {
  if (!api) return
  await initializeAccountSession()
  if (!accountSession.session) {
    window.location.assign(accountUrl.value)
    return
  }
  homeCheckoutMode.value = subscriptionTrackEnabled.value ? 'subscription' : 'pass'
  homeCheckoutError.value = false
  homeCheckoutMessage.value = ''
  homeActiveOrder.value = undefined
  stopHomeOrderPolling()
  homeDialogRef.value?.showModal()
}

function closeHomeCheckout() {
  stopHomeOrderPolling()
  homeDialogRef.value?.close()
}

function onHomeDialogClose() {
  stopHomeOrderPolling()
}

async function startHomeWaffoCheckout() {
  if (!api || !homeAcceptedLegal.value) return
  homeCheckoutBusy.value = true
  homeCheckoutError.value = false
  homeCheckoutMessage.value = ''
  try {
    const order = await api.createTogetherHomeCheckout({
      mode: homeCheckoutMode.value,
      ...(homeCheckoutMode.value === 'pass' ? { months: homePassMonths.value } : {}),
      language: mapLocaleToWaffoLanguage(locale.value),
      successUrl: getCurrentCheckoutSuccessUrl(),
      idempotencyKey: createCheckoutIntentKey('home-checkout'),
    })
    homeActiveOrder.value = order
    if (!order.approvalUrl || !isWaffoCheckoutUrl(order.approvalUrl)) {
      throw new Error(t('commercial.checkout.unsafeUrl'))
    }
    const opened = window.open(order.approvalUrl, '_blank', 'noopener,noreferrer')
    homeCheckoutMessage.value = opened
      ? t('commercial.checkout.opened')
      : t('commercial.checkout.blocked')
    startHomeOrderPolling()
  } catch (cause) {
    homeCheckoutError.value = true
    homeCheckoutMessage.value = cause instanceof BillingApiError ? cause.message : t('commercial.plus.subscribeError')
  } finally {
    homeCheckoutBusy.value = false
  }
}

async function subscribeFromWallet() {
  if (!api) return
  mutating.value = true
  homeCheckoutError.value = false
  try {
    await api.subscribeXmclPlus()
    closeHomeCheckout()
    await refresh()
    message.value = t('commercial.plus.checkout.activated')
    showHomeActivatedLink.value = true
    error.value = false
  } catch (cause) {
    homeCheckoutError.value = true
    homeCheckoutMessage.value = cause instanceof BillingApiError ? cause.message : t('commercial.plus.subscribeError')
  } finally {
    mutating.value = false
  }
}

function startHomeOrderPolling() {
  stopHomeOrderPolling()
  homePollTimer = setInterval(() => {
    void pollHomeOrder()
  }, 2500)
}

function stopHomeOrderPolling() {
  if (homePollTimer) clearInterval(homePollTimer)
  homePollTimer = undefined
}

function onHomeCheckoutReturn() {
  if (document.visibilityState === 'visible' && homeActiveOrder.value && !isOrderSettled(homeActiveOrder.value)) {
    void pollHomeOrder()
  }
}

async function pollHomeOrder() {
  if (!api || !homeActiveOrder.value) return
  try {
    const updated = await api.getOrder(homeActiveOrder.value.orderId)
    homeActiveOrder.value = updated
    if (updated.fulfillment?.status === 'fulfilled' || (updated.status === 'completed' && !updated.intent)) {
      stopHomeOrderPolling()
      await refresh()
      closeHomeCheckout()
      message.value = t('commercial.plus.checkout.activated')
      showHomeActivatedLink.value = true
      error.value = false
    } else if (updated.fulfillment?.status === 'failed') {
      stopHomeOrderPolling()
      homeCheckoutError.value = true
      homeCheckoutMessage.value = t('commercial.plus.checkout.fulfillmentFailed')
      await refresh()
    } else if (updated.status === 'cancelled' || updated.status === 'failed') {
      stopHomeOrderPolling()
      homeCheckoutError.value = true
      homeCheckoutMessage.value = t('commercial.plus.checkout.paymentNotCompleted')
    }
  } catch {
    // Keep polling on transient network error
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
</script>

<style scoped>
.plus-portal { color: var(--xmcl-ink); margin: 0 auto; max-width: 1440px; padding: clamp(42px, 7vw, 96px) clamp(20px, 4vw, 56px) 112px; }
h1, h2, h3, p { margin: 0; }
.eyebrow { color: var(--xmcl-orange); font-size: 10px; font-weight: 850; letter-spacing: .13em; text-transform: uppercase; }
.plus-hero { align-items: end; display: grid; gap: 56px; grid-template-columns: minmax(0, 1fr) 280px; padding-bottom: clamp(56px, 7vw, 92px); }
.hero-copy h1 { font-size: clamp(48px, 7vw, 88px); letter-spacing: -.06em; line-height: .92; margin: 12px 0 22px; max-width: 950px; }
.project-boundary { border-left: 3px solid var(--xmcl-lime); color: var(--xmcl-muted); font-size: 13px; margin-top: 18px; padding-left: 12px; }
.hero-copy > p:not(.project-boundary) { color: var(--xmcl-muted); font-size: clamp(16px, 1.6vw, 20px); line-height: 1.55; max-width: 760px; }
.story-link { background: color-mix(in srgb, var(--xmcl-lime) 38%, transparent); border: 1px solid color-mix(in srgb, var(--xmcl-ink) 18%, transparent); border-radius: 999px; color: var(--xmcl-ink); display: inline-flex; font-size: 13px; font-weight: 850; margin-left: 8px; padding: 5px 11px; text-decoration: none; white-space: nowrap; }
.story-link::after { content: ' →'; margin-left: 4px; }
.story-link:hover { background: var(--xmcl-lime); border-color: var(--xmcl-ink); }
.hero-note { border-left: 2px solid var(--xmcl-lime); display: grid; gap: 9px; padding: 8px 0 8px 18px; }
.hero-note span { color: var(--xmcl-orange); font-size: 9px; font-weight: 850; letter-spacing: .11em; }
.hero-note strong { font-size: 18px; line-height: 1.3; }
.portal-feedback { margin-bottom: 20px; }
.portal-feedback .notice { align-items: center; display: flex; flex-wrap: wrap; gap: 12px; justify-content: space-between; }
.inline-dashboard-link { color: var(--xmcl-orange); font-weight: 850; text-decoration: none; white-space: nowrap; }
.inline-dashboard-link:hover { text-decoration: underline; }
.quick-access-bar {
  align-items: center;
  background: var(--xmcl-ink);
  border-radius: 14px;
  color: var(--xmcl-panel);
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  justify-content: space-between;
  margin-bottom: clamp(28px, 4vw, 40px);
  padding: 14px 20px;
}
.quick-access-bar.compact {
  background: var(--xmcl-panel);
  border: 1px solid var(--xmcl-line);
  color: var(--xmcl-ink);
  padding: 10px 16px;
}
.quick-access-chips {
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}
.status-chip {
  background: color-mix(in srgb, var(--xmcl-panel) 10%, transparent);
  border: 1px solid color-mix(in srgb, var(--xmcl-panel) 18%, transparent);
  border-radius: 999px;
  color: color-mix(in srgb, var(--xmcl-panel) 88%, transparent);
  font-size: 12px;
  padding: 5px 12px;
}
.status-chip strong { color: var(--xmcl-lime); font-weight: 850; }
.status-chip.warn strong { color: var(--xmcl-orange); }
.quick-access-cta {
  background: var(--xmcl-lime);
  border: 1px solid var(--xmcl-lime);
  border-radius: 8px;
  color: #17211f;
  font-size: 12px;
  font-weight: 850;
  padding: 8px 14px;
  text-decoration: none;
  white-space: nowrap;
}
.quick-access-note { color: var(--xmcl-muted); font-size: 12px; font-weight: 600; }
.quick-access-links { align-items: center; display: flex; flex-wrap: wrap; gap: 14px; }
.quick-access-links a { color: var(--xmcl-ink); font-size: 12px; font-weight: 800; text-decoration: none; }
.quick-access-links a:hover { color: var(--xmcl-orange); }
.catalog { display: grid; gap: 30px; margin-top: clamp(44px, 6vw, 72px); }
.section-intro { display: grid; gap: 9px; max-width: 720px; }
.section-intro h2, .shared-heading h2, .runtime-copy h2 { font-size: clamp(32px, 4vw, 52px); letter-spacing: -.045em; line-height: 1; }
.section-intro > p:last-child, .shared-heading > p:last-child, .runtime-copy > p:last-child { color: var(--xmcl-muted); line-height: 1.55; }
.plan-grid { display: grid; gap: 20px; grid-template-columns: repeat(2, minmax(0, 1fr)); }
.plan-card { background: var(--xmcl-panel); border: 1px solid var(--xmcl-line); border-radius: 16px; display: flex; flex-direction: column; gap: 16px; min-width: 0; padding: 28px; position: relative; }
.plan-card.recommended { border-color: var(--xmcl-ink); box-shadow: inset 0 4px 0 var(--xmcl-lime); }
.plan-card.selected { border-color: var(--xmcl-ink); box-shadow: inset 0 4px 0 var(--xmcl-orange); }
.plan-topline { align-items: center; display: flex; justify-content: space-between; min-height: 20px; }
.plan-topline > span { color: var(--xmcl-orange); font-size: 9px; font-weight: 850; letter-spacing: .1em; text-transform: uppercase; }
.plan-topline small { background: var(--xmcl-lime); border-radius: 999px; color: #17211f; font-size: 9px; font-weight: 850; padding: 4px 7px; }
.plan-topline .selected-badge { background: var(--xmcl-orange); color: white; }
.plan-topline .ending-badge { background: color-mix(in srgb, var(--xmcl-orange) 16%, var(--xmcl-panel)); color: var(--xmcl-orange); }
.plan-heading { display: grid; gap: 8px; }
.plan-card h3 { font-size: 26px; letter-spacing: -.035em; }
.audience-pill { background: color-mix(in srgb, var(--xmcl-ink) 7%, transparent); border: 1px solid color-mix(in srgb, var(--xmcl-ink) 12%, transparent); border-radius: 999px; color: var(--xmcl-ink); font-size: 11px; font-weight: 800; padding: 3px 10px; width: fit-content; }
.plan-description { color: var(--xmcl-muted); font-size: 13px; line-height: 1.5; min-height: 40px; }
.player-tier-selector { display: grid; gap: 8px; }
.player-tier-label { color: var(--xmcl-muted); font-size: 10px; font-weight: 850; letter-spacing: .08em; text-transform: uppercase; }
.player-tier-pills { display: grid; gap: 8px; grid-template-columns: repeat(3, minmax(0, 1fr)); }
.player-tier-pill {
  background: var(--xmcl-paper);
  border: 1px solid var(--xmcl-line);
  border-radius: 10px;
  color: var(--xmcl-ink);
  cursor: pointer;
  display: grid;
  gap: 3px;
  padding: 10px 8px;
  text-align: center;
  transition: border-color .15s ease, background-color .15s ease, box-shadow .15s ease;
}
.player-tier-pill:hover { border-color: color-mix(in srgb, var(--xmcl-ink) 45%, transparent); }
.player-tier-pill.selected {
  background: color-mix(in srgb, var(--xmcl-lime) 28%, var(--xmcl-paper));
  border-color: var(--xmcl-ink);
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--xmcl-lime) 45%, transparent);
}
.player-tier-pill strong { color: var(--xmcl-ink); font-size: 12px; font-weight: 850; line-height: 1.25; }
.player-tier-pill small { color: var(--xmcl-muted); font-size: 10px; font-weight: 600; line-height: 1.3; }
.value-callout { background: color-mix(in srgb, var(--xmcl-lime) 24%, transparent); border: 1px solid color-mix(in srgb, var(--xmcl-ink) 14%, transparent); border-radius: 12px; display: grid; gap: 4px; padding: 12px 14px; }
.value-primary { color: var(--xmcl-ink); font-size: 14px; font-weight: 850; letter-spacing: -.015em; line-height: 1.35; }
.value-savings { color: #247845; font-size: 11px; font-weight: 800; line-height: 1.35; }
.value-experience { color: var(--xmcl-muted); font-size: 11px; font-weight: 700; line-height: 1.35; }
.price-breakdown { display: grid; gap: 4px; }
.plan-price { align-items: baseline; display: flex; gap: 6px; }
.plan-price strong { font-size: 30px; letter-spacing: -.045em; }
.plan-price span { color: var(--xmcl-muted); font-size: 12px; }
.billing-caption { color: var(--xmcl-muted); font-size: 11px; font-weight: 650; line-height: 1.45; }
.billing-caption.metered { color: var(--xmcl-orange); }
.ai-included { align-items: start; display: flex; gap: 10px; margin-top: auto; }
.ai-included > span { align-items: center; background: color-mix(in srgb, var(--xmcl-orange) 12%, transparent); border-radius: 8px; color: var(--xmcl-orange); display: flex; flex: 0 0 30px; height: 30px; justify-content: center; }
.ai-included p { color: var(--xmcl-muted); font-size: 11px; line-height: 1.45; }
.ai-included strong { color: var(--xmcl-ink); display: block; font-size: 12px; }
.tech-summary { border-top: 1px solid var(--xmcl-line); color: var(--xmcl-muted); font-size: 11px; line-height: 1.4; padding-top: 12px; }
.plan-action { display: grid; }
.plan-action button, .plan-action a { text-align: center; width: 100%; }
.plan-action button.secondary { border-color: var(--xmcl-line); color: var(--xmcl-ink); }
.plan-state { color: var(--xmcl-muted); font-size: 11px; line-height: 1.45; }
.shared-experience { border-bottom: 1px solid var(--xmcl-line); border-top: 1px solid var(--xmcl-line); display: grid; gap: 64px; grid-template-columns: .8fr 1.2fr; margin-top: clamp(72px, 9vw, 120px); padding: clamp(52px, 7vw, 84px) 0; }
.shared-heading { display: grid; gap: 10px; }
.shared-features { display: grid; grid-template-columns: 1fr 1fr; }
.shared-features article { display: flex; gap: 18px; padding: 8px 28px; }
.shared-features article + article { border-left: 1px solid var(--xmcl-line); }
.shared-features article > span { color: var(--xmcl-orange); font-size: 10px; font-weight: 850; }
.shared-features h3 { font-size: 19px; margin-bottom: 8px; }
.shared-features p { color: var(--xmcl-muted); font-size: 13px; line-height: 1.55; }
.runtime-story { background: var(--xmcl-ink); border-radius: 20px; color: var(--xmcl-panel); display: grid; gap: 64px; grid-template-columns: .8fr 1.2fr; padding: clamp(32px, 5vw, 60px); }
.runtime-copy { display: grid; gap: 12px; }
.runtime-copy .eyebrow { color: var(--xmcl-panel); }
.runtime-copy > p:last-child { color: color-mix(in srgb, var(--xmcl-panel) 82%, transparent); font-size: 15px; line-height: 1.65; }
.runtime-story ol { display: grid; gap: 10px; list-style: none; margin: 0; padding: 0; }
.runtime-story li { align-items: start; background: color-mix(in srgb, var(--xmcl-panel) 7%, transparent); border: 1px solid color-mix(in srgb, var(--xmcl-panel) 13%, transparent); border-radius: 12px; display: grid; gap: 16px; grid-template-columns: 40px 1fr; padding: 18px; }
.runtime-story li > span { align-items: center; border: 1px solid color-mix(in srgb, var(--xmcl-panel) 42%, transparent); border-radius: 50%; color: var(--xmcl-panel); display: flex; font-size: 12px; font-weight: 750; height: 32px; justify-content: center; width: 32px; }
.runtime-story li strong { color: var(--xmcl-panel); font-size: 17px; }
.runtime-story li p { color: color-mix(in srgb, var(--xmcl-panel) 80%, transparent); font-size: 14px; line-height: 1.55; margin-top: 6px; }
.portal-notice, .notice { background: var(--xmcl-panel); border: 1px solid var(--xmcl-line); border-radius: 14px; padding: 24px; }
.sign-in { align-items: center; display: flex; gap: 20px; justify-content: space-between; }
.sign-in p { color: var(--xmcl-muted); margin-top: 4px; }
.sign-in a, .actions a, button { background: var(--xmcl-lime); border: 1px solid var(--xmcl-ink); border-radius: 8px; color: #17211f; cursor: pointer; font: inherit; font-size: 12px; font-weight: 800; padding: 10px 14px; text-decoration: none; }
.error { border-color: #bd3f2b; color: #bd3f2b; }
button.secondary { background: transparent; border-color: color-mix(in srgb, var(--xmcl-panel) 35%, transparent); color: var(--xmcl-panel); }
button:disabled { cursor: not-allowed; opacity: .55; }
.service-legal { border-top: 1px solid var(--xmcl-line); color: var(--xmcl-muted); display: flex; flex-wrap: wrap; font-size: 11px; gap: 14px; margin-top: 64px; padding-top: 18px; }
.service-legal a { color: var(--xmcl-ink); font-weight: 750; }
.billing-source-tag { color: var(--xmcl-muted); font-size: 11px; font-weight: 700; margin-bottom: 6px; }
.reactivate-row { align-items: center; display: flex; flex-wrap: wrap; gap: 10px; justify-content: space-between; width: 100%; }
.home-checkout-dialog {
  background: var(--xmcl-panel);
  border: 1px solid var(--xmcl-line);
  border-radius: 18px;
  color: var(--xmcl-ink);
  max-width: 520px;
  padding: 0;
  width: calc(100% - 32px);
}
.home-checkout-dialog::backdrop { background: color-mix(in srgb, var(--xmcl-ink) 64%, transparent); backdrop-filter: blur(3px); }
.home-checkout-dialog form { display: grid; gap: 16px; padding: 28px; position: relative; }
.home-checkout-dialog h2 { font-size: 22px; letter-spacing: -.03em; line-height: 1.25; margin: 0; padding-right: 36px; }
.home-checkout-dialog .dialog-close {
  align-items: center;
  background: transparent;
  border: 0;
  border-radius: 8px;
  color: var(--xmcl-muted);
  cursor: pointer;
  display: inline-flex;
  font-size: 22px;
  height: 32px;
  justify-content: center;
  line-height: 1;
  padding: 0;
  position: absolute;
  right: 16px;
  top: 16px;
  width: 32px;
}
.home-checkout-dialog .dialog-close:hover { background: color-mix(in srgb, var(--xmcl-ink) 8%, transparent); color: var(--xmcl-ink); }
.track-switcher { display: grid; gap: 10px; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); }
.track-option {
  background: var(--xmcl-paper);
  border: 1px solid var(--xmcl-line);
  border-radius: 12px;
  color: var(--xmcl-ink);
  display: grid;
  gap: 4px;
  padding: 14px;
  text-align: left;
}
.track-option.selected {
  background: color-mix(in srgb, var(--xmcl-lime) 20%, var(--xmcl-paper));
  border-color: var(--xmcl-ink);
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--xmcl-lime) 45%, transparent);
}
.track-option .track-price { font-size: 16px; font-weight: 850; }
.track-option small { color: var(--xmcl-muted); font-size: 11px; font-weight: 500; line-height: 1.4; }
.pass-options { display: grid; gap: 8px; grid-template-columns: repeat(3, minmax(0, 1fr)); }
.pass-chip {
  background: var(--xmcl-paper);
  border: 1px solid var(--xmcl-line);
  border-radius: 10px;
  color: var(--xmcl-ink);
  display: grid;
  gap: 2px;
  padding: 10px;
  text-align: center;
}
.pass-chip.selected {
  background: color-mix(in srgb, var(--xmcl-lime) 25%, var(--xmcl-paper));
  border-color: var(--xmcl-ink);
}
.order-link-box {
  align-items: center;
  background: var(--xmcl-paper);
  border: 1px solid var(--xmcl-line);
  border-radius: 10px;
  display: flex;
  font-size: 12px;
  gap: 12px;
  justify-content: space-between;
  padding: 10px 14px;
}
.order-link-box a { color: var(--xmcl-orange); font-weight: 800; text-decoration: none; }
.consent-checkbox {
  align-items: flex-start;
  color: var(--xmcl-muted);
  cursor: pointer;
  display: flex;
  font-size: 11px;
  gap: 8px;
  line-height: 1.45;
}
.consent-checkbox input { flex: 0 0 auto; margin-top: 2px; }
.consent-checkbox a { color: var(--xmcl-ink); font-weight: 700; }
.dialog-actions { display: grid; gap: 8px; }
.dialog-actions .wallet-btn { border-color: var(--xmcl-line); color: var(--xmcl-ink); }
@media (max-width: 860px) { .plus-hero, .shared-experience, .runtime-story, .plan-grid { grid-template-columns: 1fr; } .plus-hero { align-items: start; gap: 28px; } .hero-note { max-width: 420px; } .shared-experience, .runtime-story { gap: 36px; } .plan-description { min-height: 0; } }
@media (max-width: 600px) { .plus-portal { padding-inline: 16px; } .sign-in { align-items: stretch; flex-direction: column; } .plan-grid, .shared-features, .player-tier-pills { grid-template-columns: 1fr; } .shared-features article { padding: 18px 0; } .shared-features article + article { border-left: 0; border-top: 1px solid var(--xmcl-line); } .plan-card { padding: 22px; } }
</style>
