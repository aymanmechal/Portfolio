<template>
  <div class="wrap page">
    <template v-if="project">
      <NuxtLink :to="{ path: localePath('/'), hash: '#projects' }" class="btn btn-quiet page__back">
        <Icon name="ph:arrow-left" />
        {{ t('projects.back') }}
      </NuxtLink>

      <header class="page__head">
        <div class="page__title-row">
          <AyLogo v-if="project.logo" :mark="project.logo" class="page__logo" />
          <h1 class="page__title">{{ project.title }}</h1>
        </div>
        <p class="page__meta">
          {{ t(`projects.contexts.${project.context}`) }} · <span class="num">{{ project.year }}</span>
        </p>
        <p class="page__excerpt">{{ text('excerpt') }}</p>
        <div class="page__actions">
          <a :href="primary.href" class="btn btn-primary btn-big" target="_blank" rel="noopener">
            <Icon :name="primary.icon" />
            {{ t(`projects.links.${primary.key}`) }}
            <span class="sr-only">{{ t('common.new_tab') }}</span>
          </a>
          <a
            v-for="link in secondary"
            :key="link.key"
            :href="link.href"
            class="btn btn-soft btn-big"
            target="_blank"
            rel="noopener"
          >
            <Icon :name="link.icon" />
            {{ t(`projects.links.${link.key}`) }}
            <span class="sr-only">{{ t('common.new_tab') }}</span>
          </a>
        </div>
      </header>

      <section v-if="project.shots.length" class="page__gallery" :aria-label="t('projects.gallery')">
        <ProjectShots :project="project" size="detail" />
        <p class="page__note">{{ t('projects.shot_note') }}</p>
      </section>

      <div class="page__body">
        <div class="page__main">
          <p class="page__description">{{ text('description') }}</p>

          <h2 class="page__h2">{{ t('projects.features') }}</h2>
          <ul class="list">
            <li v-for="item in list('features')" :key="item">{{ item }}</li>
          </ul>
        </div>

        <aside class="page__side">
          <section v-if="list('tech').length" class="panel">
            <h2 class="page__h3">{{ t('projects.tech') }}</h2>
            <ul class="list list--quiet">
              <li v-for="item in list('tech')" :key="item">{{ item }}</li>
            </ul>
          </section>
          <section v-if="list('learned').length" class="panel">
            <h2 class="page__h3">{{ t('projects.learned') }}</h2>
            <ul class="list list--quiet">
              <li v-for="item in list('learned')" :key="item">{{ item }}</li>
            </ul>
          </section>
          <section v-if="list('measures').length" class="panel">
            <h2 class="page__h3">{{ t('projects.measures') }}</h2>
            <ul class="list list--quiet">
              <li v-for="item in list('measures')" :key="item">{{ item }}</li>
            </ul>
          </section>
          <section class="panel">
            <h2 class="page__h3">{{ t('projects.stack') }}</h2>
            <ul class="page__stack">
              <li v-for="item in project.stack" :key="item" class="chip">{{ item }}</li>
            </ul>
          </section>
        </aside>
      </div>

      <nav v-if="next" class="next" :aria-label="t('projects.next')">
        <NuxtLink :to="localePath(`/projects/${next.slug}`)" class="next__link">
          <span class="next__title">
            <AyLogo v-if="next.logo" :mark="next.logo" class="next__logo" />
            {{ next.title }}
          </span>
          <span class="next__label">{{ t('projects.next') }}</span>
          <Icon name="ph:arrow-right" class="next__arrow" />
        </NuxtLink>
      </nav>
    </template>

    <section v-else class="page__empty">
      <h1 class="page__title">{{ t('projects.notFound') }}</h1>
      <NuxtLink :to="{ path: localePath('/'), hash: '#projects' }" class="btn btn-primary btn-big">
        <Icon name="ph:arrow-left-bold" />
        {{ t('projects.back') }}
      </NuxtLink>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useProjectsStore } from '~/store/projects.store'

const route = useRoute()
const localePath = useLocalePath()
const { t, tm, rt } = useI18n()
const store = useProjectsStore()

const project = computed(() => store.getBySlug(String(route.params.id)))
const next = computed(() => (project.value ? store.getNext(project.value.slug) : undefined))

const key = (field: string) => `projects.items.${project.value?.slug}.${field}`
const text = (field: string) => (project.value ? t(key(field)) : '')
const list = (field: string) => {
  const items = project.value ? tm(key(field)) : []
  return Array.isArray(items) ? items.map((item) => rt(item as never)) : []
}

