<script setup lang="ts">
/*
 * ORGANISM: FilterPanel — marka, fiyat aralığı ve stok filtresi.
 * "Filtrele" butonuyla açılan çekmecede gösterilir.
 * Seçimler adres çubuğundaki sorgu parametrelerine yazılır (useProductList).
 */
import type { ProductQuery } from '~/types'

const props = withDefaults(defineProps<{ filters: ProductQuery; showBrands?: boolean }>(), { showBrands: true })
const emit = defineEmits<{ change: [changes: Record<string, string | number | boolean | undefined>]; reset: [] }>()
const catalog = useCatalogStore()

const selectedBrands = computed(() => (props.filters.brand ? props.filters.brand.split(',') : []))
function toggleBrand(slug: string) {
  const set = new Set(selectedBrands.value)
  if (set.has(slug)) set.delete(slug)
  else set.add(slug)
  emit('change', { brand: [...set].join(',') || undefined })
}
const inStock = computed({
  get: () => props.filters.inStock === true,
  set: (v: boolean) => emit('change', { inStock: v || undefined })
})
</script>

<template>
  <div class="filters">
    <section v-if="showBrands" class="filters__section">
      <h3 class="filters__title">Marka</h3>
      <ul class="filters__checks">
        <li v-for="b in catalog.brands" :key="b.slug">
          <BaseCheckbox :model-value="selectedBrands.includes(b.slug)" @update:model-value="toggleBrand(b.slug)">{{ b.name }}</BaseCheckbox>
        </li>
      </ul>
    </section>

    <section class="filters__section">
      <h3 class="filters__title">Fiyat Aralığı</h3>
      <PriceRange :min="filters.minPrice" :max="filters.maxPrice" @apply="(min, max) => emit('change', { minPrice: min, maxPrice: max })" />
    </section>

    <section class="filters__section">
      <BaseCheckbox v-model="inStock">Yalnızca stoktakiler</BaseCheckbox>
    </section>

    <BaseButton variant="ghost" @click="emit('reset')">Filtreleri Temizle</BaseButton>
  </div>
</template>

<style scoped>
.filters { display: flex; flex-direction: column; gap: 8px; }
.filters__section { padding: 16px 0; border-bottom: 1px solid var(--neutral-100); }
.filters__title { margin-bottom: 14px; font-size: 15px; font-weight: 700; }
.filters__links { display: flex; flex-direction: column; gap: 10px; font-size: 14px; }
.filters__links a.is-active, .filters__links a:hover { color: var(--primary-700); font-weight: 700; }
.filters__checks { display: flex; flex-direction: column; gap: 12px; }
</style>
