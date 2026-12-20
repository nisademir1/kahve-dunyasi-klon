<script setup lang="ts">
// PAGE: Alt kategori listeleme (SSR, iç içe dinamik rota) — /kategori/kahve/turk-kahvesi
import type { CategoryTree } from '~/types'

const route = useRoute()
const slug = computed(() => String(route.params.slug))
const sub = computed(() => String(route.params.sub))
const catalog = useCatalogStore()

const { data: parent, error } = await useApiData<CategoryTree>(() => `category:${slug.value}`, () => `/categories/${slug.value}`)
const current = computed(() => parent.value?.children.find((c) => c.slug === sub.value))
if (error.value || !parent.value || !current.value) {
  throw createError({ statusCode: 404, message: 'Kategori bulunamadı', fatal: true })
}

const { products, pagination, filters, pending, error: listError, activeFilterCount, update, reset, refresh } = await useProductList(() => ({ category: slug.value, subcategory: sub.value }))
const subcategories = computed(() => [
  { label: 'Tüm Ürünler', to: `/kategori/${slug.value}`, active: false, keepCase: true },
  ...(parent.value?.children ?? []).map((c) => ({ label: c.name, to: catalog.categoryPath(c), active: c.slug === sub.value }))
])

usePageSeo(() => ({
  title: `${current.value?.name ?? ''} - ${parent.value?.name ?? ''}`,
  description: current.value?.description ?? ''
}))
</script>

<template>
  <div v-if="parent && current" class="category">
    <div class="container category__sub-banner">
      <BreadcrumbNav :items="[{ label: parent.name, to: `/kategori/${parent.slug}` }, { label: current.name }]" />
      <h1 class="visually-hidden">{{ current.name }}</h1>
    </div>
    <div class="container">
      <ProductListing
        :products="products"
        :pagination="pagination"
        :filters="filters"
        :pending="pending"
        :error="listError"
        :active-filter-count="activeFilterCount"
        :subcategories="subcategories"
        empty-text="Bu kategoriye ait ürün bulunamadı!"
        @change="update"
        @reset="reset"
        @retry="refresh()"
      />
    </div>
  </div>
</template>

<style scoped>
.category { display: flex; flex-direction: column; gap: 20px; }
.category__sub-banner { position: relative; height: 100px; }
.category__sub-banner .breadcrumb { position: absolute; top: 20px; left: 0; }
@media screen and (min-width: 768px) {
  .category__sub-banner .breadcrumb { top: 40px; left: 40px; }
}
@media (min-width: 1024px) {
  .category { gap: 42px; }
}
</style>
