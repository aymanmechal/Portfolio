<template>
  <div class="contact">
    <div class="contact__intro">
      <component :is="headingTag" class="contact__title">{{ t('contact.title') }}</component>
      <p class="contact__text">{{ t('contact.intro') }}</p>
      <a :href="asset(contact.cv)" download class="btn btn-primary btn-big contact__cv">
        <Icon name="ph:download-simple-bold" />
        {{ t('contact.cv') }}
        <span class="contact__cv-meta">{{ t('contact.cv_meta') }}</span>
      </a>
    </div>

    <div class="contact__panel">
      <div class="contact__mail">
        <span class="contact__label">{{ t('contact.labels.email') }}</span>
        <div class="contact__mail-row">
          <a :href="`mailto:${contact.email}`" class="contact__mail-link">{{ contact.email }}</a>
          <button type="button" class="btn btn-soft contact__copy" :aria-label="t('contact.copy')" :title="t('contact.copy')" @click="copyEmail">
            <Icon :name="copied ? 'ph:check-bold' : 'ph:copy'" />
          </button>
        </div>
      </div>

      <ul class="contact__list">
        <li v-for="item in links" :key="item.key">
          <a :href="item.href" class="contact__row" v-bind="item.external ? { target: '_blank', rel: 'noopener' } : {}">
            <Icon :name="item.icon" class="contact__icon" />
            <span class="contact__label">{{ t(`contact.labels.${item.key}`) }}</span>
            <span class="contact__value">{{ item.value }}</span>
            <Icon name="ph:arrow-up-right" class="contact__arrow" />
            <span v-if="item.external" class="sr-only">{{ t('common.new_tab') }}</span>
          </a>
        </li>
      </ul>
    </div>

    <Transition name="toast">
      <p v-if="toast" class="toast" role="status">
        <Icon :name="toast === 'ok' ? 'ph:check-circle' : 'ph:warning-circle'" :class="toast === 'ok' ? 'toast__ok' : 'toast__err'" />
        {{ toast === 'ok' ? t('contact.copied') : t('contact.copy_failed') }}
      </p>
    </Transition>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { contact } from '~/data/contact'

withDefaults(defineProps<{ headingTag?: 'h1' | 'h2' }>(), { headingTag: 'h2' })

const { t } = useI18n()
const asset = usePublicAsset()

const links = [
  { key: 'phone', icon: 'ph:phone', href: contact.phoneHref, value: contact.phone, external: false },
  { key: 'linkedin', icon: 'ph:linkedin-logo', href: contact.linkedin, value: contact.linkedinLabel, external: true },
  { key: 'github', icon: 'ph:github-logo', href: contact.github, value: contact.githubLabel, external: true }
]

const copied = ref(false)
const toast = ref<'ok' | 'err' | null>(null)
let timer: ReturnType<typeof setTimeout> | undefined

const copyEmail = async () => {
  try {
    await navigator.clipboard.writeText(contact.email)
    copied.value = true
    toast.value = 'ok'
  } catch {
    toast.value = 'err'
  }
  clearTimeout(timer)
  timer = setTimeout(() => {
    toast.value = null
    copied.value = false
  }, 4000)
}
</script>

<style scoped>
.contact {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.05fr);
  gap: var(--s-7);
  align-items: start;
}
.contact__intro { display: grid; gap: var(--s-5); justify-items: start; }
.contact__title { font-size: var(--title-xl); line-height: 0.98; }
.contact__text { color: var(--muted); font-size: var(--text-lg); max-width: 46ch; }
.contact__cv { margin-top: var(--s-2); }
.contact__cv-meta { font-weight: 500; opacity: 0.75; }

.contact__panel {
  background: var(--surface);
  border-radius: var(--r-win);
  padding: var(--s-6);
  box-shadow: var(--shadow-2);
}
[data-theme='dark'] .contact__panel { box-shadow: none; border: 1px solid var(--line); }
.contact__mail { display: grid; gap: var(--s-2); padding-bottom: var(--s-5); border-bottom: 1px solid var(--line); }
.contact__mail-row { display: flex; align-items: center; gap: var(--s-3); flex-wrap: wrap; }
.contact__mail-link {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: clamp(22px, 2.6vw, 30px);
  letter-spacing: -0.025em;
  color: var(--ink);
  text-decoration: none;
  overflow-wrap: anywhere;
  border-radius: var(--r-xs);
}
.contact__mail-link:hover { color: var(--accent-ink); text-decoration: underline; }
.contact__copy { padding: 9px; }

.contact__label { font-size: var(--text-sm); font-weight: 500; color: var(--muted); }
.contact__list li { border-bottom: 1px solid var(--line); }
.contact__list li:last-child { border-bottom: 0; }
.contact__row {
  display: grid;
  grid-template-columns: 20px 96px minmax(0, 1fr) 18px;
  align-items: center;
  gap: var(--s-3);
  padding: 14px 6px;
  margin-inline: -6px;
  color: var(--ink);
  text-decoration: none;
  border-radius: var(--r-ctl);
  transition: background var(--dur-fast);
}
.contact__row:hover { background: color-mix(in srgb, var(--ink) 5%, transparent); }
.contact__icon { width: 20px; height: 20px; color: var(--accent-ink); }
.contact__value { font-weight: 500; overflow-wrap: anywhere; }
.contact__arrow { width: 18px; height: 18px; color: var(--muted); transition: transform var(--dur-fast) var(--ease-spring), color var(--dur-fast); }
.contact__row:hover .contact__arrow { transform: translate(2px, -2px); color: var(--ink); }

.toast {
  position: fixed;
  right: var(--s-6);
  bottom: var(--s-6);
  z-index: 40;
  display: flex;
  align-items: center;
  gap: var(--s-3);
  padding: 12px 18px;
  border-radius: var(--r-card);
  background: color-mix(in srgb, var(--surface) 74%, transparent);
  backdrop-filter: blur(18px) saturate(1.4);
  -webkit-backdrop-filter: blur(18px) saturate(1.4);
  box-shadow: var(--shadow-3);
  font-size: 14px;
  font-weight: 500;
}
[data-theme='dark'] .toast { box-shadow: 0 0 0 1px var(--line), 0 16px 36px -10px rgb(0 0 0 / 0.75); }
.toast :deep(svg) { width: 20px; height: 20px; }
.toast__ok { color: var(--mint); }
.toast__err { color: var(--danger); }
.toast-enter-active { transition: transform var(--dur-slow) var(--ease-spring), opacity var(--dur-mid) var(--ease-out); }
.toast-leave-active { transition: transform var(--dur-mid) var(--ease-out), opacity var(--dur-mid) var(--ease-out); }
.toast-enter-from, .toast-leave-to { transform: translateY(16px); opacity: 0; }

@media (max-width: 900px) {
  .contact { grid-template-columns: minmax(0, 1fr); gap: var(--s-6); }
}
@media (max-width: 640px) {
  .contact__panel { padding: var(--s-5); }
  .contact__row { grid-template-columns: 20px minmax(0, 1fr) 18px; }
  .contact__row .contact__label { display: none; }
  .toast { left: var(--s-4); right: var(--s-4); bottom: var(--s-4); }
}
</style>
