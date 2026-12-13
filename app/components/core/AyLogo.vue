<template>
  <svg class="ay-logo" viewBox="0 0 256 256" aria-hidden="true" focusable="false">
    <rect width="256" height="256" rx="58" class="ay-logo__bg" />
    <g :transform="`translate(0 ${shift})`">
      <path d="M66 178 Q78 96 128 56 Q178 96 190 178" class="ay-logo__a" />
    </g>
    <!-- Un seul élément corail par projet (système de logo Ay, ma-da/logo-systeme.html) -->
    <rect v-if="mark === 'portfolio'" x="110" y="128" width="36" height="36" rx="8" fill="none" class="ay-logo__mark" stroke-width="10" />
    <rect v-else-if="mark === 'aybar'" x="58" y="204" width="140" height="22" rx="11" class="ay-logo__fill" />
    <path
      v-else-if="mark === 'cintre'"
      transform="translate(0 12)"
      d="M128 62 V52 C128 40 120 34 120 26 C120 16 128 12 136 12 C144 12 150 18 150 26"
      fill="none"
      class="ay-logo__mark"
      stroke-width="16"
      stroke-linecap="round"
    />
    <g v-else-if="mark === 'lueur'" class="ay-logo__mark" stroke-width="13" stroke-linecap="round">
      <line x1="90" y1="65.6" x2="67.1" y2="58.2" />
      <line x1="104.5" y1="45.6" x2="90.4" y2="26.2" />
      <line x1="151.5" y1="45.6" x2="165.6" y2="26.2" />
      <line x1="166" y1="65.6" x2="188.9" y2="58.2" />
    </g>
  </svg>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { LogoMark } from '~/data/projects'

const props = defineProps<{ mark: LogoMark }>()

// Décalage vertical du A selon l'élément (socle : -14, cintre : +26, rayons : +22)
const shift = computed(() => ({ portfolio: 0, aybar: -14, cintre: 26, lueur: 22 })[props.mark])
</script>

<style scoped>
/* Clair : carré brun, A pêche. Sombre : carré crème, A brun (versions « -clair » de ma-da/logos). */
.ay-logo { --logo-bg: #2b1b14; --logo-a: #fbe2d3; display: block; flex: none; }
[data-theme='dark'] .ay-logo { --logo-bg: #fff6ef; --logo-a: #2b1b14; }
.ay-logo__bg { fill: var(--logo-bg); }
.ay-logo__a { fill: none; stroke: var(--logo-a); stroke-width: 38; stroke-linecap: round; stroke-linejoin: round; }
.ay-logo__mark { stroke: #ff6b45; }
.ay-logo__fill { fill: #ff6b45; }
</style>
