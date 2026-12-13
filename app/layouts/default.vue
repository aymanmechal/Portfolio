<template>
  <div class="layout">
    <a href="#main" class="skip">{{ t('common.skip') }}</a>
    <MainHeader />
    <main id="main">
      <slot />
    </main>
    <MainFooter />
  </div>
</template>

<script setup lang="ts">
const { t } = useI18n()
</script>

<style scoped>
.layout { min-height: 100vh; display: flex; flex-direction: column; }
main { flex: 1; }
.skip {
  position: fixed;
  top: var(--s-3);
  left: var(--s-3);
  z-index: 50;
  padding: 10px 16px;
  border-radius: var(--r-ctl);
  background: var(--accent);
  color: var(--on-accent);
  font-weight: 600;
  text-decoration: none;
  transform: translateY(-200%);
}
.skip:focus-visible { transform: none; }
</style>
