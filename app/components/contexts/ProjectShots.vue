<template>
  <div
    class="shots"
    :class="[`shots--${project.layout}`, `shots--${size}`]"
    role="group"
    :tabindex="scrolls ? 0 : undefined"
    :aria-label="`${project.title} : ${t('projects.gallery')}`"
  >
    <figure
      v-for="(shot, index) in visible"
      :key="shot.src"
      class="shot"
      :style="project.layout === 'panels' ? { flexBasis: `${shot.width / 2}px` } : undefined"
    >
      <img
        :src="asset(shot.src)"
        :width="shot.width"
        :height="shot.height"
        :alt="alts[index] || ''"
        :class="{ 'theme-light-only': shot.dark }"
        loading="lazy"
        decoding="async"
      />
      <img
        v-if="shot.dark"
        :src="asset(shot.dark)"
        :width="shot.width"
        :height="shot.height"
        :alt="alts[index] || ''"
        class="theme-dark-only"
        loading="lazy"
        decoding="async"
      />
    </figure>
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import type { Project } from '~/data/projects'

const props = withDefaults(defineProps<{ project: Project; limit?: number; size?: 'home' | 'detail' }>(), {
  limit: undefined,
  size: 'home'
})

const { t, tm, rt } = useI18n()
const asset = usePublicAsset()

// Sous 900 px, panneaux et téléphones défilent : la zone doit alors être joignable au clavier.
const narrow = ref(false)
let query: MediaQueryList | undefined
const onChange = () => { narrow.value = !!query?.matches }
onMounted(() => {
  query = window.matchMedia('(max-width: 900px)')
  onChange()
  query.addEventListener('change', onChange)
})
onBeforeUnmount(() => query?.removeEventListener('change', onChange))
const scrolls = computed(() => narrow.value && props.project.layout !== 'windows')

const visible = computed(() => props.project.shots.slice(0, props.limit))
const alts = computed(() =>
  (tm(`projects.items.${props.project.slug}.shots`) as unknown[]).map((item) => rt(item as never))
)
</script>

<style scoped>
.shots { border-radius: var(--r-win); background: var(--sunk); }
.shots:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
.shot img { width: 100%; height: auto; }

/* AyBar : panneaux flottants posés sur le bureau, alignés en bas comme au-dessus de la barre */
.shots--panels {
  display: flex;
  align-items: flex-end;
  justify-content: center;
  gap: var(--s-4);
  padding: var(--s-6) var(--s-5) var(--s-5);
}
/* Largeur réelle du panneau (capture @2x), réduite en proportion si la place manque */
.shots--panels .shot { flex-grow: 0; flex-shrink: 1; min-width: 0; }
.shots--panels.shots--detail { flex-wrap: wrap; align-items: flex-end; }
.shots--panels.shots--detail .shot { flex-shrink: 0; max-width: 100%; }

/* Lueur : fenêtres de l'app, une grande et deux petites */
.shots--windows {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--s-4);
  padding: var(--s-5);
}
.shots--windows .shot:first-child { grid-column: 1 / -1; }
.shots--windows img { border-radius: var(--r-card); box-shadow: var(--shadow-2); }
[data-theme='dark'] .shots--windows img { box-shadow: 0 0 0 1px var(--line); }

/* Cintré : écrans de téléphone côte à côte */
.shots--phones {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: var(--s-5);
  padding: var(--s-6);
}
.shots--phones img {
  border-radius: 22px;
  box-shadow: var(--shadow-3);
}
[data-theme='dark'] .shots--phones img { box-shadow: 0 0 0 1px var(--line); }
.shots--phones.shots--home .shot:nth-child(even) { transform: translateY(var(--s-6)); }
.shots--phones.shots--home { padding-bottom: calc(var(--s-6) * 2); }

@media (max-width: 900px) {
  /* Sur tablette et téléphone, on fait défiler les captures plutôt que de les écraser */
  .shots--panels,
  .shots--phones {
    display: flex;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    justify-content: flex-start;
    align-items: flex-end;
    padding: var(--s-5) var(--s-4);
    scrollbar-width: thin;
  }
  .shots--panels .shot { flex: 0 0 min(340px, 78%) !important; scroll-snap-align: center; }
  .shots--phones .shot { flex: 0 0 min(250px, 62%); scroll-snap-align: center; }
  .shots--phones.shots--home .shot:nth-child(even) { transform: none; }
  .shots--phones.shots--home { padding-bottom: var(--s-5); }
}
@media (max-width: 640px) {
  .shots--windows { grid-template-columns: minmax(0, 1fr); padding: var(--s-3); gap: var(--s-3); }
}
</style>
