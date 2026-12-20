<script setup lang="ts">
/*
 * MOLECULE: CartItemRow — sepet satırı (hedef sitedeki tasarım): çerçeveli görsel, ürün adı, fiyat,
 * adet seçici, sağ üstte çöp kutusu. Store'a erişmez; değişiklikleri olaylarla bildirir.
 */
import type { CartItem } from '~/types'
const props = withDefaults(defineProps<{ item: CartItem; size?: 'small' | 'medium' | 'large'; readonly?: boolean; max?: number }>(), { size: 'large', readonly: false, max: 99 })
const emit = defineEmits<{ 'update:quantity': [quantity: number]; remove: []; navigate: [] }>()
const quantity = computed({ get: () => props.item.quantity, set: (v: number) => (v <= 0 ? emit('remove') : emit('update:quantity', v)) })
</script>

<template>
  <article class="cart-item" :class="`cart-item--${size}`">
    <NuxtLink :to="`/urun/${item.slug}`" class="cart-item__image" @click="emit('navigate')"><BaseImage :src="item.image" :alt="item.name" /></NuxtLink>
    <div class="cart-item__info">
      <NuxtLink :to="`/urun/${item.slug}`" class="cart-item__name" @click="emit('navigate')"><b>{{ item.name }}</b></NuxtLink>
      <div class="cart-item__price"><span class="cart-item__normal">{{ formatPrice(item.unitPrice * item.quantity) }}</span></div>
      <QuantitySelector v-if="!readonly" v-model="quantity" :min="0" :max="max" class="cart-item__qty" />
      <span v-else class="cart-item__count">{{ item.quantity }} Adet</span>
    </div>
    <button v-if="!readonly" type="button" class="cart-item__delete" aria-label="Ürünü sepetten çıkar" @click="emit('remove')"><BaseIcon name="trash" :size="24" /></button>
  </article>
</template>

<style scoped>
.cart-item { position: relative; display: flex; align-items: flex-start; gap: 10px; }
.cart-item__image { position: relative; flex: 0 0 80px; height: 80px; padding: 10px; border: 1px solid var(--neutral-300); border-radius: 10px; overflow: hidden; }
.cart-item__image :deep(img) { border-radius: 10px; }
.cart-item__info { display: flex; flex: 1; flex-direction: column; min-width: 0; }
.cart-item__name { width: calc(100% - 24px); color: var(--black); font-size: 12px; line-height: 150%; }
.cart-item__name b { font-weight: 500; }
.cart-item__name:hover { text-decoration: underline; }
.cart-item__price { margin-top: 10px; }
.cart-item__normal { color: var(--primary-700); font-size: 14px; font-weight: 700; line-height: 140%; }
.cart-item__qty { width: 120px; min-width: 120px; min-height: 40px; margin-top: 20px; }
.cart-item__count { margin-top: 8px; color: var(--neutral-400); font-size: 13px; }
.cart-item__delete { position: absolute; right: 0; color: var(--neutral-400); }
.cart-item__delete:hover { color: var(--error-700); }
.cart-item--medium .cart-item__image { flex-basis: 100px; height: 100px; }
.cart-item--medium .cart-item__name { font-size: 14px; }
.cart-item--medium .cart-item__normal { font-size: 16px; }
.cart-item--medium .cart-item__qty { margin-top: 17px; }
@media screen and (min-width: 768px) {
  .cart-item { gap: 24px; }
  .cart-item--large .cart-item__image { flex-basis: 120px; height: 120px; border-radius: 15px; }
  .cart-item--large .cart-item__name { font-size: 18px; }
  .cart-item--large .cart-item__normal { font-size: 18px; }
}
</style>
