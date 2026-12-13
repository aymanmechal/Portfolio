<template>
  <section id="parcours" class="section wrap" aria-labelledby="parcours-title">
    <div class="section-head">
      <h2 id="parcours-title">{{ t('parcours.title') }}</h2>
    </div>

    <div class="parcours">
      <ol class="steps">
        <li v-for="item in items" :key="item.title" class="step">
          <span class="step__date num">{{ item.date }}</span>
          <div>
            <h3 class="step__title">{{ item.title }}</h3>
            <p class="step__text">{{ item.text }}</p>
          </div>
        </li>
      </ol>

      <dl class="extras">
        <div v-for="extra in extras" :key="extra.label" class="extra">
          <dt>{{ extra.label }}</dt>
          <dd>{{ extra.text }}</dd>
        </div>
      </dl>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const { t, tm, rt } = useI18n()

type Entry = Record<string, unknown>
const read = (key: string) =>
  computed(() =>
    (tm(key) as Entry[]).map((entry) =>
      Object.fromEntries(Object.entries(entry).map(([k, v]) => [k, rt(v as never)]))
    )
  )
const items = read('parcours.items')
const extras = read('parcours.extras')
</script>

<style scoped>
.parcours { display: grid; grid-template-columns: minmax(0, 1.2fr) minmax(0, 0.8fr); gap: var(--s-7); align-items: start; }
.step {
  display: grid;
  grid-template-columns: 120px minmax(0, 1fr);
  gap: var(--s-5);
  padding-block: var(--s-5);
  border-top: 1px solid var(--line);
}
.step:last-child { border-bottom: 1px solid var(--line); }
.step__date { color: var(--muted); font-size: var(--text-sm); font-weight: 500; padding-top: 4px; }
.step__title { font-size: var(--title-sm); letter-spacing: -0.02em; }
.step__text { margin-top: 4px; color: var(--muted); }

.extras {
  background: var(--surface);
  border-radius: var(--r-card);
  padding: var(--s-2) var(--s-5);
}
.extra { padding-block: var(--s-4); border-bottom: 1px solid var(--line); }
.extra:last-child { border-bottom: 0; }
.extra dt { font-size: var(--text-sm); font-weight: 500; color: var(--muted); }
.extra dd { margin-top: 2px; }

@media (max-width: 900px) {
  .parcours { grid-template-columns: minmax(0, 1fr); }
}
@media (max-width: 520px) {
  .step { grid-template-columns: minmax(0, 1fr); gap: var(--s-1); }
}
</style>
