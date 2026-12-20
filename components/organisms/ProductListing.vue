<script setup lang="ts">
/*
 * ORGANISM: ProductListing — listeleme sayfalarının ortak gövdesi (hedef sitedeki kategori düzeni):
 * üstte alt kategori butonları (solda) ve Filtrele / Sırala (sağda), altında 4 sütunlu ürün ızgarası,
 * sayfalama; yükleniyor / hata / boş durumları. Filtre paneli sağdan açılan çekmecededir.
 */
import type { Pagination, Product, ProductQuery, SortOption } from '~/types'

const props = withDefaults(
  defineProps<{
    products: Product[]
    pagination: Pagination
    filters: ProductQuery
    pending: boolean
    error: unknown
    activeFilterCount: number
    subcategories?: Array<{ label: string; to: string; active: boolean; keepCase?: boolean }>
    showBrands?: boolean
    emptyTitle?: string
    emptyText?: string
  }>(),
  { subcategories: () => [], showBrands: true, emptyTitle: 'Ürün Bulunamadı!', emptyText: 'Bu kriterlere uygun ürün bulunamadı.' }
)
const emit = defineEmits<{ change: [changes: Record<string, string | number | boolean | undefined>]; reset: []; retry: [] }>()
const ui = useUiStore()
const sort = computed({
  get: () => props.filters.sort ?? 'recommended',
  set: (v: SortOption) => emit('change', { sort: v })
})
function changePage(page: number) {
  emit('change', { page })
  if (import.meta.client) window.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>

<template>
  <div class="listing">
    <div class="listing__filter">
      <div class="listing__chips"><CategoryChips v-if="subcategories.length" :items="subcategories" /></div>
      <div class="listing__tools">
        <button type="button" class="listing__filter-btn" @click="ui.openDrawer('filter')">
          <BaseIcon name="filter" :size="20" /> <span class="listing__filter-text">Filtrele</span>
          <span v-if="activeFilterCount" class="listing__filter-count">{{ activeFilterCount }}</span>
        </button>
        <SortDropdown v-model="sort" :options="SORT_OPTIONS" />
      </div>
    </div>
    <slot name="before-grid" />

    <ErrorState v-if="error && !pending" @retry="emit('retry')" />
    <ProductGrid v-else-if="pending || products.length" :products="products" :loading="pending" />
    <EmptyState v-else :title="emptyTitle" :description="emptyText" button-text="Alışverişe Devam Et!" to="/">
      <BaseButton v-if="activeFilterCount" variant="outline" @click="emit('reset')">Filtreleri Temizle</BaseButton>
    </EmptyState>

    <PaginationNav :page="pagination.page" :total-pages="pagination.totalPages" @change="changePage" />

    <DrawerShell :open="ui.drawer === 'filter'" title="Filtrele" @close="ui.closeDrawer()">
      <FilterPanel :filters="filters" :show-brands="showBrands" @change="(c) => emit('change', c)" @reset="emit('reset')" />
      <template #footer>
        <BaseButton block @click="ui.closeDrawer()">{{ pagination.total }} Ürünü Göster</BaseButton>
      </template>
    </DrawerShell>
  </div>
</template>

<style scoped>
.listing { display: flex; flex-direction: column; gap: 20px; padding-bottom: 50px; }
.listing__filter { display: flex; justify-content: space-between; gap: 15px; }
.listing__chips { flex: 1; min-width: 0; }
.listing__tools { display: flex; align-items: flex-start; gap: 15px; flex-shrink: 0; }
.listing__filter-btn { display: none; align-items: center; gap: 12px; padding: 10px 20px; border-radius: 10px; box-shadow: 0 0 0 1px var(--neutral-100); background: var(--white); font-size: 14px; font-weight: 500; white-space: nowrap; }
.listing__filter-count { display: grid; place-items: center; min-width: 20px; height: 20px; border-radius: 10px; background: var(--primary-700); color: var(--white); font-size: 11px; }
@media screen and (max-width: 767px) {
  .listing__filter-btn { display: flex; gap: 4px; padding: 10px 12px; }
  .listing__filter-text { display: none; }
}
@media screen and (min-width: 1024px) {
  .listing { gap: 42px; padding-bottom: 80px; }
}
</style>
