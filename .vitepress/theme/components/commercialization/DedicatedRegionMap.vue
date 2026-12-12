<template>
  <section class="dedicated-region-map" :aria-label="t('commercial.dedicated.regionLabel')">
    <header class="map-header">
      <div class="map-header-left">
        <span class="map-globe" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="10" />
            <path d="M2 12h20" />
            <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
          </svg>
        </span>
        <span class="map-title">{{ t('commercial.dedicated.regionLabel') }}</span>
        <span v-if="selectedRegion" class="map-active-pill">{{ selectedRegion.regionName }}</span>
        <span class="map-hint">{{ t('commercial.dedicated.mapHint') }}</span>
      </div>

      <div class="map-header-right">
        <span v-if="isSelectedNearest && nearestRegion" class="map-nearest-indicator">
          <span class="indicator-dot" aria-hidden="true" />
          {{ t('commercial.dedicated.autoSelectedNearest') }}
        </span>
        <button
          v-else-if="nearestRegion"
          type="button"
          class="map-switch-nearest"
          @click="emit('select', nearestRegion.regionCode)"
        >
          {{ t('commercial.dedicated.switchToNearest', { region: nearestRegion.regionName }) }}
        </button>
      </div>
    </header>

    <div class="map-canvas">
      <div class="map-stage">
        <svg
          viewBox="0 0 1000 480"
          class="map-svg"
          role="img"
          :aria-label="t('commercial.dedicated.regionLabel')"
        >
          <defs>
            <radialGradient
              id="xmcl-portal-region-spotlight"
              gradientUnits="userSpaceOnUse"
              :cx="selectedCoord.x"
              :cy="selectedCoord.y"
              r="220"
            >
              <stop offset="0%" stop-color="var(--xmcl-orange)" stop-opacity="0.22" />
              <stop offset="50%" stop-color="var(--xmcl-orange)" stop-opacity="0.06" />
              <stop offset="100%" stop-color="var(--xmcl-orange)" stop-opacity="0" />
            </radialGradient>
          </defs>

          <!-- Latitude / Longitude Graticule -->
          <g class="map-graticule" stroke="currentColor" stroke-width="0.6" opacity="0.09" fill="none">
            <line x1="0" y1="68.6" x2="1000" y2="68.6" stroke-dasharray="3 5" />
            <line x1="0" y1="171.4" x2="1000" y2="171.4" stroke-dasharray="3 5" />
            <line x1="0" y1="274.3" x2="1000" y2="274.3" stroke-dasharray="4 4" opacity="1.5" />
            <line x1="0" y1="377.1" x2="1000" y2="377.1" stroke-dasharray="3 5" />
            <line x1="166.7" y1="0" x2="166.7" y2="480" stroke-dasharray="3 5" />
            <line x1="333.3" y1="0" x2="333.3" y2="480" stroke-dasharray="3 5" />
            <line x1="500" y1="0" x2="500" y2="480" stroke-dasharray="3 5" />
            <line x1="666.7" y1="0" x2="666.7" y2="480" stroke-dasharray="3 5" />
            <line x1="833.3" y1="0" x2="833.3" y2="480" stroke-dasharray="3 5" />
          </g>

          <!-- Ambient spotlight behind selected node -->
          <circle
            :cx="selectedCoord.x"
            :cy="selectedCoord.y"
            r="220"
            fill="url(#xmcl-portal-region-spotlight)"
            class="map-spotlight"
          />

          <!-- Natural Earth 110m Landmass Vector Path -->
          <path :d="WORLD_MAP_LAND_PATH" fill-rule="evenodd" class="map-continents" />

          <!-- Curved Global Mesh Arcs -->
          <g class="map-mesh-arcs" fill="none">
            <path
              v-for="arc in meshArcs"
              :key="arc.id"
              :d="arc.d"
              :class="['map-arc', { 'map-arc--active': arc.connectedToSelected }]"
            />
          </g>

          <!-- Interactive Region Beacons -->
          <g
            v-for="node in regionNodes"
            :key="node.region.regionCode"
            class="map-beacon"
            :class="{
              'map-beacon--selected': node.selected,
              'map-beacon--hovered': hoveredRegionCode === node.region.regionCode,
              'map-beacon--nearest': node.nearest,
            }"
            role="button"
            tabindex="0"
            :aria-label="`${node.region.regionName} (${formatMoney(node.region.currency, node.region.minHourlyMinor)}/hr)`"
            :aria-pressed="node.selected"
            @mouseenter="hoveredRegionCode = node.region.regionCode"
            @mouseleave="hoveredRegionCode = undefined"
            @focus="hoveredRegionCode = node.region.regionCode"
            @blur="hoveredRegionCode = undefined"
            @click="emit('select', node.region.regionCode)"
            @keydown.enter.prevent="emit('select', node.region.regionCode)"
            @keydown.space.prevent="emit('select', node.region.regionCode)"
          >
            <circle :cx="node.coord.x" :cy="node.coord.y" r="26" fill="transparent" />

            <template v-if="node.selected">
              <circle :cx="node.coord.x" :cy="node.coord.y" r="11" class="beacon-pulse beacon-pulse--outer" />
              <circle :cx="node.coord.x" :cy="node.coord.y" r="11" class="beacon-pulse beacon-pulse--inner" />
            </template>

            <circle
              v-else-if="node.nearest"
              :cx="node.coord.x"
              :cy="node.coord.y"
              r="12"
              class="beacon-nearest-halo"
            />

            <circle
              :cx="node.coord.x"
              :cy="node.coord.y"
              :r="node.selected ? 10 : 7"
              class="beacon-ring"
            />
            <circle
              :cx="node.coord.x"
              :cy="node.coord.y"
              :r="node.selected ? 5.2 : 4"
              class="beacon-core"
            />
          </g>
        </svg>

        <!-- Native-resolution HTML floating callout pill -->
        <div
          v-if="calloutNode"
          class="map-callout"
          :class="[`map-callout--${calloutNode.calloutSide}`, { 'map-callout--selected': calloutNode.selected }]"
          :style="{
            left: `${(calloutNode.coord.x / 1000) * 100}%`,
            top: `${(calloutNode.coord.y / 480) * 100}%`,
          }"
        >
          <span
            class="map-callout-dot"
            :class="{
              'map-callout-dot--selected': calloutNode.selected,
              'map-callout-dot--nearest': calloutNode.nearest && !calloutNode.selected,
            }"
          />
          <span class="map-callout-name">{{ calloutNode.region.regionName }}</span>
          <span class="map-callout-sep">·</span>
          <span class="map-callout-price">
            {{ t('commercial.dedicated.fromPerHour', { price: formatMoney(calloutNode.region.currency, calloutNode.region.minHourlyMinor) }) }}
          </span>
        </div>
      </div>
    </div>

    <!-- Compact 5-column quick-select region strip -->
    <div class="region-strip" role="tablist" :aria-label="t('commercial.dedicated.regionLabel')">
      <button
        v-for="region in regions"
        :key="region.regionCode"
        type="button"
        role="tab"
        class="region-chip"
        :class="{ 'region-chip--selected': region.regionCode === selectedRegionCode }"
        :aria-selected="region.regionCode === selectedRegionCode"
        @mouseenter="hoveredRegionCode = region.regionCode"
        @mouseleave="hoveredRegionCode = undefined"
        @click="emit('select', region.regionCode)"
      >
        <div class="region-chip-top">
          <span class="region-chip-name-wrap">
            <span
              class="region-chip-dot"
              :class="{
                'region-chip-dot--active': region.regionCode === selectedRegionCode,
                'region-chip-dot--nearest': region.regionCode === nearestRegionCode,
              }"
            />
            <span class="region-chip-name">{{ region.regionName }}</span>
          </span>
          <span v-if="region.regionCode === nearestRegionCode" class="region-chip-nearest">
            {{ t('commercial.dedicated.nearestBadge') }}
          </span>
        </div>
        <div class="region-chip-bottom">
          <span class="region-chip-group">{{ region.regionGroup || region.regionCode }}</span>
          <span class="region-chip-rate">
            {{ t('commercial.dedicated.fromPerHour', { price: formatMoney(region.currency, region.minHourlyMinor) }) }}
          </span>
        </div>
      </button>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { formatIsoMoney } from '../../lib/commercialization/billing'
