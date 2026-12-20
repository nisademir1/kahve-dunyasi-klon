<script setup lang="ts">
// ORGANISM: ProductGrid — ürün kartı ızgarası (2 / 3 / 4 sütun); yüklenirken iskelet kartlar
import type { Product } from '~/types'
withDefaults(defineProps<{ products: Product[]; loading?: boolean; columns?: number }>(), { loading: false, columns: 4 })
</script>

<template>
  <div class="product-grid" :style="{ '--cols': columns }" :aria-busy="loading">
    <template v-if="loading">
      <div v-for="n in columns * 2" :key="n" class="product-grid__skeleton">
        <BaseSkeleton height="0" radius="12px" style="padding-bottom: 100%" />
        <BaseSkeleton height="16px" />
        <BaseSkeleton height="16px" width="60%" />
        <BaseSkeleton height="52px" radius="12px" />
      </div>
    </template>
    <ProductCard v-for="p in products" v-else :key="p.id" :product="p" />
  </div>
</template>

<style scoped>
.product-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px; width: 100%; }
.product-grid__skeleton { display: flex; flex-direction: column; gap: 12px; padding: 20px; border: 1px solid var(--neutral-100); border-radius: 15px; }
@media screen and (min-width: 768px) {
  .product-grid { gap: 40px; }
}
@media screen and (min-width: 1024px) {
  .product-grid { grid-template-columns: repeat(min(3, var(--cols)), minmax(0, 1fr)); }
}
@media screen and (min-width: 1440px) {
  .product-grid { grid-template-columns: repeat(min(4, var(--cols)), minmax(0, 1fr)); }
}
</style>
