<script setup lang="ts">
// ORGANISM: QuickViewModal — ürün kartından açılan hızlı önizleme penceresi
import type { Product } from '~/types'
const ui = useUiStore()
const api = useApi()
const product = ref<Product | null>(null)
const loading = ref(false)
const failed = ref(false)

watch(() => ui.quickViewSlug, async (slug) => {
  product.value = null
  failed.value = false
  if (!slug) return
  loading.value = true
  try {
    product.value = await api.get<Product>(`/products/${slug}`)
  } catch {
    failed.value = true
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <ModalShell :open="ui.modal === 'quick-view'" title="Hızlı Bakış" width="880px" @close="ui.closeModal()">
    <div v-if="loading" class="quick-view__loading"><BaseSpinner /></div>
    <ErrorState v-else-if="failed" message="Ürün bilgisi yüklenemedi." @retry="ui.openQuickView(ui.quickViewSlug ?? '')" />
    <div v-else-if="product" class="quick-view">
      <ProductGallery :product="product" />
      <ProductInfo :key="product.id" :product="product" compact @added="ui.closeModal()" />
    </div>
  </ModalShell>
</template>

<style scoped>
.quick-view { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 32px; }
.quick-view > * { min-width: 0; }
.quick-view :deep(.summary__title) { margin-top: 16px; font-size: 22px; }
.quick-view :deep(.summary__divider) { margin: 16px 0; }
.quick-view__loading { display: grid; place-items: center; min-height: 300px; color: var(--primary-700); }
@media (max-width: 767px) {
  .quick-view { grid-template-columns: minmax(0, 1fr); }
}
</style>
