<script setup lang="ts">
/*
 * ATOM: BaseRating — 5 yıldızlı puan gösterimi. `interactive` ise tıklanarak puan seçilir (v-model).
 */
const model = defineModel<number>({ default: 0 })
const props = withDefaults(defineProps<{ value?: number; size?: number; interactive?: boolean }>(), { value: undefined, size: 16, interactive: false })
const hover = ref(0)
const shown = computed(() => hover.value || (props.value ?? model.value))
</script>

<template>
  <span class="rating" :class="{ 'rating--interactive': interactive }" :aria-label="`5 üzerinden ${shown} puan`" role="img">
    <component
      :is="interactive ? 'button' : 'span'"
      v-for="n in 5"
      :key="n"
      :type="interactive ? 'button' : undefined"
      class="rating__star"
      :class="{ 'is-on': n <= Math.round(shown) }"
      :aria-label="interactive ? `${n} yıldız` : undefined"
      @click="interactive && (model = n)"
      @mouseenter="interactive && (hover = n)"
      @mouseleave="hover = 0"
    >
      <svg :width="size" :height="size" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" /></svg>
    </component>
  </span>
</template>

<style scoped>
.rating { display: inline-flex; gap: 2px; }
.rating__star { color: var(--neutral-200); display: inline-flex; }
.rating__star.is-on { color: #f2b01e; }
.rating--interactive .rating__star { cursor: pointer; }
</style>
