<script setup lang="ts">
// ATOM: BaseHeading — sayfa ve bölüm başlıkları (seviye ve görünüm ayrı ayrı seçilir)
withDefaults(defineProps<{ level?: 1 | 2 | 3 | 4; size?: 'xl' | 'lg' | 'md' | 'sm' }>(), { level: 2, size: 'lg' })
</script>

<template>
  <component :is="`h${level}`" class="heading" :class="`heading--${size}`"><slot /></component>
</template>

<style scoped>
.heading { font-weight: 700; color: var(--black); }
.heading--xl { font-size: 32px; line-height: 40px; }
.heading--lg { font-size: 24px; line-height: 32px; }
.heading--md { font-size: 20px; line-height: 26px; }
.heading--sm { font-size: 16px; line-height: 22px; }
@media (max-width: 767px) {
  .heading--xl { font-size: 24px; line-height: 30px; }
  .heading--lg { font-size: 20px; line-height: 26px; }
}
</style>
