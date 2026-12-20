<script setup lang="ts">
// MOLECULE: SectionHeader — bölüm başlığı + "Tümünü Gör" bağlantısı
withDefaults(defineProps<{ title: string; linkText?: string; to?: string }>(), { linkText: 'Tümünü Gör', to: undefined })
</script>

<template>
  <header class="section-header">
    <BaseHeading :level="2" size="lg">{{ title }}</BaseHeading>
    <NuxtLink v-if="to" :to="to" class="section-header__link">{{ linkText }} <BaseIcon name="arrow-right" :size="18" /></NuxtLink>
  </header>
</template>

<style scoped>
.section-header { display: flex; justify-content: space-between; align-items: center; gap: 16px; margin-bottom: 24px; }
.section-header__link { display: inline-flex; align-items: center; gap: 6px; font-size: 14px; font-weight: 700; color: var(--primary-700); white-space: nowrap; }
</style>
