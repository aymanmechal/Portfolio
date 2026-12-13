<template>
  <section id="skills" class="section wrap" aria-labelledby="skills-title">
    <div class="section-head">
      <h2 id="skills-title">{{ t('skills.title') }}</h2>
      <p>{{ t('skills.lead') }}</p>
    </div>

    <dl class="skills">
      <div v-for="skill in skills" :key="skill.key" class="skill">
        <dt class="skill__title">{{ t(`skills.items.${skill.key}.title`) }}</dt>
        <dd class="skill__body">
          <p>{{ t(`skills.items.${skill.key}.text`) }}</p>
          <ul class="skill__tools">
            <li v-for="tool in skill.tools" :key="tool" class="chip">{{ tool }}</li>
          </ul>
        </dd>
        <dd v-if="skill.projects.length" class="skill__seen">
          <span class="skill__seen-label">{{ t('skills.seen_in') }}</span>
          <NuxtLink
            v-for="slug in skill.projects"
            :key="slug"
            :to="localePath(`/projects/${slug}`)"
            class="skill__project"
          >{{ store.getBySlug(slug)?.title }}</NuxtLink>
        </dd>
      </div>
    </dl>
  </section>
</template>

<script setup lang="ts">
import { skills } from '~/data/skills'
import { useProjectsStore } from '~/store/projects.store'

const { t } = useI18n()
const localePath = useLocalePath()
const store = useProjectsStore()
</script>

<style scoped>
.skill {
  display: grid;
  grid-template-columns: 220px minmax(0, 1fr) 260px;
  gap: var(--s-5);
  padding-block: var(--s-5);
  border-top: 1px solid var(--line);
}
.skill:last-child { border-bottom: 1px solid var(--line); }
.skill__title { font-family: var(--font-display); font-weight: 700; font-size: var(--title-sm); letter-spacing: -0.02em; }
.skill__body { display: grid; gap: var(--s-3); }
.skill__body p { max-width: 62ch; }
.skill__tools { display: flex; flex-wrap: wrap; gap: 6px; }
.skill__seen { display: flex; flex-wrap: wrap; align-items: baseline; gap: 4px 12px; font-size: var(--text-sm); }
.skill__seen-label { color: var(--muted); }
.skill__project { font-weight: 600; }

@media (max-width: 980px) {
  .skill { grid-template-columns: 180px minmax(0, 1fr); }
  .skill__seen { grid-column: 2; }
}
@media (max-width: 640px) {
  .skill { grid-template-columns: minmax(0, 1fr); gap: var(--s-3); }
  .skill__seen { grid-column: 1; }
}
</style>