import {
  getDedicatedRegionMapCoord,
  type DedicatedOfferRegionGroup,
} from '../../lib/commercialization/dedicatedRental'
import { WORLD_MAP_LAND_PATH } from '../../lib/commercialization/worldMapLandPath'

const props = defineProps<{
  regions: DedicatedOfferRegionGroup[]
  selectedRegionCode?: string
  nearestRegionCode?: string
}>()

const emit = defineEmits<{
  select: [regionCode: string]
}>()

const { locale, t } = useI18n()
const hoveredRegionCode = ref<string>()

function formatMoney(currency: string, amountMinor: number) {
  return formatIsoMoney({ currency, amountMinor }, locale.value)
}

const selectedRegion = computed(() =>
  props.regions.find((r) => r.regionCode === props.selectedRegionCode) || props.regions[0],
)

const nearestRegion = computed(() =>
  props.regions.find((r) => r.regionCode === props.nearestRegionCode),
)

const isSelectedNearest = computed(() =>
  Boolean(
    props.nearestRegionCode
    && props.selectedRegionCode
    && props.nearestRegionCode === props.selectedRegionCode,
  ),
)

const selectedCoord = computed(() => {
  const r = selectedRegion.value
  return getDedicatedRegionMapCoord(r?.regionCode || 'cn-taiwan-2', r?.continent)
})

