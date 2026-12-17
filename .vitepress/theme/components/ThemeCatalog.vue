<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { withBase } from 'vitepress'
import { useI18n } from 'vue-i18n'

interface Theme {
  id: string
  version: string
  name: string
  author: string
  description: string
  license?: string
  tags: string[]
  previewUrl: string
  previewUrls?: string[]
  packageUrl: string
  bytes?: number
  mediaTypes?: string[]
  hasCustomCss?: boolean
}

const DEFAULT_REGISTRY_URL = 'https://raw.githubusercontent.com/Voxelum/theme-xmcl/main/themes.json'
const REGISTRY_URL = import.meta.env.VITE_THEME_REGISTRY_URL || DEFAULT_REGISTRY_URL
const DOWNLOADS_API = import.meta.env.VITE_THEME_DOWNLOADS_API || '/api/theme-downloads'
const LOCAL_COUNTS_KEY = 'xmcl_theme_download_counts_v1'
const SUBMIT_URL = 'https://github.com/Voxelum/theme-xmcl/issues/new?template=theme-submission.yml'
const REPO_URL = 'https://github.com/Voxelum/theme-xmcl'

const { t, te } = useI18n()

const themes = ref<Theme[]>([])
const status = ref<'loading' | 'ready' | 'unavailable'>('loading')
const selectedTag = ref('')
const query = ref('')
const activePreviews = ref<Record<string, number>>({})
const downloading = ref<Record<string, boolean>>({})
const downloadCounts = ref<Record<string, number>>({})
const lightbox = ref<{ theme: Theme; index: number } | null>(null)

function tr(key: string, fallback: string, params?: Record<string, unknown>): string {
  return te(key) ? t(key, params || {}) : fallback
}

const tags = computed(() => [...new Set(themes.value.flatMap(theme => theme.tags))].sort())

const visible = computed(() => {
  const q = query.value.trim().toLowerCase()
  return themes.value.filter((theme) => {
    if (selectedTag.value && !theme.tags.includes(selectedTag.value)) return false
    if (!q) return true
    return (
      theme.name.toLowerCase().includes(q)
      || theme.author.toLowerCase().includes(q)
      || theme.description.toLowerCase().includes(q)
      || theme.tags.some(item => item.toLowerCase().includes(q))
    )
  })
})

