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
      <UIButton class="color-sky" href="javascript:void(0)" :organized="organized"
        @click.prevent="openWinGet" text="WinGet CLI" :icon="'i-fa6-solid:terminal'" />
      <UIButton class="color-violet" :disabled="!artifacts.winDeskGap" :organized="organized" :href="artifacts.winDeskGap"
        @click="trackDownload('win32', 'deskgap')" :text="t('download-deskgap')" :icon="'i-fa6-solid:bolt'" />
      <UIButton class="color-violet" href="javascript:void(0)" :organized="organized"
        @click.prevent="isDeskGapModalOpen = true" :text="t('deskgap.infoBtn')" :icon="'i-fa6-solid:circle-info'" />
    </div>

    <CliModal :isOpen="isModalOpen" type="winget" @close="isModalOpen = false" />

    <Teleport to="body">
      <Transition name="deskgap-modal-fade">
        <div v-if="isDeskGapModalOpen" class="deskgap-modal-backdrop" @click.self="isDeskGapModalOpen = false">
          <div class="deskgap-modal-card" role="dialog" aria-modal="true">
            <div class="deskgap-modal-header">
              <div class="deskgap-modal-title-group">
                <span class="deskgap-badge">{{ t('deskgap.badge') }}</span>
                <h3 class="deskgap-modal-title">{{ t('deskgap.title') }}</h3>
              </div>
              <button type="button" class="deskgap-modal-close" @click="isDeskGapModalOpen = false" aria-label="Close">
                <div class="i-fa6-solid:xmark"></div>
              </button>
            </div>

            <p class="deskgap-modal-summary">{{ t('deskgap.summary') }}</p>

            <ul class="deskgap-modal-list">
              <li>{{ t('deskgap.diffSize') }}</li>
              <li>{{ t('deskgap.diffSigning') }}</li>
            </ul>

            <div class="deskgap-modal-footer">
              <a v-if="artifacts.winDeskGap" class="deskgap-modal-download" :href="artifacts.winDeskGap"
                @click="trackDownload('win32', 'deskgap')">
                <span class="i-fa6-solid:bolt"></span>
                <span>{{ t('download-deskgap') }}</span>
              </a>
              <button type="button" class="deskgap-modal-done" @click="isDeskGapModalOpen = false">
                {{ t('deskgap.close') }}
              </button>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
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
const isDeskGapModalOpen = ref(false)

function openWinGet() {
  trackDownload('win32', 'winget')
  isModalOpen.value = true
}
</script>

<style scoped>
.deskgap-modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 9999;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  background: rgba(10, 14, 12, 0.72);
  backdrop-filter: blur(6px);
}

.deskgap-modal-card {
  width: 100%;
  max-width: 520px;
  padding: 22px 24px;
  border-radius: 14px;
  background: #141b18;
  border: 1px solid rgba(139, 92, 246, 0.4);
  color: #edf3ed;
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.55);
}

html:not(.dark) .deskgap-modal-card {
  background: #ffffff;
  color: #17211f;
  border-color: rgba(109, 40, 217, 0.25);
}

.deskgap-modal-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 12px;
}

.deskgap-modal-title-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.deskgap-badge {
  align-self: flex-start;
  display: inline-block;
  padding: 2px 8px;
  border-radius: 4px;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  background: rgba(139, 92, 246, 0.2);
  border: 1px solid rgba(139, 92, 246, 0.45);
  color: #c4b5fd;
}

html:not(.dark) .deskgap-badge {
  color: #6d28d9;
}

.deskgap-modal-title {
  margin: 0;
  font-size: 16px;
  font-weight: 700;
  line-height: 1.35;
}

.deskgap-modal-close {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  border-radius: 8px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: transparent;
  color: inherit;
  cursor: pointer;
  flex-shrink: 0;
  opacity: 0.75;
  transition: opacity 0.15s ease, background 0.15s ease;
}

html:not(.dark) .deskgap-modal-close {
  border-color: rgba(0, 0, 0, 0.12);
}

.deskgap-modal-close:hover {
  opacity: 1;
  background: rgba(139, 92, 246, 0.15);
}

.deskgap-modal-summary {
  margin: 0 0 12px;
  font-size: 13.5px;
  line-height: 1.6;
  opacity: 0.9;
}

.deskgap-modal-list {
  margin: 0 0 18px;
  padding-left: 18px;
  font-size: 13px;
  line-height: 1.6;
  opacity: 0.85;
}

.deskgap-modal-list li {
  margin: 6px 0;
}

.deskgap-modal-footer {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 10px;
  padding-top: 14px;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}

html:not(.dark) .deskgap-modal-footer {
  border-top-color: rgba(0, 0, 0, 0.08);
}

.deskgap-modal-download {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 14px;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 700;
  text-decoration: none;
  background: #c9f85a;
  color: #17211f;
  transition: filter 0.15s ease;
}

.deskgap-modal-download:hover {
  filter: brightness(0.95);
}

.deskgap-modal-done {
  padding: 8px 16px;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 600;
  border: 1px solid rgba(255, 255, 255, 0.16);
  background: transparent;
  color: inherit;
  cursor: pointer;
}

html:not(.dark) .deskgap-modal-done {
  border-color: rgba(0, 0, 0, 0.16);
}

.deskgap-modal-done:hover {
  background: rgba(139, 92, 246, 0.12);
}

.deskgap-modal-fade-enter-active,
.deskgap-modal-fade-leave-active {
  transition: opacity 0.18s ease;
}

.deskgap-modal-fade-enter-from,
.deskgap-modal-fade-leave-to {
  opacity: 0;
}
</style>
