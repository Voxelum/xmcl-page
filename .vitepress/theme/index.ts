import 'uno.css'
import { EnhanceAppContext, useRouter } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import { useData } from 'vitepress'
import Doc from 'vitepress/dist/client/theme-default/components/VPDoc.vue'
import { defineComponent, h, provide, watchEffect } from 'vue'
import AppAuth from './components/AppAuth.vue'
import AppPrebuilds from './components/AppPrebuilds.vue'
import AppWelcomeModern from './components/AppWelcomeModern.vue'
import FeatureExplorer from './components/FeatureExplorer.vue'
import AuthorDetail from './components/BlogAuthorDetail.vue'
import Post from './components/BlogPost.vue'
import PostAuthor from './components/BlogPostAuthor.vue'
import PostDetail from './components/BlogPostDetail.vue'
import PostIcon from './components/BlogPostIcon.vue'
import Posts from './components/BlogPosts.vue'
import { i18n } from './modules/i18n'
import { MotionPlugin } from '@vueuse/motion'
import './styles/index.css'
import './styles/site.css'
import AppForgePicture from "./components/AppForgePicture.vue"
import AppFabricPicture from "./components/AppFabricPicture.vue"
import AppNeoForgePicture from "./components/AppNeoForgePicture.vue"
import QuiltIcon from "./components/QuiltIcon.vue"
import AppOptifinePicture from "./components/AppOptifinePicture.vue"
import AppLabymodPicture from "./components/AppLabymodPicture.vue"
import LogViewer from './components/LogViewer.vue'
import SceneLanding from './components/SceneLanding.vue'
import SiteFooter from './components/SiteFooter.vue'
import ImageZoomLightbox from './components/ImageZoomLightbox.vue'
import CommercialNavEntry from './components/CommercialNavEntry.vue'
import BlogTierCards from './components/BlogTierCards.vue'
import GuideFloatingSearch from './components/GuideFloatingSearch.vue'
import GuideDocFooter from './components/GuideDocFooter.vue'
import DocumentationHub from './components/DocumentationHub.vue'
import AsideLastUpdated from './components/AsideLastUpdated.vue'
import NavLanguageSelector from './components/NavLanguageSelector.vue'
import DedicatedServerFund from './components/commercialization/DedicatedServerFund.vue'

const supportedLocales = ['ar', 'be', 'bn', 'de', 'el', 'en', 'es-MX', 'es', 'fr-CA', 'fr', 'hi', 'hr', 'hu', 'it', 'jp', 'jv', 'kk', 'ko', 'lol', 'pl', 'pt', 'ro', 'ru', 'sl', 'tr', 'uk', 'vi', 'zh-TW', 'zh']

function resolveLocale(language: string) {
  const normalizedLanguage = language.trim().replace('_', '-')
  const exactLocale = supportedLocales.find((locale) => locale.toLowerCase() === normalizedLanguage.toLowerCase())
  if (exactLocale) return exactLocale

  const languageCode = normalizedLanguage.split('-')[0].toLowerCase()
  if (languageCode === 'ja') return 'jp'
  return supportedLocales.find((locale) => locale.toLowerCase() === languageCode)
}

function redirectRootToLocale() {
  if (window.location.pathname !== '/' && window.location.pathname !== '/index.html') return

  const languages = navigator.languages.length > 0 ? navigator.languages : [navigator.language]
  const locale = languages
    .map(resolveLocale)
    .find((resolvedLocale): resolvedLocale is string => Boolean(resolvedLocale)) ?? 'en'
  window.location.replace(`/${locale}/`)
}

export default {
  extends: DefaultTheme,
  Layout: defineComponent((props, { slots }) => {
    if (!import.meta.env.SSR) {
      redirectRootToLocale()
      const router = useRouter()
      const isLocalhost = Boolean(
        typeof window !== 'undefined' &&
        (window.location.hostname === 'localhost' ||
         window.location.hostname === '127.0.0.1' ||
         window.location.hostname === '::1' ||
         window.location.hostname.endsWith('.local') ||
         window.location.hostname.startsWith('staging.'))
      )
      const promise = (import.meta.env.DEV || isLocalhost)
        ? Promise.resolve(undefined)
        : import('@microsoft/applicationinsights-web').then(({ ApplicationInsights }) => {
            try {
              const appInsights = new ApplicationInsights({
                config: {
                  connectionString: 'InstrumentationKey=7a526b34-c173-43f6-9641-1e4c98863368;IngestionEndpoint=https://eastasia-0.in.applicationinsights.azure.com/',
                  disableCookiesUsage: true,
                  disableFetchTracking: true,
                  enableUnhandledPromiseRejectionTracking: false
                }
              })
              appInsights.loadAppInsights()
              router.onAfterRouteChanged = (to) => {
                try {
                  appInsights.trackPageView({ name: to })
                } catch {}
              }
              return appInsights
            } catch {
              return undefined
            }
          }).catch(() => undefined)
      const trackDownload = (platform: string, type: string) => {
        promise.then((app) => {
          app?.trackEvent({ name: 'download', properties: { platform, type } })
        })
      }
      provide('telemetry', trackDownload)

      const { lang } = useData()
      watchEffect(() => {
        document.cookie = `nf_lang=${lang.value}; expires=Mon, 1 Jan 2030 00:00:00 UTC; path=/`
      })
    }

    return () => [
      h(DefaultTheme.Layout, props, {
        'nav-bar-content-after': () => [h(NavLanguageSelector), h(CommercialNavEntry)],
        'layout-bottom': () => [h(SiteFooter), h(ImageZoomLightbox), h(GuideFloatingSearch)],
        'doc-after': () => h(GuideDocFooter),
        'aside-outline-after': () => h(AsideLastUpdated),
      }),
    ]
  }),
  enhanceApp({ app }: EnhanceAppContext) {
    app.use(i18n)
    app.use(MotionPlugin)
    app.component('Posts', Posts)
    app.component('Post', Post)
    app.component('PostDetail', PostDetail)
    app.component('PostIcon', PostIcon)
    app.component('PostAuthor', PostAuthor)
    app.component('AuthorDetail', AuthorDetail)
    app.component('BlogTierCards', BlogTierCards)
    app.component('welcome-modern', AppWelcomeModern)
    app.component('scene-landing', SceneLanding)
    app.component('SiteFooter', SiteFooter)
    app.component('FeatureExplorer', FeatureExplorer)
    app.component('prebuilds', AppPrebuilds)
    app.component('changelog', Doc)
    app.component('auth', AppAuth)
    app.component('AppForgePicture', AppForgePicture)
    app.component('AppFabricPicture', AppFabricPicture)
    app.component('AppNeoForgePicture', AppNeoForgePicture)
    app.component('QuiltIcon', QuiltIcon)
    app.component('AppOptifinePicture', AppOptifinePicture)
    app.component('AppLabymodPicture', AppLabymodPicture)
    app.component('LogViewer', LogViewer)
    app.component('DocumentationHub', DocumentationHub)
    app.component('DedicatedServerFund', DedicatedServerFund)
  },
}
