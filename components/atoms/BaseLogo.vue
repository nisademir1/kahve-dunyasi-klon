<script setup lang="ts">
// ATOM: BaseLogo — hedef sitenin logosu (hocanın 21.12.2026 açıklaması üzerine sitedeki görseller kullanılır)
withDefaults(defineProps<{ size?: number }>(), { size: 67 })
</script>

<template>
  <span class="logo" :style="{ width: `${size}px`, height: `${size}px` }">
    <img src="/img/logo-kd.svg" :width="size" :height="size" alt="Kahve Dünyası">
  </span>
</template>

<style scoped>
.logo { display: inline-flex; flex-shrink: 0; }
.logo img { display: block; width: 100%; height: 100%; }
</style>
