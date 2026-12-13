<template>
  <article class="feature" :class="{ 'feature--flip': flip, 'feature--stacked': stacked }" :aria-labelledby="`p-${project.slug}`">
    <div class="feature__text">
      <div class="feature__head">
        <AyLogo v-if="project.logo" :mark="project.logo" class="feature__logo" />
        <div>
          <h3 :id="`p-${project.slug}`" class="feature__title">{{ project.title }}</h3>
          <p class="feature__meta">
            {{ t(`projects.contexts.${project.context}`) }} · <span class="num">{{ project.year }}</span>
          </p>
        </div>
      </div>

      <p class="feature__excerpt">{{ t(`projects.items.${project.slug}.excerpt`) }}</p>

      <ul class="feature__list">
        <li v-for="item in features" :key="item">{{ item }}</li>
      </ul>

      <ul class="feature__stack" :aria-label="t('projects.stack')">
        <li v-for="item in project.stack" :key="item" class="chip">{{ item }}</li>
      </ul>

      <div class="feature__actions">
        <NuxtLink :to="localePath(`/projects/${project.slug}`)" class="btn btn-soft">
          {{ t('projects.open') }}
          <Icon name="ph:arrow-right" />
        </NuxtLink>
        <ProjectLinks :project="project" />
      </div>
    </div>

    <ProjectShots :project="project" :limit="project.layout === 'panels' ? 3 : undefined" />
  </article>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { Project } from '~/data/projects'

const props = defineProps<{ project: Project; flip?: boolean }>()

const { t, tm, rt } = useI18n()
const localePath = useLocalePath()

// Panneaux et écrans de téléphone prennent toute la largeur, sous le texte.
const stacked = computed(() => props.project.layout !== 'windows')

const features = computed(() =>
  (tm(`projects.items.${props.project.slug}.features`) as unknown[]).slice(0, 3).map((item) => rt(item as never))
)
</script>

<style scoped>
.feature {
  display: grid;
  grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr);
  gap: var(--s-7);
  align-items: center;
}
.feature--flip { grid-template-columns: minmax(0, 1.2fr) minmax(0, 0.8fr); }
.feature--flip .feature__text { order: 2; }
/* Texte au-dessus, captures sur toute la largeur */
.feature--stacked,
.feature--stacked.feature--flip { grid-template-columns: minmax(0, 1fr); gap: var(--s-6); }
.feature--stacked .feature__text {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  column-gap: var(--s-7);
  align-items: start;
}
.feature--stacked.feature--flip .feature__text { order: 0; }
.feature--stacked .feature__head,
.feature--stacked .feature__excerpt { grid-column: 1; }
.feature--stacked .feature__list,
.feature--stacked .feature__stack,
.feature--stacked .feature__actions { grid-column: 2; }
.feature--stacked .feature__list { grid-row: 1 / span 2; margin-top: 0; }

.feature__text { display: flex; flex-direction: column; gap: var(--s-4); min-width: 0; }
.feature__head { display: flex; align-items: center; gap: var(--s-4); }
.feature__logo { width: 52px; height: 52px; }
.feature__title { font-size: var(--title-lg); }
.feature__meta { color: var(--muted); font-size: var(--text-sm); font-weight: 500; margin-top: 2px; }
.feature__excerpt { font-size: var(--text-lg); line-height: 1.5; max-width: 52ch; }
.feature__list { margin-top: var(--s-1); }
.feature__list li {
  display: flex;
  gap: 10px;
  padding-block: 10px;
  border-top: 1px solid var(--line);
  color: var(--ink);
}
.feature__list li:last-child { border-bottom: 1px solid var(--line); }
.feature__list li::before {
  content: '';
  flex: none;
  width: 6px;
  height: 6px;
  margin-top: 0.6em;
  border-radius: 2px;
  background: color-mix(in srgb, var(--ink) 35%, transparent);
}
.feature__stack { display: flex; flex-wrap: wrap; gap: 6px; }
.feature__actions { display: flex; flex-wrap: wrap; align-items: center; gap: var(--s-3) var(--s-5); margin-top: var(--s-2); }
.feature__actions .links { margin-inline: 0; }

@media (max-width: 980px) {
  .feature,
  .feature--flip { grid-template-columns: minmax(0, 1fr); gap: var(--s-5); }
  .feature--flip .feature__text { order: 0; }
  .feature--stacked .feature__text { display: flex; }
}
</style>
