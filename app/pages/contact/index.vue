<template>
  <div class="wrap contact-page">
    <ContactBlock heading-tag="h1" />
  </div>
</template>

<script setup lang="ts">
const { t } = useI18n()

useSiteSeo({
  title: () => t('seo.contact.title'),
  description: () => t('seo.contact.description')
})
</script>

<style scoped>
.contact-page { padding-top: var(--s-8); }
</style>
