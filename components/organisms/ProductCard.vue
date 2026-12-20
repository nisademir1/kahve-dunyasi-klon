<script setup lang="ts">
/*
 * ORGANISM: ProductCard — hedef sitedeki ürün kartı yerleşimi:
 * çerçeveli kart, sağ üstte favori, sol üstte rozetler, kare görsel, ortalı ürün adı,
 * turkuaz fiyat, "Sepete Ekle" butonu (ürün sepetteyse adet seçici). Varyantlı ürünlerde hızlı önizleme açılır.
 * Favori ve sepet durumu kullanıcıya özel olduğu için <ClientOnly> içinde çizilir.
 */
import type { Product } from '~/types'

const props = withDefaults(defineProps<{ product: Product; variant?: 'list' | 'carousel' }>(), { variant: 'list' })
const favorites = useFavoritesStore()
const cart = useCartStore()
const ui = useUiStore()
const toast = useToast()
const { addToCart } = useCart()
const link = computed(() => `/urun/${props.product.slug}`)
const outOfStock = computed(() => props.product.stock <= 0)
const hasVariants = computed(() => props.product.variants.length > 0)
const inCart = computed(() => (hasVariants.value ? 0 : cart.find(props.product.id)?.quantity ?? 0))
const qty = computed({
  get: () => inCart.value,
  set: (q: number) => cart.setQuantity(props.product.id, null, Math.min(q, props.product.stock))
})

function toggleFavorite() {
  toast.info(favorites.toggle(props.product.id) ? 'Favorilere eklendi.' : 'Favorilerden çıkarıldı.')
}
function add() {
  if (hasVariants.value) ui.openQuickView(props.product.slug)
  else addToCart(props.product)
}
</script>

<template>
  <article class="product-card" :class="`product-card--${variant}`">
    <ClientOnly>
      <button type="button" class="product-card__fav" :class="{ 'is-active': favorites.isFavorite(product.id) }" :aria-pressed="favorites.isFavorite(product.id)" :aria-label="favorites.isFavorite(product.id) ? 'Favorilerden çıkar' : 'Favorilere ekle'" @click="toggleFavorite">
        <BaseIcon :name="favorites.isFavorite(product.id) ? 'heart-filled' : 'heart'" :size="24" :stroke-width="1.25" />
      </button>
    </ClientOnly>

    <NuxtLink :to="link" class="product-card__image">
      <BaseImage :src="product.images[0] ?? ''" :alt="product.name" :width="209" :height="209" />
    </NuxtLink>
    <button type="button" class="product-card__quick" @click="ui.openQuickView(product.slug)"><BaseIcon name="eye" :size="18" /> Hızlı Bak</button>

    <NuxtLink :to="link" class="product-card__name"><span>{{ product.name }}</span></NuxtLink>
    <div class="product-card__price">
      <BasePrice v-if="product.oldPrice" :value="product.oldPrice" old />
      <BasePrice :value="product.price" />
    </div>
    <div class="product-card__actions">
      <ClientOnly>
        <QuantitySelector v-if="inCart > 0" v-model="qty" :min="0" :max="product.stock" variant="inline" />
        <BaseButton v-else variant="outline" block :disabled="outOfStock" @click="add">{{ outOfStock ? 'Tükendi' : 'Sepete Ekle' }}</BaseButton>
        <template #fallback><BaseButton variant="outline" block :disabled="outOfStock">{{ outOfStock ? 'Tükendi' : 'Sepete Ekle' }}</BaseButton></template>
      </ClientOnly>
    </div>
  </article>
</template>

<style scoped>
.product-card { position: relative; display: flex; flex-direction: column; align-items: center; gap: 10px; width: 100%; height: 100%; }
.product-card__badges { position: absolute; top: 8px; left: 8px; z-index: 1; display: flex; flex-direction: column; gap: 4px; max-width: calc(100% - 45px); }
.product-card__badge { width: fit-content; padding: 4px 8px; border-radius: 6px; color: var(--white); font-size: 10px; font-weight: 500; }
.product-card__fav { position: absolute; top: 12px; right: 12px; z-index: 2; display: flex; justify-content: center; align-items: center; width: 24px; height: 24px; border-radius: 50%; background: #fff; color: #a8a8a8; }
.product-card__fav :deep(svg) { width: 20px; height: 20px; }
.product-card__fav.is-active { color: var(--secondary-700); }
.product-card__image { position: relative; display: flex; justify-content: center; align-items: center; width: 100%; aspect-ratio: 1; border: 1px solid var(--neutral-100); border-radius: 12px; overflow: hidden; }
.product-card__quick { position: absolute; top: 140px; left: 50%; transform: translateX(-50%); z-index: 2; display: inline-flex; align-items: center; gap: 6px; padding: 8px 14px; border-radius: 100px; background: var(--white); box-shadow: var(--shadow-md); font-size: 13px; font-weight: 700; opacity: 0; transition: opacity var(--transition); }
.product-card:hover .product-card__quick, .product-card__quick:focus-visible { opacity: 1; }
.product-card__name { display: flex; flex-direction: column; justify-content: center; text-align: center; color: var(--neutral-800); font-size: 14px; }
.product-card__name span { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; min-height: 32px; overflow: hidden; font-weight: 500; }
.product-card__name:hover { text-decoration: underline; }
.product-card__price { display: flex; flex-direction: column; align-items: center; padding: 4px 0; }
.product-card__price :deep(.price) { color: var(--primary-700); font-size: 16px; font-weight: 700; }
.product-card__price :deep(.price--old) { color: var(--neutral-400); font-size: 12px; font-weight: 500; }
.product-card__actions { width: 100%; margin-top: auto; }
.product-card__actions :deep(.btn) { height: 52px; padding: 9px 18px; border-width: 1px; font-size: 14px; font-weight: 500; }
.product-card--carousel { padding: 20px 10px 10px; border: 1px solid var(--neutral-100); border-radius: 15px; }
.product-card--carousel .product-card__actions :deep(.btn) { border-width: 2px; font-size: 16px; font-weight: 700; }
@media (hover: none) {
  .product-card__quick { display: none; }
}
@media screen and (min-width: 768px) {
  .product-card { justify-content: flex-start; gap: 20px; padding: 52px 20px 20px; border: 1px solid var(--neutral-100); border-radius: 15px; }
  .product-card__badges { top: 12px; left: 12px; gap: 8px; max-width: calc(100% - 60px); }
  .product-card__badge { padding: 8px 12px; border-radius: 10px; font-size: 14px; }
  .product-card__fav { top: 16px; right: 16px; width: auto; height: auto; border-radius: 0; background: none; }
  .product-card__fav :deep(svg) { width: 24px; height: 24px; }
  .product-card__image { flex-shrink: 0; border: none; }
  .product-card__name { min-height: 48px; font-size: 16px; }
  .product-card__name span { min-height: 38px; }
  .product-card__price { gap: 10px; min-height: 60px; justify-content: center; }
  .product-card__price :deep(.price) { font-size: 20px; }
  .product-card__price :deep(.price--old) { font-size: 14px; }
  .product-card__actions :deep(.btn) { padding: 13px 28px; border-width: 2px; }
}
@media screen and (min-width: 1024px) {
  .product-card__image { width: 209px; }
}
</style>
