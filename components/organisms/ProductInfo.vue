<script setup lang="ts">
/*
 * ORGANISM: ProductInfo — hedef sitedeki ürün özeti: puan satırı, ürün adı, fiyat, ayırıcı çizgi,
 * (varsa) öğütme seçimi, adet seçici + "Sepete Ekle" (mobilde ekranın altına sabit), kargo tarihi.
 */
import type { Product, ProductVariant } from '~/types'

const props = withDefaults(defineProps<{ product: Product; compact?: boolean }>(), { compact: false })
const emit = defineEmits<{ added: [] }>()
const { addToCart } = useCart()

const variantId = ref<string>(props.product.variants.find((v) => v.stock > 0)?.id ?? props.product.variants[0]?.id ?? '')
const variant = computed<ProductVariant | null>(() => props.product.variants.find((v) => v.id === variantId.value) ?? null)
const price = computed(() => props.product.price + (variant.value?.priceDiff ?? 0))
const oldPrice = computed(() => (props.product.oldPrice ? props.product.oldPrice + (variant.value?.priceDiff ?? 0) : null))
const stock = computed(() => (variant.value ? variant.value.stock : props.product.stock))
const quantity = ref(1)
watch(variantId, () => (quantity.value = 1))
const stars = computed(() => Math.round(props.product.rating))

const shipDate = computed(() => {
  const d = new Date()
  d.setDate(d.getDate() + 3)
  return d.toLocaleDateString('tr-TR', { day: 'numeric', month: 'long' })
})
function add() {
  if (addToCart(props.product, quantity.value, variant.value, !props.compact)) emit('added')
}
const activeTab = useState<'aciklama' | 'teslimat' | 'yorumlar'>('product-tab', () => 'aciklama')
function showReviews() {
  activeTab.value = 'yorumlar'
  void nextTick(() => document.getElementById('urun-sekmeleri')?.scrollIntoView({ behavior: 'smooth' }))
}
const STAR = 'M9 1.5l2.3 4.7 5.2.8-3.8 3.6.9 5.1L9 13.3l-4.6 2.4.9-5.1L1.5 7l5.2-.8z'
</script>

<template>
  <div class="summary">
    <div v-if="product.reviewCount" class="rating">
      <span class="rating__count">{{ product.rating.toFixed(1) }}</span>
      <div class="rating__stars" :aria-label="`5 üzerinden ${product.rating.toFixed(1)} puan`">
        <svg v-for="i in 5" :key="i" width="18" height="17" viewBox="0 0 18 17" aria-hidden="true"><path :d="STAR" :fill="i <= stars ? '#FFDF38' : 'var(--neutral-100)'" /></svg>
      </div>
      <button v-if="!compact" type="button" class="rating__link" @click="showReviews">{{ product.reviewCount }} Değerlendirmeler</button>
    </div>
    <div v-else class="rating rating--empty">
      <div class="rating__stars"><svg v-for="i in 5" :key="i" width="18" height="17" viewBox="0 0 18 17" aria-hidden="true"><path :d="STAR" fill="var(--neutral-100)" /></svg></div>
      <span class="rating__empty">Henüz Yok!</span>
    </div>

    <h1 class="summary__title">{{ product.name }}</h1>
    <div class="summary__price">
      <span v-if="oldPrice" class="summary__old">{{ formatPrice(oldPrice) }}</span>
      <span class="summary__normal">{{ formatPrice(price) }}</span>
    </div>
    <div class="summary__divider" />

    <fieldset v-if="product.variants.length" class="summary__variants">
      <legend>Öğütme Şekli</legend>
      <div class="summary__variant-list">
        <label v-for="v in product.variants" :key="v.id" class="summary__variant" :class="{ 'is-active': v.id === variantId, 'is-disabled': v.stock <= 0 }">
          <input v-model="variantId" type="radio" name="variant" :value="v.id" :disabled="v.stock <= 0" class="visually-hidden">
          {{ v.label }}<small v-if="v.priceDiff"> (+{{ formatPrice(v.priceDiff) }})</small><small v-if="v.stock <= 0"> · Tükendi</small>
        </label>
      </div>
    </fieldset>

    <div class="add-to-cart" :class="{ 'add-to-cart--static': compact }">
      <div class="add-to-cart__container">
        <QuantitySelector v-model="quantity" :min="1" :max="Math.max(1, stock)" size="lg" class="add-to-cart__qty" />
        <BaseButton block class="add-to-cart__button" :disabled="stock <= 0" @click="add">{{ stock > 0 ? 'Sepete Ekle' : 'Tükendi' }}</BaseButton>
      </div>
    </div>

    <div v-if="stock > 0" class="summary__shipment">
      <BaseIcon name="truck" :size="24" />
      <span>Ürün en geç <b>{{ shipDate }}</b> tarihinde kargoya verilecektir.</span>
    </div>
    <NuxtLink v-if="compact" :to="`/urun/${product.slug}`" class="summary__detail">Ürün detayına git →</NuxtLink>
  </div>
