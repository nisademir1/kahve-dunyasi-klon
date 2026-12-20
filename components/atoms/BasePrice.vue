<script setup lang="ts">
// ATOM: BasePrice — tek bir fiyatı "1.250,00 TL" biçiminde gösterir
withDefaults(defineProps<{ value: number; old?: boolean }>(), { old: false })
</script>

<template>
  <component :is="old ? 'del' : 'span'" class="price" :class="{ 'price--old': old }">{{ formatPrice(value) }}</component>
</template>

<style scoped>
.price { font-weight: 700; color: var(--primary-700); white-space: nowrap; }
.price--old { font-weight: 500; color: var(--neutral-400); font-size: 0.8em; }
</style>
