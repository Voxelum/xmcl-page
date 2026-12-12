<template>
  <div class="commercial-nav-entry">
    <AccountMenu v-if="isTogetherPath" />
    <TogetherButton v-else />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useData } from 'vitepress'
import AccountMenu from './AccountMenu.vue'
import TogetherButton from './TogetherButton.vue'

const { page } = useData()
const isTogetherPath = computed(() => page.value.relativePath.split('/').includes('together'))
</script>

<style scoped>
.commercial-nav-entry {
  display: inline-flex;
  align-items: center;
  flex-shrink: 0;
}
</style>