const regionNodes = computed(() =>
  props.regions.map((region) => {
    const coord = getDedicatedRegionMapCoord(region.regionCode, region.continent)
    const selected = region.regionCode === props.selectedRegionCode
    const nearest = region.regionCode === props.nearestRegionCode
    const calloutSide = coord.x > 740
      ? 'left'
      : coord.y < 120
        ? 'bottom'
        : 'top'
    return { region, coord, selected, nearest, calloutSide }
  }),
)

const calloutNode = computed(() => {
  if (hoveredRegionCode.value) {
    const hovered = regionNodes.value.find((n) => n.region.regionCode === hoveredRegionCode.value)
    if (hovered) return hovered
  }
  return regionNodes.value.find((n) => n.selected)
})

const meshArcs = computed(() => {
  const nodes = regionNodes.value
  if (nodes.length < 2) return []

  const pairs: Array<[number, number]> = []
  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      const a = nodes[i]
      const b = nodes[j]
      if (Math.hypot(a.coord.x - b.coord.x, a.coord.y - b.coord.y) < 420) {
        pairs.push([i, j])
      }
    }
  }

  return pairs.map(([i, j]) => {
    const a = nodes[i]
    const b = nodes[j]
    const dist = Math.hypot(a.coord.x - b.coord.x, a.coord.y - b.coord.y)
    const mx = (a.coord.x + b.coord.x) / 2
    const my = (a.coord.y + b.coord.y) / 2 - Math.min(52, dist * 0.16)
    return {
      id: `${a.region.regionCode}--${b.region.regionCode}`,
      d: `M ${a.coord.x} ${a.coord.y} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${b.coord.x} ${b.coord.y}`,
      connectedToSelected: a.selected || b.selected,
    }
  })
})
</script>

<style scoped>
.dedicated-region-map {
  background: var(--xmcl-panel);
  border: 1px solid var(--xmcl-line);
  border-radius: 16px;
  color: var(--xmcl-ink);
  display: grid;
  gap: 12px;
  overflow: hidden;
  padding: 18px 20px 20px;
}

.map-header {
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 10px 16px;
  justify-content: space-between;
}

.map-header-left {
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  min-width: 0;
}

.map-globe {
  align-items: center;
  color: var(--xmcl-orange);
  display: inline-flex;
}

.map-title {
  font-size: 14px;
  font-weight: 800;
  letter-spacing: -.01em;
}

.map-active-pill {
  background: color-mix(in srgb, var(--xmcl-orange) 12%, transparent);
  border: 1px solid color-mix(in srgb, var(--xmcl-orange) 30%, transparent);
  border-radius: 999px;
  color: var(--xmcl-orange);
  font-size: 11px;
  font-weight: 800;
  padding: 2px 9px;
}

.map-hint {
  color: var(--xmcl-muted);
  font-size: 12px;
}

.map-header-right {
  align-items: center;
  display: flex;
  gap: 8px;
}

