<template>
  <NuxtLayout>
    <section class="wrap error">
      <h1 class="error__title">{{ t(notFound ? 'common.error_title' : 'common.error_title_other') }}</h1>
      <p class="error__text">
        {{ t(notFound ? 'common.error_text' : 'common.error_text_other') }}
        <span class="num">{{ t('common.error', { code }) }}.</span>
      </p>
      <button type="button" class="btn btn-primary btn-big" @click="clearError({ redirect: localePath('/') })">
        <Icon name="ph:arrow-left-bold" />
        {{ t('common.back_home') }}
      </button>
    </section>
  </NuxtLayout>
</template>

<script setup lang="ts">
const props = defineProps<{ error: { statusCode?: number } | null }>()
const code = computed(() => props.error?.statusCode ?? 500)
const notFound = computed(() => code.value === 404)

const { t } = useI18n()
const localePath = useLocalePath()
</script>

<style scoped>
.error { display: grid; gap: var(--s-4); justify-items: start; padding-block: var(--s-9); }
.error__title { font-size: var(--title-xl); }
.error__text { font-size: var(--text-lg); color: var(--muted); margin-bottom: var(--s-3); }
</style>
