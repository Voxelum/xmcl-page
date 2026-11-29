<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { withBase } from 'vitepress'

interface Theme {
  id: string
  version: string
  name: string
  author: string
  description: string
  license: string
  tags: string[]
  previewUrl: string
  packageUrl: string
}

const themes = ref<Theme[]>([])
const status = ref<'loading' | 'ready' | 'unavailable'>('loading')
const tag = ref('')
const tags = computed(() => [...new Set(themes.value.flatMap(theme => theme.tags))].sort())
const visible = computed(() => themes.value.filter(theme => !tag.value || theme.tags.includes(tag.value)))
onMounted(async () => {
  try {
    const response = await fetch(withBase('/themes.json'))
    if (!response.ok) throw new Error('Registry unavailable')
    const registry = await response.json()
    if (registry.schemaVersion !== 1 || !Array.isArray(registry.themes)) throw new Error('Unknown registry format')
    themes.value = registry.themes
    status.value = 'ready'
  } catch {
    status.value = 'unavailable'
  }
})
</script>

<template>
  <p v-if="status === 'loading'" role="status">Loading themes…</p>
  <p v-else-if="status === 'unavailable'" role="status">The published theme catalog is unavailable on this build.</p>
  <p v-else-if="!themes.length">No community themes have been published yet.</p>
  <template v-else>
    <label>Filter by tag
      <select v-model="tag">
        <option value="">All tags</option>
        <option v-for="item in tags" :key="item">{{ item }}</option>
      </select>
    </label>
    <article v-for="theme in visible" :id="`${theme.id}@${theme.version}`" :key="`${theme.id}@${theme.version}`">
      <h2>{{ theme.name }} <small>{{ theme.version }}</small></h2>
      <p>By {{ theme.author }} · License: {{ theme.license }} · {{ theme.tags.join(', ') }}</p>
      <p>{{ theme.description }}</p>
      <img :src="withBase(theme.previewUrl)" :alt="`Screenshot of ${theme.name}`" loading="lazy">
      <p><a :href="withBase(theme.packageUrl)" :download="`${theme.id}-${theme.version}.xtheme`">Download .xtheme</a></p>
    </article>
  </template>
</template>

<style scoped>
select { margin-inline-start: .5em; border: 1px solid var(--vp-c-divider); padding: .25em; background: var(--vp-c-bg); }
article img { max-width: 100%; height: auto; }
</style>