.map-nearest-indicator {
  align-items: center;
  background: color-mix(in srgb, var(--xmcl-lime) 30%, transparent);
  border: 1px solid color-mix(in srgb, var(--xmcl-ink) 16%, transparent);
  border-radius: 999px;
  color: var(--xmcl-ink);
  display: inline-flex;
  font-size: 11px;
  font-weight: 800;
  gap: 6px;
  padding: 4px 10px;
}

.indicator-dot {
  background: #2e9b57;
  border-radius: 50%;
  height: 7px;
  width: 7px;
}

.map-switch-nearest {
  background: transparent;
  border: 1px solid var(--xmcl-line);
  border-radius: 999px;
  color: var(--xmcl-ink);
  cursor: pointer;
  font: inherit;
  font-size: 11px;
  font-weight: 800;
  padding: 5px 12px;
  transition: border-color .16s ease, background-color .16s ease;
}

.map-switch-nearest:hover {
  background: color-mix(in srgb, var(--xmcl-lime) 26%, transparent);
  border-color: var(--xmcl-ink);
}

.map-canvas {
  padding: 2px 4px;
}

.map-stage {
  aspect-ratio: 1000 / 480;
  margin: 0 auto;
  max-width: 760px;
  position: relative;
  width: 100%;
}

.map-svg {
  display: block;
  height: 100%;
  user-select: none;
  width: 100%;
}

.map-continents {
  fill: color-mix(in srgb, var(--xmcl-ink) 13%, transparent);
  stroke: color-mix(in srgb, var(--xmcl-ink) 26%, transparent);
  stroke-linejoin: round;
  stroke-width: 0.75;
}

.map-spotlight {
  transition: cx .35s ease, cy .35s ease;
}

.map-arc {
  stroke: color-mix(in srgb, var(--xmcl-ink) 14%, transparent);
  stroke-dasharray: 3 4;
  stroke-width: 1;
  transition: stroke .25s ease;
}

.map-arc--active {
  stroke: color-mix(in srgb, var(--xmcl-orange) 48%, transparent);
  stroke-dasharray: 4 4;
  stroke-width: 1.4;
}

.map-beacon {
  cursor: pointer;
  outline: none;
}

.beacon-ring {
  fill: var(--xmcl-panel);
  stroke: color-mix(in srgb, var(--xmcl-ink) 52%, transparent);
  stroke-width: 1.7;
  transition: r .2s ease, stroke .2s ease, fill .2s ease;
}

.beacon-core {
  fill: color-mix(in srgb, var(--xmcl-ink) 80%, transparent);
  transition: r .2s ease, fill .2s ease;
}

.map-beacon:hover .beacon-ring,
.map-beacon:focus-visible .beacon-ring,
.map-beacon--hovered .beacon-ring {
  stroke: var(--xmcl-orange);
  stroke-width: 2.2;
}

.map-beacon:hover .beacon-core,
.map-beacon:focus-visible .beacon-core,
.map-beacon--hovered .beacon-core {
  fill: var(--xmcl-orange);
}

.map-beacon--selected .beacon-ring {
  fill: color-mix(in srgb, var(--xmcl-orange) 22%, var(--xmcl-panel));
  stroke: var(--xmcl-orange);
  stroke-width: 2.2;
}

.map-beacon--selected .beacon-core {
  fill: var(--xmcl-orange);
}

