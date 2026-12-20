<script setup lang="ts">
// MOLECULE: PriceRange — en düşük / en yüksek fiyat girişi (filtre paneli)
const props = defineProps<{ min?: number; max?: number }>()
const emit = defineEmits<{ apply: [min: number | undefined, max: number | undefined] }>()
const minValue = ref(props.min !== undefined ? String(props.min) : '')
const maxValue = ref(props.max !== undefined ? String(props.max) : '')
watch(() => [props.min, props.max], ([a, b]) => {
  minValue.value = a !== undefined ? String(a) : ''
  maxValue.value = b !== undefined ? String(b) : ''
})
const toNum = (v: string) => (v.trim() === '' || Number.isNaN(Number(v)) ? undefined : Number(v))
</script>

<template>
  <form class="price-range" @submit.prevent="emit('apply', toNum(minValue), toNum(maxValue))">
    <BaseInput v-model="minValue" type="number" placeholder="En az (TL)" inputmode="numeric" />
    <span aria-hidden="true">–</span>
    <BaseInput v-model="maxValue" type="number" placeholder="En çok (TL)" inputmode="numeric" />
    <BaseButton type="submit" size="sm" variant="outline">Uygula</BaseButton>
  </form>
</template>

<style scoped>
.price-range { display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: 8px; }
.price-range :deep(.input) { height: 40px; }
.price-range .btn { grid-column: 1 / -1; }
</style>
