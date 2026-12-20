<script setup lang="ts">
// PAGE: Markalar (SSR) — tüm markaların listesi
import type { Brand } from '~/types'
usePageSeo({ title: 'Markalar', description: 'Sitemizde yer alan tüm markalar.' })
const { data: brands, status, error, refresh } = await useApiData<Brand[]>('brands', '/brands', undefined, { default: () => [] })
</script>

<template>
  <div class="container brands">
    <BreadcrumbNav :items="[{ label: 'Markalar' }]" />
    <BaseHeading :level="1" size="xl" class="brands__title">Markalar</BaseHeading>
    <ErrorState v-if="error" @retry="refresh()" />
    <div v-else-if="status === 'pending'" class="brands__grid"><BaseSkeleton v-for="n in 8" :key="n" height="160px" radius="16px" /></div>
    <div v-else class="brands__grid">
      <NuxtLink v-for="b in brands" :key="b.slug" :to="`/marka/${b.slug}`" class="brands__card">
        <span class="brands__logo" :style="{ backgroundColor: b.color }">{{ b.logoText }}</span>
        <strong>{{ b.name }}</strong>
      </NuxtLink>
    </div>
  </div>
</template>

<style scoped>
.brands { padding-top: 24px; }
.brands__title { margin: 16px 0 24px; }
.brands__grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; }
.brands__card { display: flex; flex-direction: column; align-items: center; gap: 14px; padding: 28px 16px; border: 1px solid var(--neutral-100); border-radius: var(--radius-lg); transition: box-shadow var(--transition); }
.brands__card:hover { box-shadow: var(--shadow-md); }
.brands__logo { display: grid; place-items: center; width: 80px; height: 80px; border-radius: 50%; color: var(--white); font-family: var(--font-display); font-size: 26px; }
@media (max-width: 767px) {
  .brands__grid { grid-template-columns: repeat(2, 1fr); gap: 12px; }
}
</style>
