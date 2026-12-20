<script setup lang="ts">
// ATOM: BaseRadio — tek seçimli seçenek (kargo, ödeme yöntemi)
const model = defineModel<string>({ default: '' })
defineProps<{ value: string; name: string }>()
</script>

<template>
  <label class="radio" :class="{ 'is-checked': model === value }">
    <input v-model="model" type="radio" class="radio__input" :name="name" :value="value">
    <span class="radio__dot" />
    <span class="radio__label"><slot /></span>
  </label>
</template>

<style scoped>
.radio { display: flex; align-items: center; gap: 12px; cursor: pointer; }
.radio__input { position: absolute; opacity: 0; width: 1px; height: 1px; }
.radio__dot { flex: 0 0 20px; height: 20px; border: 1px solid var(--neutral-300); border-radius: 50%; }
.is-checked .radio__dot { border: 6px solid var(--primary-700); }
.radio__input:focus-visible + .radio__dot { outline: 2px solid var(--primary-700); outline-offset: 2px; }
.radio__label { flex: 1; }
</style>
