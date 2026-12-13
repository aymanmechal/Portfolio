<template>
  <div>
    <HeroSection />
    <ProjectsSection />
    <SkillsSection />
    <ParcoursSection />
  </div>
</template>

<script setup lang="ts">
const { t } = useI18n()

// SEO : meta, hreflang/canonical et JSON-LD Person
const siteUrl = useSiteUrl()
useSiteSeo({
  title: () => t('seo.home.title'),
  description: () => t('seo.home.description'),
  jsonLd: () => [personSchema(siteUrl, t('seo.jobTitle'))]
})
</script>
