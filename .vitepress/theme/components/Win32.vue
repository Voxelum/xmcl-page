<template>
  <div win class="download-os-card windows">
    <div v-if="title" class="download-section-header">
      <div class="os-icon-wrapper windows">
        <div class="i-fa6-brands:windows"></div>
      </div>
      <h2 class="os-title">{{ t('downloadFor.windows') }}</h2>
    </div>
    <div class="download-buttons-flex" :class="{
      'w-full': organized,
      'justify-center': organized
    }">
      <UIButton class="color-cyan" :disabled="!artifacts.winWeb" :organized="organized" :href="artifacts.winWeb"
        @click="trackDownload('win32', 'appinstaller')" :text="t('download-appinstaller')"
        :icon="'i-fa6-solid:download'" />
      <UIButton class="color-emerald" :disabled="!artifacts.winAppx" :organized="organized"
        :href="artifacts.winAppx" @click="trackDownload('win32', 'appx')" :text="t('download-appx')"
        :icon="'i-fa6-brands:microsoft'" />
      <UIButton class="color-amber" :disabled="!artifacts.winZip" :organized="organized" :href="artifacts.winZip"
        @click="trackDownload('win32', 'zip64')" :text="t('download-zip') + ' (x64)'" :icon="'i-fa6-solid:file-zipper'" />
      <UIButton class="color-violet" :disabled="!artifacts.winDeskGap" :organized="organized" :href="artifacts.winDeskGap"
        @click="trackDownload('win32', 'deskgap')" :text="t('download-deskgap')" :icon="'i-fa6-solid:bolt'" />
      <UIButton class="color-sky" href="javascript:void(0)" :organized="organized"
        @click.prevent="openWinGet" text="WinGet CLI" :icon="'i-fa6-solid:terminal'" />
    </div>

    <div class="deskgap-note">
      <div class="deskgap-note-header">
        <span class="deskgap-badge">{{ t('deskgap.badge') }}</span>
        <strong>{{ t('deskgap.title') }}</strong>
      </div>
      <p class="deskgap-note-body">{{ t('deskgap.summary') }}</p>
      <ul class="deskgap-note-list">
        <li>{{ t('deskgap.diffSize') }}</li>
        <li>{{ t('deskgap.diffSigning') }}</li>
      </ul>
    </div>

    <CliModal :isOpen="isModalOpen" type="winget" @close="isModalOpen = false" />
  </div>
</template>

<script lang=ts setup>
import { inject, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import { useDownloads } from '../composables/useDownloads';
import UIButton from './UIButton.vue';
import CliModal from './CliModal.vue';

const { title, organized } = defineProps({ title: Boolean, organized: Boolean })

const artifacts = useDownloads()
const telemetry = inject<any>('telemetry', inject<any>('telemtry', { trackDownload: (category: string, action: string) => { } }))
const trackDownload = telemetry?.trackDownload || ((category: string, action: string) => { })
const { t } = useI18n({ useScope: 'global' })

const isModalOpen = ref(false)

function openWinGet() {
  trackDownload('win32', 'winget')
  isModalOpen.value = true
}
</script>

<style scoped>
.deskgap-note {
  margin-top: 14px;
  padding: 12px 14px;
  border-radius: 10px;
  border: 1px solid rgba(139, 92, 246, 0.35);
  background: rgba(139, 92, 246, 0.08);
  text-align: left;
  font-size: 12.5px;
  line-height: 1.55;
}

.deskgap-note-header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin-bottom: 6px;
}

.deskgap-badge {
  display: inline-block;
  padding: 2px 7px;
  border-radius: 4px;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  background: rgba(139, 92, 246, 0.22);
  border: 1px solid rgba(139, 92, 246, 0.45);
  color: #c4b5fd;
}

html:not(.dark) .deskgap-badge {
  color: #6d28d9;
}

.deskgap-note-body {
  margin: 0 0 6px;
  opacity: 0.9;
}

.deskgap-note-list {
  margin: 0;
  padding-left: 18px;
  opacity: 0.85;
}

.deskgap-note-list li {
  margin: 3px 0;
}
</style>
