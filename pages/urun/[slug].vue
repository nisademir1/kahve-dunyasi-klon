<script setup lang="ts">
// PAGE: Ürün detay (SSR) — galeri, varyant, sepete ekleme, sekmeler, yorumlar, benzer ürünler
import type { Category, Product } from '~/types'

const route = useRoute()
const slug = computed(() => String(route.params.slug))
const catalog = useCatalogStore()

const { data: product, error } = await useApiData<Product>(() => `product:${slug.value}`, () => `/products/${slug.value}`)
if (error.value || !product.value) {
  throw createError({ statusCode: 404, message: 'Ürün bulunamadı', fatal: true })
}
const { data: related } = await useApiData<Product[]>(() => `related:${slug.value}`, () => `/products/${slug.value}/related`, undefined, { default: () => [] })

const category = computed<Category | undefined>(() => catalog.findCategory(product.value?.categorySlug ?? ''))
const subcategory = computed<Category | undefined>(() => catalog.findCategory(product.value?.subcategorySlug ?? ''))
const brand = computed(() => catalog.findBrand(product.value?.brandSlug ?? ''))
const crumbs = computed(() => [
  ...(category.value ? [{ label: category.value.name, to: catalog.categoryPath(category.value) }] : []),
  ...(subcategory.value ? [{ label: subcategory.value.name, to: catalog.categoryPath(subcategory.value) }] : []),
  { label: product.value?.name ?? '' }
])

usePageSeo(() => ({
  title: product.value?.name ?? 'Ürün',
  description: product.value?.shortDescription ?? '',
  image: product.value?.images[0],
  type: 'product'
}))
// Arama motorları için ürün yapılandırılmış verisi (schema.org)
useHead(() => ({
  script: product.value
    ? [{
        type: 'application/ld+json',
        innerHTML: JSON.stringify({
          '@context': 'https://schema.org', '@type': 'Product', name: product.value.name,
          description: product.value.shortDescription,
          offers: { '@type': 'Offer', price: product.value.price, priceCurrency: 'TRY', availability: product.value.stock > 0 ? 'InStock' : 'OutOfStock' },
          aggregateRating: product.value.reviewCount ? { '@type': 'AggregateRating', ratingValue: product.value.rating, reviewCount: product.value.reviewCount } : undefined
        })
      }]
    : []
}))
</script>

<template>
  <div>
    <div v-if="product" class="pd container">
      <div class="pd__breadcrumb"><BreadcrumbNav :items="crumbs" /></div>
      <div class="pd__summary-section">
        <div class="pd__item"><ProductGallery :product="product" /></div>
        <div class="pd__item pd__summary">
          <NuxtLink v-if="brand" :to="`/marka/${brand.slug}`" class="pd__brand">{{ brand.name }}</NuxtLink>
          <ProductInfo :key="product.id" :product="product" />
        </div>
      </div>
      <ProductTabs :product="product" />
      <ProductCarousel v-if="related && related.length" title="Benzer Ürünler" :products="related" class="pd__related" />
    </div>
  </div>
</template>

<style scoped>
.pd { display: flex; flex-direction: column; padding-bottom: 150px; }
.pd__breadcrumb { margin: 20px 0 30px; }
.pd__summary-section { display: flex; flex-direction: column; gap: 16px; }
.pd__item { width: 100%; }
.pd__summary { padding-top: 14px; }
.pd__brand { font-size: 14px; font-weight: 700; color: var(--primary-700); text-transform: uppercase; letter-spacing: 0.5px; }
.pd__related { margin-top: 60px; }
@media screen and (min-width: 768px) {
  .pd { padding-bottom: 60px; }
}
@media screen and (min-width: 1024px) {
  .pd__summary-section { flex-direction: row; gap: 60px; }
  .pd__item { width: 50%; }
}
</style>
