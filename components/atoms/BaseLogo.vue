<script setup lang="ts">
// ATOM: BaseLogo — projeye özgü yuvarlak amblem: fincan simgesi (hedef sitenin logosu kullanılmaz)
withDefaults(defineProps<{ size?: number }>(), { size: 67 })
</script>

<template>
  <span class="logo" :style="{ width: `${size}px`, height: `${size}px` }">
    <svg viewBox="0 0 120 120" :width="size" :height="size" aria-hidden="true">
      <circle cx="60" cy="60" r="58" fill="#005e5b" />
      <circle cx="60" cy="60" r="46" fill="none" stroke="#fff" stroke-width="3" />
      <path d="M38 52h38v14a19 19 0 0 1-19 19 19 19 0 0 1-19-19z" fill="#fff" />
      <path d="M76 56h5a8 8 0 0 1 0 16h-6" fill="none" stroke="#fff" stroke-width="4" />
      <path d="M48 34c-3 4 3 7 0 11M58 31c-3 4 3 7 0 11M68 34c-3 4 3 7 0 11" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" />
    </svg>
    <span class="visually-hidden">Kahve Dünyası Klon</span>
  </span>
</template>

<style scoped>
.logo { display: inline-flex; flex-shrink: 0; }
</style>