function resolveAssetUrl(url: string): string {
  if (/^https?:\/\//i.test(url)) return url
  return withBase(url)
}

function getPreviewList(theme: Theme): string[] {
  const list = theme.previewUrls && theme.previewUrls.length ? theme.previewUrls : [theme.previewUrl]
  return list.map(resolveAssetUrl)
}

function getKey(theme: Theme): string {
  return `${theme.id}@${theme.version}`
}

function getActivePreviewIndex(theme: Theme): number {
  return activePreviews.value[getKey(theme)] || 0
}

function getActivePreview(theme: Theme): string {
  const list = getPreviewList(theme)
  return list[getActivePreviewIndex(theme)] || list[0]
}

function setActivePreview(theme: Theme, index: number) {
  activePreviews.value[getKey(theme)] = index
}

function openLightbox(theme: Theme) {
  lightbox.value = { theme, index: getActivePreviewIndex(theme) }
}

function closeLightbox() {
  lightbox.value = null
}

function stepLightbox(delta: number) {
  if (!lightbox.value) return
  const list = getPreviewList(lightbox.value.theme)
  const next = (lightbox.value.index + delta + list.length) % list.length
  lightbox.value = { theme: lightbox.value.theme, index: next }
}

function onKeydown(event: KeyboardEvent) {
  if (!lightbox.value) return
  if (event.key === 'Escape') closeLightbox()
  else if (event.key === 'ArrowRight') stepLightbox(1)
  else if (event.key === 'ArrowLeft') stepLightbox(-1)
}

function formatBytes(bytes?: number): string {
  if (!bytes || bytes <= 0) return ''
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`
}

function readLocalCounts(): Record<string, number> {
  try {
    const raw = localStorage.getItem(LOCAL_COUNTS_KEY)
    const parsed = raw ? JSON.parse(raw) : {}
    return parsed && typeof parsed === 'object' ? parsed : {}
  } catch {
    return {}
  }
}

function writeLocalCounts(counts: Record<string, number>) {
  try {
    localStorage.setItem(LOCAL_COUNTS_KEY, JSON.stringify(counts))
  } catch {
  }
}

function getDownloadCount(theme: Theme): number {
  return downloadCounts.value[getKey(theme)] || 0
}

async function loadDownloadCounts(list: Theme[]) {
  const local = readLocalCounts()
  const fallback: Record<string, number> = {}
  for (const theme of list) {
    const key = getKey(theme)
    fallback[key] = local[key] || 0
  }
  downloadCounts.value = fallback
  if (!list.length) return
  try {
    const ids = list.map(getKey).join(',')
    const response = await fetch(`${DOWNLOADS_API}?ids=${encodeURIComponent(ids)}`, { cache: 'no-store' })
    if (!response.ok) return
    const payload = await response.json()
    if (payload && payload.counts && typeof payload.counts === 'object') {
      const next: Record<string, number> = {}
      for (const theme of list) {
        const key = getKey(theme)
        next[key] = Number(payload.counts[key]) || 0
      }
      downloadCounts.value = next
      writeLocalCounts(next)
    }
  } catch {
  }
}

async function recordDownload(theme: Theme) {
  const key = getKey(theme)
  const optimistic = (downloadCounts.value[key] || 0) + 1
  downloadCounts.value = { ...downloadCounts.value, [key]: optimistic }
  writeLocalCounts(downloadCounts.value)
  try {
    const response = await fetch(DOWNLOADS_API, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ id: key }),
    })
    if (!response.ok) return
    const payload = await response.json()
    if (typeof payload?.count === 'number') {
      downloadCounts.value = {
        ...downloadCounts.value,
        [key]: payload.count,
      }
      writeLocalCounts(downloadCounts.value)
    }
  } catch {
  }
}

async function fetchRegistry(url: string): Promise<Theme[]> {
  const response = await fetch(url, { cache: 'no-cache' })
  if (!response.ok) throw new Error('Registry unavailable')
  const registry = await response.json()
  if (registry.schemaVersion !== 1 || !Array.isArray(registry.themes)) {
    throw new Error('Unknown registry format')
  }
  return registry.themes
}

async function downloadTheme(theme: Theme, format: 'xtheme' | 'zip' = 'xtheme') {
  const key = getKey(theme)
  const url = resolveAssetUrl(theme.packageUrl)
  const filename = `${theme.id}.${format}`
  downloading.value[key] = true
  recordDownload(theme)
  try {
    const response = await fetch(url)
    if (!response.ok) throw new Error('Download failed')
    const blob = await response.blob()
    const objectUrl = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = objectUrl
    link.download = filename
    document.body.appendChild(link)
    link.click()
    link.remove()
    URL.revokeObjectURL(objectUrl)
  } catch {
    window.open(url, '_blank', 'noopener,noreferrer')
  } finally {
    downloading.value[key] = false
  }
}

onMounted(async () => {
  window.addEventListener('keydown', onKeydown)
  try {
    themes.value = await fetchRegistry(REGISTRY_URL)
    status.value = 'ready'
    loadDownloadCounts(themes.value)
  } catch {
    try {
      themes.value = await fetchRegistry(withBase('/themes.json'))
      status.value = 'ready'
      loadDownloadCounts(themes.value)
    } catch {
      status.value = 'unavailable'
    }
  }
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
})
</script>

<template>
  <div class="theme-explorer">
    <header class="theme-explorer-hero">
      <span class="theme-explorer-kicker">{{ tr('themes.kicker', 'COMMUNITY GALLERY') }} · VOXELUM/THEME-XMCL</span>
      <h1>{{ tr('themes.title', 'Community Themes') }}</h1>
      <p>
        {{ tr('themes.subtitle', 'Browse custom palettes, animated backgrounds, ambient music, and CSS styles made for XMCL. Download an .xtheme package and import it from launcher theme settings.') }}
      </p>

      <div class="theme-explorer-actions">
        <a :href="SUBMIT_URL" target="_blank" rel="noopener noreferrer" class="theme-action-primary">
          <span>{{ tr('themes.submit', 'Submit a Theme') }}</span>
          <span aria-hidden="true">+</span>
        </a>
        <a :href="REPO_URL" target="_blank" rel="noopener noreferrer" class="theme-action-secondary">
          <span>{{ tr('themes.repository', 'Theme Repository') }}</span>
          <span aria-hidden="true">↗</span>
        </a>
      </div>

      <nav v-if="status === 'ready' && themes.length" class="theme-explorer-tags" :aria-label="tr('themes.filterByTag', 'Filter by tag')">
        <button
          type="button"
          :class="{ active: selectedTag === '' }"
          @click="selectedTag = ''"
        >
          <span>{{ tr('themes.allThemes', 'All Themes') }}</span>
          <small>{{ themes.length }}</small>
        </button>
        <button
          v-for="item in tags"
          :key="item"
          type="button"
          :class="{ active: selectedTag === item }"
          @click="selectedTag = selectedTag === item ? '' : item"
        >
          <span>{{ item }}</span>
          <small>{{ themes.filter(entry => entry.tags.includes(item)).length }}</small>
        </button>
      </nav>
    </header>

    <main class="theme-explorer-content">
      <div v-if="status === 'loading'" class="theme-state" role="status">
        <span>{{ tr('themes.loading', 'Loading themes…') }}</span>
      </div>

      <div v-else-if="status === 'unavailable'" class="theme-state" role="status">
        <span>{{ tr('themes.unavailable', 'The community theme catalog is temporarily unavailable.') }}</span>
      </div>

      <div v-else-if="!themes.length" class="theme-state">
        <span>{{ tr('themes.empty', 'No community themes have been published yet.') }}</span>
      </div>

      <template v-else>
        <div class="theme-explorer-toolbar">
          <label class="theme-explorer-search">
            <span class="i-fa6-solid:magnifying-glass" aria-hidden="true" />
            <input
              v-model="query"
              type="search"
              :placeholder="tr('themes.searchPlaceholder', 'Search themes by name, author, or tag…')"
              :aria-label="tr('themes.searchPlaceholder', 'Search themes')"
            >
          </label>
          <span>{{ tr('themes.inView', `${visible.length} themes in view`, { count: visible.length }) }}</span>
        </div>

        <div v-if="!visible.length" class="theme-state">
          <span>{{ tr('themes.noMatch', 'No themes match your filter.') }}</span>
        </div>

        <section v-else class="theme-grid" :aria-label="tr('themes.title', 'Community Themes')">
          <article
            v-for="(theme, idx) in visible"
            :id="getKey(theme)"
            :key="getKey(theme)"
            class="theme-card"
          >
            <div class="theme-card-media">
              <button
                type="button"
                class="theme-card-preview-btn"
                :aria-label="`${theme.name}`"
                @click="openLightbox(theme)"
              >
                <span class="theme-card-index">{{ String(idx + 1).padStart(2, '0') }}</span>
                <img
                  class="theme-card-image"
                  :src="getActivePreview(theme)"
                  :alt="theme.name"
                  loading="lazy"
                >
                <span class="theme-card-zoom" aria-hidden="true">{{ tr('themes.zoom', 'ZOOM') }} ↗</span>
              </button>

              <div v-if="getPreviewList(theme).length > 1" class="theme-card-thumbs">
                <button
                  v-for="(src, thumbIdx) in getPreviewList(theme)"
                  :key="src"
                  type="button"
                  :class="{ active: getActivePreviewIndex(theme) === thumbIdx }"
                  @click="setActivePreview(theme, thumbIdx)"
                >
                  <img :src="src" :alt="`${theme.name} ${thumbIdx + 1}`" loading="lazy">
                </button>
              </div>
            </div>

            <div class="theme-card-body">
              <div class="theme-card-meta">
                <span>{{ theme.author }}</span>
                <span v-if="theme.bytes">{{ formatBytes(theme.bytes) }}</span>
              </div>

              <h2>{{ theme.name }}</h2>
              <p class="theme-card-desc">{{ theme.description }}</p>

              <div class="theme-card-stats">
                <span class="theme-downloads-count">
                  <span aria-hidden="true">↓</span>
                  {{ tr('themes.downloadsCount', `${getDownloadCount(theme)} downloads`, { count: getDownloadCount(theme) }) }}
                </span>
              </div>

              <div class="theme-card-chips">
                <span v-for="item in theme.tags" :key="item" class="theme-chip">{{ item }}</span>
                <span v-for="m in (theme.mediaTypes || [])" :key="m" class="theme-chip accent">{{ m }}</span>
                <span v-if="theme.hasCustomCss" class="theme-chip accent">css</span>
              </div>

              <div class="theme-download-row">
                <button
                  type="button"
                  class="theme-download-btn"
                  :disabled="downloading[getKey(theme)]"
                  @click="downloadTheme(theme, 'xtheme')"
                >
                  <span>{{ downloading[getKey(theme)] ? tr('themes.downloading', 'Downloading…') : tr('themes.download', 'Download .xtheme') }}</span>
                  <span aria-hidden="true">↓</span>
                </button>
                <button
                  type="button"
                  class="theme-download-zip-btn"
                  :disabled="downloading[getKey(theme)]"
                  :title="tr('themes.downloadZip', 'Download .zip')"
                  @click="downloadTheme(theme, 'zip')"
                >
                  <span>.ZIP</span>
                  <span aria-hidden="true">↓</span>
                </button>
              </div>
            </div>
          </article>
        </section>
      </template>
    </main>

    <Teleport to="body">
      <div v-if="lightbox" class="theme-lightbox" @click.self="closeLightbox">
        <div class="theme-lightbox-dialog" role="dialog" aria-modal="true" :aria-label="lightbox.theme.name">
          <div class="theme-lightbox-bar">
            <span>{{ lightbox.theme.name }} · {{ lightbox.index + 1 }} / {{ getPreviewList(lightbox.theme).length }}</span>
            <button type="button" :aria-label="tr('themes.close', 'Close')" @click="closeLightbox">{{ tr('themes.close', 'Close') }} ×</button>
          </div>
          <img
            class="theme-lightbox-img"
            :src="getPreviewList(lightbox.theme)[lightbox.index]"
            :alt="`${lightbox.theme.name} ${lightbox.index + 1}`"
          >
          <div v-if="getPreviewList(lightbox.theme).length > 1" class="theme-lightbox-nav">
            <button type="button" @click="stepLightbox(-1)">← {{ tr('themes.prev', 'Prev') }}</button>
            <button type="button" @click="stepLightbox(1)">{{ tr('themes.next', 'Next') }} →</button>
          </div>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<style scoped>
.theme-explorer {
  --theme-ink: var(--xmcl-ink, #17211f);
  --theme-muted: var(--xmcl-muted, #64706c);
  --theme-paper: var(--xmcl-paper, #f4f5ef);
  --theme-panel: var(--xmcl-panel, #ffffff);
  --theme-soft: var(--xmcl-soft, #e9ece4);
  --theme-line: var(--xmcl-line, #d8ded7);
  --theme-lime: var(--xmcl-lime, #c9f85a);
  --theme-orange: var(--xmcl-orange, #e45e42);
  color: var(--theme-ink);
  margin: 0 auto;
  max-width: 1800px;
  padding: 72px clamp(20px, 5vw, 96px) 140px;
}

.theme-explorer-hero {
  border-bottom: 1px solid var(--theme-line);
  margin: 0 auto;
  max-width: 1680px;
  padding-bottom: 48px;
}

.theme-explorer-kicker {
  color: var(--theme-orange);
  display: block;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.14em;
  margin-bottom: 18px;
  text-transform: uppercase;
}

.theme-explorer h1 {
  color: var(--theme-ink);
  font-size: clamp(40px, 7vw, 88px);
  font-weight: 800;
  letter-spacing: -0.06em;
  line-height: 0.95;
  margin: 0;
  max-width: 820px;
}

.theme-explorer-hero p {
  color: var(--theme-muted);
  font-size: 17px;
  line-height: 1.7;
  margin: 24px 0 0;
  max-width: 680px;
}

.theme-explorer-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 32px;
}

.theme-action-primary,
.theme-action-secondary {
  align-items: center;
  display: inline-flex;
  font-size: 12px;
  font-weight: 700;
  gap: 10px;
  letter-spacing: 0.08em;
  padding: 13px 20px;
  text-decoration: none;
  text-transform: uppercase;
  transition: transform 180ms ease, background 180ms ease, border-color 180ms ease, color 180ms ease;
}

.theme-action-primary {
  background: var(--theme-lime);
  border: 1px solid var(--theme-ink);
  color: #17211f;
}

.theme-action-primary:hover {
  transform: translateY(-2px);
}

.theme-action-secondary {
  background: transparent;
  border: 1px solid var(--theme-line);
  color: var(--theme-ink);
}

.theme-action-secondary:hover {
  border-color: var(--theme-orange);
  color: var(--theme-orange);
  transform: translateY(-2px);
}

.theme-explorer-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 32px;
}

.theme-explorer-tags button {
  background: transparent;
  border: 1px solid var(--theme-line);
  color: var(--theme-muted);
  cursor: pointer;
  display: inline-flex;
  font: inherit;
  font-size: 12px;
  font-weight: 700;
  gap: 10px;
  letter-spacing: 0.04em;
  padding: 10px 14px;
  text-transform: uppercase;
  transition: background 160ms ease, border-color 160ms ease, color 160ms ease;
}

.theme-explorer-tags button:hover,
.theme-explorer-tags button.active {
  background: var(--theme-lime);
  border-color: var(--theme-ink);
  color: #17211f;
}

.theme-explorer-tags small {
  opacity: 0.65;
}

.theme-explorer-content {
  margin: 0 auto;
  max-width: 1680px;
  padding-top: 34px;
}

.theme-explorer-toolbar {
  align-items: center;
  display: flex;
  gap: 18px;
  justify-content: space-between;
  margin-bottom: 32px;
}

.theme-explorer-toolbar > span {
  color: var(--theme-muted);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.theme-explorer-search {
  align-items: center;
  border: 1px solid var(--theme-line);
  display: flex;
  gap: 10px;
  max-width: 440px;
  padding: 11px 14px;
  width: 100%;
}

.theme-explorer-search span {
  color: var(--theme-orange);
}

.theme-explorer-search input {
  background: transparent;
  border: 0;
  color: var(--theme-ink);
  font: inherit;
  min-width: 0;
  outline: 0;
  width: 100%;
}

.theme-state {
  border: 1px solid var(--theme-line);
  color: var(--theme-muted);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.12em;
  padding: 64px 24px;
  text-align: center;
  text-transform: uppercase;
}

.theme-grid {
  display: grid;
  gap: 36px 28px;
  grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
}

.theme-card {
  background: var(--theme-panel);
  border: 1px solid var(--theme-line);
  display: flex;
  flex-direction: column;
  transition: transform 200ms ease, border-color 200ms ease, box-shadow 200ms ease;
}

.theme-card:hover {
  border-color: var(--theme-ink);
  box-shadow: 10px 10px 0 var(--theme-orange);
  transform: translate(-3px, -3px);
}

.theme-card-media {
  background: #141a18;
  border-bottom: 1px solid var(--theme-line);
}

.theme-card-preview-btn {
  aspect-ratio: 16 / 9;
  background: transparent;
  border: 0;
  cursor: zoom-in;
  display: block;
  overflow: hidden;
  padding: 0;
  position: relative;
  width: 100%;
}

.theme-card-index {
  color: var(--theme-lime);
  font-size: 11px;
  font-weight: 700;
  left: 14px;
  letter-spacing: 0.14em;
  position: absolute;
  text-shadow: 1px 1px 0 #17211f;
  top: 12px;
  z-index: 1;
}

.theme-card-zoom {
  background: rgba(23, 33, 31, 0.85);
  border: 1px solid var(--theme-line);
  bottom: 10px;
  color: var(--theme-lime);
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.12em;
  opacity: 0;
  padding: 4px 8px;
  position: absolute;
  right: 10px;
  transition: opacity 180ms ease;
}

.theme-card-preview-btn:hover .theme-card-zoom {
  opacity: 1;
}

.theme-card-image {
  display: block;
  height: 100%;
  object-fit: cover;
  transition: transform 300ms ease;
  width: 100%;
}

.theme-card:hover .theme-card-image {
  transform: scale(1.025);
}

.theme-card-thumbs {
  background: var(--theme-paper);
  border-top: 1px solid var(--theme-line);
  display: flex;
  gap: 6px;
  padding: 8px 10px;
}

.theme-card-thumbs button {
  background: transparent;
  border: 2px solid transparent;
  cursor: pointer;
  height: 36px;
  opacity: 0.65;
  overflow: hidden;
  padding: 0;
  transition: opacity 150ms ease, border-color 150ms ease;
  width: 64px;
}

.theme-card-thumbs button:hover,
.theme-card-thumbs button.active {
  opacity: 1;
}

.theme-card-thumbs button.active {
  border-color: var(--theme-lime);
}

.theme-card-thumbs button img {
  display: block;
  height: 100%;
  object-fit: cover;
  width: 100%;
}

.theme-card-body {
  display: flex;
  flex: 1;
  flex-direction: column;
  padding: 20px 22px 22px;
}

.theme-card-meta {
  color: var(--theme-orange);
  display: flex;
  font-size: 10px;
  font-weight: 700;
  justify-content: space-between;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.theme-card-meta span:last-child {
  color: var(--theme-muted);
}

.theme-card h2 {
  color: var(--theme-ink);
  font-size: 24px;
  font-weight: 700;
  letter-spacing: -0.04em;
  line-height: 1.05;
  margin: 14px 0 0;
}

.theme-card-desc {
  color: var(--theme-muted);
  flex: 1;
  font-size: 14px;
  line-height: 1.6;
  margin: 10px 0 14px;
}

.theme-card-stats {
  margin-bottom: 14px;
}

.theme-downloads-count {
  align-items: center;
  color: var(--theme-muted);
  display: inline-flex;
  font-size: 11px;
  font-weight: 700;
  gap: 6px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.theme-downloads-count span {
  color: var(--theme-lime);
}

html:not(.dark) .theme-downloads-count span {
  color: var(--theme-orange);
}

.theme-card-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 18px;
}

.theme-chip {
  border: 1px solid var(--theme-line);
  color: var(--theme-muted);
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.1em;
  padding: 4px 8px;
  text-transform: uppercase;
}

.theme-chip.accent {
  border-color: var(--theme-orange);
  color: var(--theme-orange);
}

.theme-download-row {
  display: flex;
  gap: 8px;
  width: 100%;
}

.theme-download-btn {
  align-items: center;
  background: var(--theme-lime);
  border: 1px solid var(--theme-ink);
  color: #17211f;
  cursor: pointer;
  display: inline-flex;
  flex: 1;
  font: inherit;
  font-size: 12px;
  font-weight: 700;
  justify-content: space-between;
  letter-spacing: 0.08em;
  padding: 12px 16px;
  text-transform: uppercase;
  transition: background 160ms ease, color 160ms ease, border-color 160ms ease;
}

.theme-download-zip-btn {
  align-items: center;
  background: transparent;
  border: 1px solid var(--theme-line);
  color: var(--theme-ink);
  cursor: pointer;
  display: inline-flex;
  font: inherit;
  font-size: 12px;
  font-weight: 700;
  gap: 6px;
  letter-spacing: 0.08em;
  padding: 12px 14px;
  text-transform: uppercase;
  transition: background 160ms ease, color 160ms ease, border-color 160ms ease;
}

.theme-download-zip-btn:hover:not(:disabled) {
  border-color: var(--theme-orange);
  color: var(--theme-orange);
}

.theme-download-zip-btn:disabled {
  cursor: wait;
  opacity: 0.6;
}

.theme-download-btn:hover:not(:disabled) {
  background: #17211f;
  border-color: var(--theme-lime);
  color: var(--theme-lime);
}

.theme-download-btn:disabled {
  cursor: wait;
  opacity: 0.6;
}

.theme-lightbox {
  align-items: center;
  background: rgba(12, 16, 15, 0.9);
  display: flex;
  inset: 0;
  justify-content: center;
  padding: 24px;
  position: fixed;
  z-index: 9999;
}

.theme-lightbox-dialog {
  display: flex;
  flex-direction: column;
  gap: 12px;
  max-height: 92vh;
  max-width: min(1280px, 94vw);
}

.theme-lightbox-bar {
  align-items: center;
  color: #f4f5ef;
  display: flex;
  font-size: 11px;
  font-weight: 700;
  justify-content: space-between;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.theme-lightbox-bar button,
.theme-lightbox-nav button {
  background: transparent;
  border: 1px solid rgba(244, 245, 239, 0.3);
  color: #f4f5ef;
  cursor: pointer;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.1em;
  padding: 6px 12px;
  text-transform: uppercase;
}

.theme-lightbox-bar button:hover,
.theme-lightbox-nav button:hover {
  background: #c9f85a;
  border-color: #c9f85a;
  color: #17211f;
}

.theme-lightbox-img {
  border: 1px solid rgba(244, 245, 239, 0.2);
  max-height: 80vh;
  max-width: 100%;
  object-fit: contain;
}

.theme-lightbox-nav {
  display: flex;
  gap: 10px;
  justify-content: center;
}

@media (max-width: 760px) {
  .theme-explorer {
    padding: 36px 16px 88px;
  }

  .theme-explorer h1 {
    font-size: 44px;
  }

  .theme-explorer-toolbar {
    align-items: stretch;
    flex-direction: column;
  }

  .theme-grid {
    grid-template-columns: 1fr;
  }
}
</style>
