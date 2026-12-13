<template>
  <button type="button" class="btn btn-quiet theme-toggle" :aria-label="label" :title="label" @click="toggle">
    <Icon :name="theme === 'dark' ? 'ph:sun' : 'ph:moon'" />
  </button>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'

const { t } = useI18n()

// Le thème est posé sur <html> avant le rendu (script dans nuxt.config.ts) ; on le relit ici.
const theme = ref<'light' | 'dark'>('light')
onMounted(() => {
  theme.value = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'
})

const label = computed(() => (theme.value === 'dark' ? t('header.theme_light') : t('header.theme_dark')))

const toggle = () => {
  theme.value = theme.value === 'dark' ? 'light' : 'dark'
  document.documentElement.dataset.theme = theme.value
  try {
    localStorage.setItem('theme', theme.value)
  } catch {
    // Stockage bloqué (navigation privée) : le thème vaut pour la session.
  }
}
</script>

<style scoped>
.theme-toggle { padding: 9px; }
</style>