.beacon-nearest-halo {
  fill: color-mix(in srgb, #2e9b57 18%, transparent);
  stroke: color-mix(in srgb, #2e9b57 55%, transparent);
  stroke-width: 1.2;
}

.beacon-pulse {
  animation: portal-radar-pulse 2.4s cubic-bezier(0.2, 0.7, 0.2, 1) infinite;
  fill: none;
  stroke: var(--xmcl-orange);
  stroke-width: 1.8;
  transform-box: fill-box;
  transform-origin: center;
}

.beacon-pulse--inner {
  animation-delay: 1.2s;
}

@keyframes portal-radar-pulse {
  0% {
    opacity: .78;
    transform: scale(0.8);
  }
  100% {
    opacity: 0;
    transform: scale(2.8);
  }
}

.map-callout {
  align-items: center;
  backdrop-filter: blur(8px);
  background: color-mix(in srgb, var(--xmcl-panel) 94%, transparent);
  border: 1px solid var(--xmcl-line);
  border-radius: 999px;
  box-shadow: 0 6px 18px color-mix(in srgb, var(--xmcl-ink) 14%, transparent);
  color: var(--xmcl-ink);
  display: inline-flex;
  font-size: 12px;
  gap: 6px;
  line-height: 1.2;
  padding: 5px 11px;
  pointer-events: none;
  position: absolute;
  transition: left .2s ease, top .2s ease, border-color .2s ease;
  white-space: nowrap;
  z-index: 2;
}

.map-callout--selected {
  border-color: var(--xmcl-orange);
}

.map-callout--top {
  transform: translate(-50%, calc(-100% - 14px));
}

.map-callout--bottom {
  transform: translate(-50%, 14px);
}

.map-callout--left {
  transform: translate(calc(-100% - 14px), -50%);
}

.map-callout-dot {
  background: var(--xmcl-muted);
  border-radius: 999px;
  height: 7px;
  width: 7px;
}

.map-callout-dot--selected {
  background: var(--xmcl-orange);
}

.map-callout-dot--nearest {
  background: #2e9b57;
}

.map-callout-name {
  font-weight: 800;
}

.map-callout-sep {
  opacity: .45;
}

.map-callout-price {
  color: var(--xmcl-orange);
  font-weight: 800;
}

.region-strip {
  display: grid;
  gap: 8px;
  grid-template-columns: repeat(5, minmax(0, 1fr));
}

.region-chip {
  background: color-mix(in srgb, var(--xmcl-ink) 3%, transparent);
  border: 1px solid var(--xmcl-line);
  border-radius: 10px;
  color: var(--xmcl-ink);
  cursor: pointer;
  display: grid;
  font: inherit;
  gap: 6px;
  padding: 10px 12px;
  text-align: left;
  transition: border-color .16s ease, background-color .16s ease;
}

.region-chip:hover {
  background: color-mix(in srgb, var(--xmcl-lime) 18%, transparent);
  border-color: color-mix(in srgb, var(--xmcl-ink) 45%, transparent);
}

.region-chip--selected {
  background: color-mix(in srgb, var(--xmcl-lime) 26%, transparent);
  border-color: var(--xmcl-ink);
  box-shadow: inset 0 2px 0 var(--xmcl-orange);
}

.region-chip-top {
  align-items: center;
  display: flex;
  gap: 6px;
  justify-content: space-between;
  min-width: 0;
}

.region-chip-name-wrap {
  align-items: center;
  display: inline-flex;
  gap: 6px;
  min-width: 0;
}

.region-chip-dot {
  background: color-mix(in srgb, var(--xmcl-ink) 35%, transparent);
  border-radius: 50%;
  flex: 0 0 7px;
  height: 7px;
  width: 7px;
}

.region-chip-dot--nearest {
  background: #2e9b57;
}

.region-chip-dot--active {
  background: var(--xmcl-orange);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--xmcl-orange) 22%, transparent);
}

.region-chip-name {
  font-size: 12px;
  font-weight: 800;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.region-chip-nearest {
  background: color-mix(in srgb, #2e9b57 16%, transparent);
  border-radius: 999px;
  color: #1f7a42;
  flex: 0 0 auto;
  font-size: 9px;
  font-weight: 850;
  padding: 2px 6px;
}

.region-chip-bottom {
  align-items: center;
  color: var(--xmcl-muted);
  display: flex;
  font-size: 11px;
  gap: 6px;
  justify-content: space-between;
}

.region-chip-group {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.region-chip-rate {
  color: var(--xmcl-ink);
  flex: 0 0 auto;
  font-weight: 750;
}

@media (max-width: 1024px) {
  .region-strip {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  .dedicated-region-map {
    padding: 14px;
  }
  .map-hint {
    display: none;
  }
  .region-strip {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (prefers-reduced-motion: reduce) {
  .beacon-pulse {
    animation: none;
    opacity: .35;
  }
  .map-spotlight,
  .map-callout,
  .region-chip,
  .beacon-ring,
  .beacon-core {
    transition: none;
  }
}
</style>
