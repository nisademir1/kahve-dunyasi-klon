<script setup lang="ts">
// PAGE: Arama sonuçları (SSR) — /arama?q=kahve · arama, filtre, sıralama, sayfalama
const route = useRoute()
const q = computed(() => (typeof route.query.q === 'string' ? route.query.q.trim() : ''))

// Arama metni boşsa tüm ürünler listelenir (ör. "Yeni Çıkanlar → Tümünü Gör")
const { products, pagination, filters, pending, error, activeFilterCount, update, reset, refresh } = await useProductList(
  () => (q.value ? { q: q.value } : {}),
  () => (q.value ? '/search' : '/products')
)

usePageSeo(() => ({
  title: q.value ? `"${q.value}" arama sonuçları` : 'Tüm Ürünler',
  description: q.value ? `${q.value} için bulunan ürünler.` : 'Tüm ürünlerimizi inceleyin.'
}))
</script>

<template>
  <div class="container search">
    <h1 class="search__title">{{ q ? 'Sonuçlar' : 'Tüm Ürünler' }}</h1>
    <p v-if="q" class="search__count"><b>"{{ q }}"</b> için {{ pagination.total }} sonuç bulundu</p>
    <div class="search__results">
      <ProductListing
        :products="products"
        :pagination="pagination"
        :filters="filters"
        :pending="pending"
        :error="error"
        :active-filter-count="activeFilterCount"
        empty-title="Sonuç Bulunamadı!"
        empty-text="Aradığınız kriterlere uygun sonuç bulunamadı. Lütfen başka bir arama yapmayı deneyin."
        @change="update"
        @reset="reset"
        @retry="refresh()"
      />
    </div>
  </div>
</template>

<style scoped>
.search { display: flex; flex-direction: column; gap: 25px; padding-top: 30px; }
.search__title { font-size: 24px; font-weight: 700; }
.search__count { font-size: 16px; }
@media screen and (min-width: 768px) {
  .search__title { font-size: 32px; }
  .search__count { font-size: 18px; }
}
@media screen and (min-width: 1024px) {
  .search { gap: 42px; }
}
</style>
