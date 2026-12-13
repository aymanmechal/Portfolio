<template>
  <header class="top" @keydown.esc="open = false">
    <div class="wrap top__in">
      <NuxtLink :to="localePath('/')" class="top__logo" :aria-label="t('common.home')">
        <AyLogo mark="portfolio" class="top__mark" />
        <span>Ayman Mechal</span>
      </NuxtLink>

      <nav id="main-nav" class="top__nav" :class="{ 'is-open': open }" :aria-label="t('header.nav_label')">
        <NuxtLink
          v-for="item in navItems"
          :key="item.hash"
          :to="{ path: localePath('/'), hash: item.hash }"
          class="top__link"
          @click="open = false"
        >
          {{ t(item.key) }}
        </NuxtLink>
        <a :href="asset(contact.cv)" download class="btn btn-soft top__cv-menu">
          <Icon name="ph:download-simple" />
          {{ t('contact.cv') }}
        </a>
      </nav>

      <div class="top__tools">
        <div class="langs" role="group" :aria-label="t('header.lang_label')">
          <NuxtLink
            v-for="code in ['fr', 'en']"
            :key="code"
            :to="switchLocalePath(code)"
            class="langs__item"
            :class="{ 'is-active': code === locale }"
            :aria-current="code === locale ? 'true' : undefined"
            :hreflang="code"
            :lang="code"
          >
            {{ code.toUpperCase() }}
          </NuxtLink>
        </div>
        <ThemeToggle />
        <a :href="asset(contact.cv)" download class="btn btn-soft top__cv">
          <Icon name="ph:download-simple" />
          {{ t('header.cv') }}
        </a>
        <button
          type="button"
          class="btn btn-quiet top__menu"
          :aria-expanded="open ? 'true' : 'false'"
          aria-controls="main-nav"
          :aria-label="open ? t('header.close') : t('header.menu')"
          @click="open = !open"
        >
          <Icon :name="open ? 'ph:x' : 'ph:list'" />
        </button>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { contact } from '~/data/contact'

const { t, locale } = useI18n()
const localePath = useLocalePath()
const switchLocalePath = useSwitchLocalePath()
const asset = usePublicAsset()

const open = ref(false)

const navItems = [
  { key: 'header.nav.projects', hash: '#projects' },
  { key: 'header.nav.skills', hash: '#skills' },
  { key: 'header.nav.parcours', hash: '#parcours' },
  { key: 'header.nav.contact', hash: '#contact' }
]
</script>

<style scoped>
.top {
  position: sticky;
  top: 0;
  z-index: 30;
  background: color-mix(in srgb, var(--bg) 78%, transparent);
  backdrop-filter: blur(18px) saturate(1.4);
  -webkit-backdrop-filter: blur(18px) saturate(1.4);
  border-bottom: 1px solid color-mix(in srgb, var(--line) 70%, transparent);
}
.top__in { display: flex; align-items: center; gap: var(--s-5); min-height: 64px; }
.top__logo {
  display: flex;
  align-items: center;
  gap: 10px;
  color: var(--ink);
  text-decoration: none;
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 19px;
  letter-spacing: -0.02em;
  border-radius: var(--r-ctl);
  white-space: nowrap;
}
.top__mark { width: 30px; height: 30px; }
.top__nav { display: flex; gap: var(--s-1); margin-left: var(--s-3); }
.top__link {
  color: var(--muted);
  text-decoration: none;
  font-weight: 500;
  font-size: 14px;
  padding: 8px 10px;
  border-radius: var(--r-ctl);
  transition: color var(--dur-fast), background var(--dur-fast);
}
.top__link:hover { color: var(--ink); background: color-mix(in srgb, var(--ink) 6%, transparent); }
.top__tools { margin-left: auto; display: flex; align-items: center; gap: var(--s-2); }
.top__menu, .top__cv-menu { display: none; }
.top__menu { padding: 9px; }

.langs { display: flex; padding: 3px; gap: 2px; border-radius: var(--r-ctl); background: var(--sunk); }
.langs__item {
  font-size: 12px;
  font-weight: 600;
  color: var(--muted);
  text-decoration: none;
  padding: 5px 8px;
  border-radius: 7px;
  transition: color var(--dur-fast), background var(--dur-fast);
}
.langs__item:hover { color: var(--ink); }
.langs__item.is-active { background: var(--surface); color: var(--ink); box-shadow: var(--shadow-1); }

@media (max-width: 860px) {
  .top__cv { display: none; }
  .top__menu { display: inline-flex; }
  .top__nav {
    display: none;
    position: absolute;
    top: calc(100% + 8px);
    left: var(--s-4);
    right: var(--s-4);
    margin: 0;
    flex-direction: column;
    gap: 2px;
    padding: 8px;
    background: var(--surface);
    border-radius: var(--r-card);
    box-shadow: var(--shadow-3);
  }
  [data-theme='dark'] .top__nav { box-shadow: 0 0 0 1px var(--line), 0 16px 36px -10px rgb(0 0 0 / 0.75); }
  .top__nav.is-open { display: flex; }
  .top__link { font-size: 15px; padding: 12px; color: var(--ink); }
  .top__cv-menu { display: inline-flex; margin-top: 6px; justify-content: flex-start; padding: 12px; }
}
@media (max-width: 400px) {
  .top__logo span { display: none; }
}
</style>
