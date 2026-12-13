<template>
  <section class="hero wrap">
    <div class="hero__text">
      <h1 class="hero__title">{{ t('home.title') }}</h1>
      <p class="hero__lead">{{ t('home.lead') }}</p>

      <div class="hero__status">
        <p class="hero__status-line"><span class="dot" aria-hidden="true" />{{ t('home.status') }}</p>
        <p class="hero__rhythm">{{ t('home.rhythm') }}</p>
      </div>

      <div class="hero__ctas">
        <NuxtLink :to="{ path: localePath('/'), hash: '#projects' }" class="btn btn-primary btn-big">
          {{ t('home.cta_projects') }}
          <Icon name="ph:arrow-down-bold" />
        </NuxtLink>
        <a :href="asset(contact.cv)" download class="btn btn-soft btn-big">
          <Icon name="ph:download-simple" />
          {{ t('home.cta_cv') }}
        </a>
      </div>

      <ul class="hero__facts">
        <li v-for="fact in facts" :key="fact">{{ fact }}</li>
      </ul>
    </div>

    <figure class="hero__stage">
      <div class="hero__window">
        <div class="hero__bar">
          <AyLogo mark="aybar" class="hero__bar-logo" />
          <span class="hero__bar-title">AyBar</span>
          <NuxtLink :to="localePath('/projects/aybar')" class="hero__bar-link">
            {{ t('projects.open') }}
            <Icon name="ph:arrow-right" />
          </NuxtLink>
        </div>
        <!-- Vidéo de présentation d'AyBar (dépôt aybar-site), sans son. -->
        <video
          ref="video"
          class="hero__video"
          :poster="asset(`/images/projects/aybar/poster-${videoLang}.webp`)"
          :aria-label="t('home.hero_alt')"
          width="1920"
          height="1080"
          muted
          loop
          playsinline
          preload="none"
        >
          <source :src="asset(`/images/projects/aybar/aybar-${videoLang}.mp4`)" type="video/mp4" />
        </video>
        <button
          v-if="canToggle"
          type="button"
          class="btn hero__play"
          :aria-label="playing ? t('home.pause') : t('home.play')"
          :title="playing ? t('home.pause') : t('home.play')"
          @click="togglePlay"
        >
          <Icon :name="playing ? 'ph:pause-fill' : 'ph:play-fill'" />
        </button>
      </div>
      <figcaption class="hero__caption">{{ t('home.hero_caption') }}</figcaption>
    </figure>
  </section>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { contact } from '~/data/contact'

const { t, tm, rt, locale } = useI18n()
const localePath = useLocalePath()
const asset = usePublicAsset()

const facts = computed(() => (tm('home.facts') as unknown[]).map((item) => rt(item as never)))
const videoLang = computed(() => (locale.value === 'en' ? 'en' : 'fr'))

const video = ref<HTMLVideoElement>()
const playing = ref(false)
const canToggle = ref(false)

const togglePlay = () => {
  const el = video.value
  if (!el) return
  if (el.paused) {
    el.play().then(() => (playing.value = true)).catch(() => (playing.value = false))
  } else {
    el.pause()
    playing.value = false
  }
}

// Lecture automatique, sauf si le visiteur a demandé moins d'animations.
onMounted(() => {
  canToggle.value = true
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) togglePlay()
})
</script>

<style scoped>
.hero {
  display: grid;
  grid-template-columns: minmax(0, 0.82fr) minmax(0, 1.18fr);
  gap: var(--s-7);
  align-items: center;
  padding-top: var(--s-8);
}
.hero__text { display: grid; gap: var(--s-5); justify-items: start; }
.hero__title { font-size: var(--title-xl); line-height: 0.95; }
.hero__lead { font-size: var(--text-lg); line-height: 1.5; max-width: 34ch; }
.hero__status { display: grid; gap: 4px; }
.hero__status-line { display: flex; align-items: center; gap: 10px; font-weight: 600; }
.hero__rhythm { color: var(--muted); font-size: var(--text-md); padding-left: 18px; max-width: 46ch; }
.hero__ctas { display: flex; flex-wrap: wrap; gap: var(--s-3); margin-top: var(--s-2); }
.hero__facts { display: flex; flex-wrap: wrap; gap: 6px 0; color: var(--muted); font-size: var(--text-sm); }
.hero__facts li:not(:last-child)::after { content: '·'; margin-inline: 10px; }

.hero__stage { display: grid; gap: var(--s-3); }
.hero__window {
  position: relative;
  border-radius: var(--r-win);
  overflow: hidden;
  background: #1c1512;
  box-shadow: var(--shadow-3);
  animation: rise var(--dur-slow) var(--ease-spring) both;
}
[data-theme='dark'] .hero__window { box-shadow: 0 0 0 1px var(--line), 0 28px 64px -20px rgb(0 0 0 / 0.7); }
@keyframes rise {
  from { opacity: 0; transform: translateY(28px) scale(0.98); }
}
.hero__bar {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 12px 10px 14px;
  background: #261d18;
  color: #f4e9de;
  border-bottom: 1px solid #3a2c25;
}
.hero__bar-logo { width: 22px; height: 22px; --logo-bg: #fff6ef; --logo-a: #2b1b14; }
.hero__bar-title { font-family: var(--font-display); font-weight: 700; font-size: 15px; letter-spacing: -0.02em; }
.hero__bar-link {
  margin-left: auto;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: var(--text-sm);
  font-weight: 600;
  color: #ff9a7a;
  text-decoration: none;
  padding: 4px 8px;
  border-radius: var(--r-ctl);
  transition: background var(--dur-fast);
}
.hero__bar-link:hover { background: rgb(255 255 255 / 0.06); }
.hero__video { display: block; width: 100%; height: auto; aspect-ratio: 16 / 9; object-fit: cover; }
.hero__play {
  position: absolute;
  right: 12px;
  bottom: 12px;
  padding: 9px;
  color: #f4e9de;
  background: rgb(28 21 18 / 0.72);
  backdrop-filter: blur(18px) saturate(1.4);
  -webkit-backdrop-filter: blur(18px) saturate(1.4);
}
.hero__play:hover { background: rgb(28 21 18 / 0.9); }
.hero__caption { font-size: var(--text-sm); color: var(--muted); }

@media (max-width: 980px) {
  .hero { grid-template-columns: minmax(0, 1fr); padding-top: var(--s-7); }
  .hero__lead { max-width: 52ch; }
}
</style>
