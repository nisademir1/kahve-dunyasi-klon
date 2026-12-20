<script setup lang="ts">
// ORGANISM: FavoritesList — favori ürün id'lerinden ürünleri API'den çekip ızgarada gösterir
import type { Product } from '~/types'
const favorites = useFavoritesStore()
const api = useApi()
const products = ref<Product[]>([])
const loading = ref(true)
const failed = ref(false)

async function load() {
  loading.value = true
  failed.value = false
  try {
    if (!favorites.productIds.length) {
      products.value = []
      return
    }
    const res = await api.getPaginated<Product>('/products', { ids: favorites.productIds.join(','), limit: 100 })
    // Favoriye eklenme sırası korunur
    products.value = favorites.productIds.map((id) => res.data.find((p) => p.id === id)).filter((p): p is Product => !!p)
  } catch {
    failed.value = true
  } finally {
    loading.value = false
  }
}
onMounted(load)
watch(() => favorites.productIds.length, load)
</script>

<template>
  <div>
    <ErrorState v-if="failed" @retry="load" />
    <ProductGrid v-else-if="loading" :products="[]" loading :columns="4" />
    <EmptyState v-else-if="!products.length" title="Favori listen boş" description="Beğendiğin ürünleri kalp ikonuna dokunarak favorilerine ekleyebilirsin." icon="heart" button-text="Ürünleri Keşfet" to="/" />
    <ProductGrid v-else :products="products" :columns="4" />
  </div>
</template>
