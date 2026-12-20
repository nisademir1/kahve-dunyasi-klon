<script setup lang="ts">
// ATOM: BaseSpinner — yükleniyor göstergesi
withDefaults(defineProps<{ size?: number; label?: string }>(), { size: 32, label: 'Yükleniyor' })
</script>

<template>
  <span class="spinner" role="status" :style="{ width: `${size}px`, height: `${size}px` }">
    <span class="visually-hidden">{{ label }}</span>
  </span>
</template>

<style scoped>
.spinner {
  display: inline-block;
  border: 3px solid currentColor;
  border-right-color: transparent;
  border-radius: 50%;
  animation: spin 0.7s linear infinite;
}
@keyframes spin {
  to { transform: rotate(360deg); }
}
</style>
