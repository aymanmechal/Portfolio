<template>
  <footer class="foot">
    <!-- La page Contact affiche déjà ce bloc en titre principal -->
    <section v-if="!isContactPage" id="contact" class="wrap foot__contact">
      <ContactBlock />
    </section>
    <div class="wrap foot__bar">
      <p class="num">{{ t('contact.copyright', { year }) }}</p>
      <p>{{ t('contact.footer_note') }}</p>
    </div>
  </footer>
</template>

<script setup lang="ts">
const { t } = useI18n()
const route = useRoute()
const isContactPage = computed(() => route.path.replace(/\/$/, '').endsWith('/contact'))
const year = new Date().getFullYear()
</script>

<style scoped>
.foot { margin-top: var(--s-9); }
.foot__contact { padding-bottom: var(--s-8); }
.foot__bar {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: var(--s-2) var(--s-5);
  padding-block: var(--s-5);
  border-top: 1px solid var(--line);
  font-size: var(--text-sm);
  color: var(--muted);
}
</style>
