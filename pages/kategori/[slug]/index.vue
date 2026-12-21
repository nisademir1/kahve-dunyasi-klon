<script setup lang="ts">
// PAGE: Kategori listeleme (SSR) — /kategori/kahve · filtre, sıralama, sayfalama
import type { CategoryTree, Product } from '~/types'

const route = useRoute()
const slug = computed(() => String(route.params.slug))
const catalog = useCatalogStore()

const { data: category, error: catError } = await useApiData<CategoryTree>(() => `category:${slug.value}`, () => `/categories/${slug.value}`)
if (catError.value || !category.value) {
  throw createError({ statusCode: 404, message: 'Kategori bulunamadı', fatal: true })
}

const { products, pagination, filters, pending, error: listError, activeFilterCount, update, reset, refresh } = await useProductList(() => ({ category: slug.value }))
// Hedef sitedeki gibi: en başta seçili "Tüm Ürünler"; Hediye Gönder sayfasında alt kategori butonu yoktur
const NO_SUB_CHIPS = ['hediye-gonder', 'aksesuar']
const subcategories = computed(() => [
  { label: 'Tüm Ürünler', to: `/kategori/${slug.value}`, active: true, keepCase: true },
  ...(NO_SUB_CHIPS.includes(slug.value) ? [] : (category.value?.children ?? []).map((c) => ({ label: c.name, to: catalog.categoryPath(c), active: false })))
])

// "Çok Satanlar" şeridi (hedef sitede Kahve ve Çikolata sayfalarında var)
const WITH_BESTSELLERS = ['kahve', 'cikolata']
const api = useApi()
const { data: bestSellers } = await useAsyncData<Product[]>(
  () => `bestsellers:${slug.value}`,
  async () => (WITH_BESTSELLERS.includes(slug.value) ? (await api.getPaginated<Product>('/products', { category: slug.value, sort: 'best-seller', limit: 10 })).data : []),
  { watch: [slug] }
)

usePageSeo(() => ({
  title: category.value?.name ?? 'Kategori',
  description: category.value?.description ?? '',
  image: category.value?.image
}))
</script>

<template>
  <div v-if="category" class="category">
    <div class="container category__banner">
      <img :src="category.bannerImage ?? `/img/categories/banner-${category.slug}.svg`" :alt="category.name" class="category__banner-img">
      <BreadcrumbNav :items="[{ label: category.name }]" light class="category__crumb" />
      <h1 class="category__title" :class="{ 'visually-hidden': category.bannerImage }">{{ category.name }}</h1>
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
      >
        <template v-if="bestSellers?.length && pagination.page === 1" #before-grid>
          <ProductCarousel title="Çok Satanlar" :products="bestSellers" />
        </template>
      </ProductListing>
    </div>
  </div>
</template>

<style scoped>
.category { display: flex; flex-direction: column; gap: 20px; padding-top: 20px; }
.category__banner { position: relative; aspect-ratio: 1320 / 300; border-radius: 20px; overflow: hidden; }
.category__banner-img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.category__crumb { position: absolute; top: 40px; left: 40px; }
.category__title { position: absolute; left: 40px; bottom: 40px; color: var(--white); font-size: 40px; font-weight: 700; letter-spacing: 1px; text-transform: uppercase; }
@media (max-width: 767px) {
  .category { padding-top: 0; }
  .category__banner { margin: 0; aspect-ratio: 375 / 220; border-radius: 0; }
  .category__crumb { top: 20px; left: 20px; }
  .category__title { left: 20px; bottom: 20px; font-size: 26px; }
}
@media (min-width: 1024px) {
  .category { gap: 42px; }
}
</style>