// Lien principal : télécharger si l'app s'installe, sinon le site, sinon le code.
const links = computed(() => {
  const l = project.value?.links
  if (!l) return []
  return [
    l.download && { key: 'download', href: l.download, icon: 'ph:download-simple-bold' },
    l.site && { key: 'site', href: l.site, icon: 'ph:globe-simple-bold' },
    { key: 'repo', href: l.repo, icon: 'ph:github-logo-bold' }
  ].filter(Boolean) as { key: string; href: string; icon: string }[]
})
const primary = computed(() => links.value[0]!)
const secondary = computed(() => links.value.slice(1).map((link) => ({ ...link, icon: link.icon.replace('-bold', '') })))

const siteUrl = useSiteUrl()

// Projet inconnu : vrai statut HTTP 404 côté serveur (noindex via useSiteSeo)
if (import.meta.server && !project.value) {
  setResponseStatus(useRequestEvent()!, 404, 'Not Found')
}

useSiteSeo({
  title: () =>
    project.value ? t('seo.project.pageTitle', { title: project.value.title }) : t('seo.project.notFoundTitle'),
  description: () => (project.value ? text('excerpt') : t('seo.project.notFoundDescription')),
  noindex: !project.value,
  jsonLd: () =>
    project.value
      ? [
          softwareSourceCodeSchema(siteUrl, {
            name: project.value.title,
            description: text('excerpt'),
            repo: project.value.links.repo,
            url: `${siteUrl}${localePath(`/projects/${project.value.slug}`)}`,
            keywords: project.value.stack
          })
        ]
      : []
})
</script>

<style scoped>
.page { padding-top: var(--s-6); }
.page__back { margin-left: -16px; color: var(--muted); }
.page__back:hover { color: var(--ink); }

.page__head { display: grid; gap: var(--s-4); justify-items: start; padding-top: var(--s-6); }
.page__title-row { display: flex; align-items: center; gap: var(--s-5); }
.page__logo { width: clamp(56px, 7vw, 84px); height: clamp(56px, 7vw, 84px); }
.page__title { font-size: var(--title-xl); line-height: 0.95; letter-spacing: -0.035em; }
.page__meta { color: var(--muted); font-weight: 500; }
.page__excerpt { font-size: var(--text-lg); line-height: 1.5; max-width: 56ch; }
.page__actions { display: flex; flex-wrap: wrap; gap: var(--s-3); margin-top: var(--s-2); }

.page__gallery { margin-top: var(--s-8); display: grid; gap: var(--s-3); }
.page__note { color: var(--muted); font-size: var(--text-sm); }

.page__body {
  display: grid;
  grid-template-columns: minmax(0, 1.25fr) minmax(0, 0.75fr);
  gap: var(--s-7);
  margin-top: var(--s-8);
  align-items: start;
}
.page__description { font-size: var(--text-lg); line-height: 1.6; max-width: 65ch; }
.page__h2 { font-size: var(--title-md); margin: var(--s-7) 0 var(--s-4); }
.page__h3 { font-size: var(--title-sm); margin-bottom: var(--s-3); letter-spacing: -0.02em; }

.list li { padding-block: 12px; border-top: 1px solid var(--line); }
.list li:last-child { border-bottom: 1px solid var(--line); }
.list--quiet li { padding-block: 10px; }
.list--quiet li:first-child { border-top: 0; padding-top: 0; }
.list--quiet li:last-child { border-bottom: 0; padding-bottom: 0; }

.page__side { display: grid; gap: var(--s-4); }
.panel { background: var(--surface); border-radius: var(--r-card); padding: var(--s-5); }
.page__stack { display: flex; flex-wrap: wrap; gap: 6px; }

.next { margin-top: var(--s-9); }
.next__link {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  grid-template-areas: 'title arrow' 'label arrow';
  align-items: center;
  gap: var(--s-2) var(--s-5);
  padding: var(--s-6);
  border-radius: var(--r-win);
  background: var(--surface);
  color: var(--ink);
  text-decoration: none;
  transition: transform var(--dur-fast) var(--ease-spring), box-shadow var(--dur-mid) var(--ease-out);
}
.next__link:hover { box-shadow: var(--shadow-2); }
.next__link:active { transform: scale(0.99); }
.next__label { grid-area: label; color: var(--muted); font-size: var(--text-sm); font-weight: 500; }
.next__title {
  grid-area: title;
  display: flex;
  align-items: center;
  gap: var(--s-4);
  font-family: var(--font-display);
  font-weight: 700;
  font-size: var(--title-lg);
  letter-spacing: -0.025em;
}
.next__logo { width: 40px; height: 40px; }
.next__arrow { grid-area: arrow; width: 28px; height: 28px; color: var(--accent-ink); transition: transform var(--dur-fast) var(--ease-spring); }
.next__link:hover .next__arrow { transform: translateX(4px); }

.page__empty { display: grid; gap: var(--s-5); justify-items: start; padding-block: var(--s-9); }

@media (max-width: 900px) {
  .page__body { grid-template-columns: minmax(0, 1fr); }
}
@media (max-width: 640px) {
  .next__link { padding: var(--s-5); }
}
</style>