</template>

<style scoped>
.rating { display: flex; align-items: center; }
.rating__count { margin-right: 4px; font-size: 14px; font-weight: 500; }
.rating__stars { display: flex; gap: 7px; margin-right: 12px; }
.rating--empty { gap: 12px; }
.rating--empty .rating__stars { gap: 8px; margin-right: 0; }
.rating__empty { color: #888; font-size: 16px; font-weight: 500; }
.rating__link { color: #949494; font-size: 12px; font-weight: 500; text-decoration: underline; }
.summary__title { margin-top: 20px; font-size: 18px; font-weight: 500; line-height: 1.5; }
.summary__price { display: flex; align-items: center; gap: 8px; margin-top: 24px; }
.summary__normal { color: var(--primary-700); font-size: 24px; font-weight: 700; line-height: 140%; }
.summary__old { color: var(--neutral-400); font-size: 16px; font-weight: 500; text-decoration: line-through; }
.summary__divider { display: none; width: 100%; height: 1px; margin: 30px 0; background: var(--neutral-100); }
.summary__variants { margin: 20px 0 0; padding: 0; border: 0; }
.summary__variants legend { margin-bottom: 10px; font-size: 14px; font-weight: 700; }
.summary__variant-list { display: flex; flex-wrap: wrap; gap: 10px; }
.summary__variant { padding: 10px 20px; border-radius: 10px; box-shadow: 0 0 0 1px var(--neutral-100); font-size: 14px; cursor: pointer; }
.summary__variant.is-active { background: var(--primary-100); box-shadow: 0 0 0 2px var(--primary-700); color: var(--primary-700); font-weight: 700; }
.summary__variant.is-disabled { opacity: 0.45; cursor: not-allowed; }
.summary__variant:focus-within { outline: 2px solid var(--primary-700); }
.add-to-cart { position: fixed; bottom: 0; left: 0; z-index: 20; display: flex; width: 100%; padding: 20px var(--mobile-margin); border-top: 1px solid var(--neutral-100); background: var(--white); box-shadow: 0 0 20px #0000000d; }
.add-to-cart--static { position: static; padding: 20px 0 0; border: 0; box-shadow: none; }
.add-to-cart__container { display: flex; align-items: center; gap: 15px; width: 100%; }
.add-to-cart__qty { min-width: 160px; max-width: 160px; }
.add-to-cart__button { height: 47px; font-size: 14px; font-weight: 400; }
.summary__shipment { display: flex; align-items: center; gap: 12px; margin-top: 20px; font-size: 12px; }
.summary__detail { display: inline-block; margin-top: 16px; font-size: 14px; font-weight: 700; color: var(--primary-700); }
@media screen and (min-width: 768px) {
  .rating__count { font-size: 18px; font-weight: 700; }
  .rating__link { font-size: 16px; font-weight: 400; }
  .summary__title { margin-top: 35px; font-size: 28px; }
  .summary__price { gap: 16px; }
  .summary__normal { font-size: 32px; }
  .summary__old { font-size: 24px; }
  .summary__divider { display: block; }
  .add-to-cart { position: static; padding: 20px 0 0; border: 0; box-shadow: none; }
  .add-to-cart__container { gap: 30px; }
  .add-to-cart__qty { min-width: 170px; max-width: 170px; }
  .add-to-cart__button { height: 58px; font-size: 16px; font-weight: 700; }
  .summary__shipment { margin-top: 34px; font-size: 14px; }
}
</style>
