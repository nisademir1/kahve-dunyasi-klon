<script setup lang="ts">
// ATOM: BaseSkeleton — veri yüklenirken içeriğin yerini tutan gri, yanıp sönen kutu
withDefaults(defineProps<{ width?: string; height?: string; radius?: string }>(), { width: '100%', height: '16px', radius: '8px' })
</script>

<template>
  <span class="skeleton" :style="{ width, height, borderRadius: radius }" aria-hidden="true" />
</template>

<style scoped>
.skeleton {
  display: block;
  background: linear-gradient(90deg, var(--neutral-50) 25%, var(--neutral-100) 37%, var(--neutral-50) 63%);
  background-size: 400% 100%;
  animation: shimmer 1.3s ease infinite;
}
@keyframes shimmer {
  0% { background-position: 100% 50%; }
  100% { background-position: 0 50%; }
}
</style>
