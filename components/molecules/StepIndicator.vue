<script setup lang="ts">
// MOLECULE: StepIndicator — ödeme adımları göstergesi (1 Adres → 2 Kargo → 3 Ödeme)
import type { CheckoutStep } from '~/types'
defineProps<{ steps: CheckoutStep[]; current: CheckoutStep['key'] }>()
</script>

<template>
  <ol class="steps">
    <li
      v-for="(step, i) in steps"
      :key="step.key"
      class="steps__item"
      :class="{ 'is-current': step.key === current, 'is-done': steps.findIndex((s) => s.key === current) > i }"
      :aria-current="step.key === current ? 'step' : undefined"
    >
      <span class="steps__num">
        <BaseIcon v-if="steps.findIndex((s) => s.key === current) > i" name="check" :size="16" :stroke-width="3" />
        <template v-else>{{ i + 1 }}</template>
      </span>
      <span class="steps__label">{{ step.label }}</span>
    </li>
  </ol>
</template>

<style scoped>
.steps { display: flex; justify-content: center; gap: 0; }
.steps__item { display: flex; align-items: center; gap: 10px; color: var(--neutral-400); font-size: 14px; font-weight: 500; }
.steps__item + .steps__item::before { content: ''; width: 64px; height: 2px; margin: 0 12px; background: var(--neutral-100); }
.steps__item.is-done + .steps__item::before, .steps__item.is-current::before { background: var(--primary-700); }
.steps__num { display: grid; place-items: center; width: 32px; height: 32px; border-radius: 50%; border: 2px solid currentColor; font-weight: 700; }
.is-current, .is-done { color: var(--primary-700); }
.is-done .steps__num { background: var(--primary-700); border-color: var(--primary-700); color: var(--white); }
@media (max-width: 600px) {
  .steps__item + .steps__item::before { width: 24px; margin: 0 6px; }
  .steps__label { display: none; }
  .is-current .steps__label { display: inline; }
}
</style>
