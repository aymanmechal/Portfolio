<template>
  <section id="projects" class="section wrap" aria-labelledby="projects-title">
    <div class="section-head">
      <h2 id="projects-title">{{ t('projects.title') }}</h2>
      <p>{{ t('projects.lead') }}</p>
    </div>

    <div class="projects__featured">
      <ProjectFeature
        v-for="(project, index) in store.featured"
        :key="project.slug"
        :project="project"
        :flip="index % 2 === 1"
      />
    </div>

    <div class="projects__others">
      <h3 class="projects__others-title">{{ t('projects.others_title') }}</h3>
      <ul class="rows">
        <li v-for="project in store.others" :key="project.slug">
          <NuxtLink :to="localePath(`/projects/${project.slug}`)" class="row">
            <span class="row__year num">{{ project.year }}</span>
            <span class="row__main">
              <span class="row__title">{{ project.title }}</span>
              <span class="row__excerpt">{{ t(`projects.items.${project.slug}.excerpt`) }}</span>
            </span>
            <span class="row__stack">
              <span v-for="item in project.stack.slice(0, 3)" :key="item" class="chip">{{ item }}</span>
            </span>
            <span class="row__context">{{ t(`projects.contexts.${project.context}`) }}</span>
            <Icon name="ph:arrow-right" class="row__arrow" />
          </NuxtLink>
        </li>
      </ul>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useProjectsStore } from '~/store/projects.store'

const { t } = useI18n()
const localePath = useLocalePath()
const store = useProjectsStore()
</script>

<style scoped>
.projects__featured { display: grid; gap: var(--s-9); }
.projects__others { margin-top: var(--s-9); }
.projects__others-title { font-size: var(--title-md); margin-bottom: var(--s-4); }

.rows li { border-top: 1px solid var(--line); }
.rows li:last-child { border-bottom: 1px solid var(--line); }
.row {
  display: grid;
  grid-template-columns: 56px minmax(0, 1fr) auto 130px 20px;
  align-items: center;
  gap: var(--s-5);
  padding: var(--s-4) var(--s-3);
  margin-inline: calc(var(--s-3) * -1);
  color: var(--ink);
  text-decoration: none;
  border-radius: var(--r-card);
  transition: background var(--dur-fast);
}
.row:hover { background: var(--surface); }
.row__year { color: var(--muted); font-size: var(--text-sm); font-weight: 500; }
.row__main { display: grid; gap: 2px; min-width: 0; }
.row__title { font-family: var(--font-display); font-weight: 700; font-size: var(--title-sm); letter-spacing: -0.02em; }
.row__excerpt { color: var(--muted); max-width: 62ch; }
.row__stack { display: flex; gap: 6px; justify-content: flex-end; }
.row__context { color: var(--muted); font-size: var(--text-sm); }
.row__arrow { width: 20px; height: 20px; color: var(--muted); transition: transform var(--dur-fast) var(--ease-spring), color var(--dur-fast); }
.row:hover .row__arrow { transform: translateX(3px); color: var(--accent-ink); }

@media (max-width: 1080px) {
  .row { grid-template-columns: 56px minmax(0, 1fr) 130px 20px; }
  .row__stack { display: none; }
}
@media (max-width: 640px) {
  .row { grid-template-columns: minmax(0, 1fr) 20px; gap: var(--s-3); }
  .row__year, .row__context { display: none; }
}
</style>
