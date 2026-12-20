<script setup lang="ts">
// PAGE: Marka / mağaza sayfası (SSR) — marka bilgisi + markanın ürünleri
import type { Brand } from '~/types'

const route = useRoute()
const slug = computed(() => String(route.params.slug))
const { data: brand, error } = await useApiData<Brand>(() => `brand:${slug.value}`, () => `/brands/${slug.value}`)
if (error.value || !brand.value) throw createError({ statusCode: 404, message: 'Marka bulunamadı', fatal: true })

const { products, pagination, filters, pending, error: listError, activeFilterCount, update, reset, refresh } = await useProductList(() => ({ brand: slug.value }))
usePageSeo(() => ({ title: brand.value?.name ?? 'Marka', description: brand.value?.description ?? '' }))
</script>

<template>
  <div v-if="brand" class="container brand">
    <BreadcrumbNav :items="[{ label: 'Markalar', to: '/marka' }, { label: brand.name }]" />
    <header class="brand__hero" :style="{ backgroundColor: brand.color }">
      <span class="brand__logo">{{ brand.logoText }}</span>
      <div>
        <BaseHeading :level="1" size="xl" class="brand__name">{{ brand.name }}</BaseHeading>
        <p>{{ brand.description }}</p>
      </div>
    </header>
    <ProductListing
      :products="products"
      :pagination="pagination"
      :filters="filters"
      :pending="pending"
      :error="listError"
      :active-filter-count="activeFilterCount"
      :show-brands="false"
      @change="update"
      @reset="reset"
      @retry="refresh()"
    />
  </div>
</template>

<style scoped>
.brand { padding-top: 24px; }
.brand__hero { display: flex; align-items: center; gap: 24px; margin-top: 16px; padding: 32px; border-radius: var(--radius-xl); color: var(--white); font-size: 14px; line-height: 22px; }
.brand__name { color: var(--white); margin-bottom: 8px; }
.brand__logo { display: grid; place-items: center; flex: 0 0 96px; height: 96px; border-radius: 50%; background: #ffffff26; font-family: var(--font-display); font-size: 32px; }
@media (max-width: 767px) {
  .brand__hero { flex-direction: column; align-items: flex-start; padding: 24px; }
}
</style>
