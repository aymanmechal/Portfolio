<template>
  <div class="links">
    <a v-if="project.links.download" :href="project.links.download" class="btn btn-quiet" target="_blank" rel="noopener">
      <Icon name="ph:download-simple" />
      {{ t('projects.links.download') }}
      <span class="sr-only">{{ t('common.new_tab') }}</span>
    </a>
    <a v-if="project.links.site" :href="project.links.site" class="btn btn-quiet" target="_blank" rel="noopener">
      <Icon name="ph:globe-simple" />
      {{ t('projects.links.site') }}
      <span class="sr-only">{{ t('common.new_tab') }}</span>
    </a>
    <a :href="project.links.repo" class="btn btn-quiet" target="_blank" rel="noopener">
      <Icon name="ph:github-logo" />
      {{ t('projects.links.repo') }}
      <span class="sr-only">{{ t('common.new_tab') }}</span>
    </a>
  </div>
</template>

<script setup lang="ts">
import type { Project } from '~/data/projects'

defineProps<{ project: Project }>()
const { t } = useI18n()
</script>

<style scoped>
.links { display: flex; flex-wrap: wrap; gap: 2px; margin-inline: -16px; }
</style>
