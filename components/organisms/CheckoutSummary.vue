<script setup lang="ts">
// ORGANISM: CheckoutSummary — sepet ve ödeme sayfalarındaki sipariş özeti kutusu
withDefaults(defineProps<{ shippingFee?: number | null; buttonText?: string; buttonTo?: string; loading?: boolean; disabled?: boolean; showItems?: boolean }>(), {
  shippingFee: null, buttonText: '', buttonTo: undefined, loading: false, disabled: false, showItems: false
})
const emit = defineEmits<{ action: [] }>()
const cart = useCartStore()
</script>

<template>
  <aside class="summary" aria-label="Sipariş özeti">
    <h2 class="summary__title">Sipariş Özeti</h2>
    <ul v-if="showItems" class="summary__items">
      <li v-for="i in cart.items" :key="`${i.productId}-${i.variantId}`"><span>{{ i.quantity }} × {{ i.name }}</span><BasePrice :value="i.unitPrice * i.quantity" /></li>
    </ul>
    <dl class="summary__rows">
      <div><dt>Ürünler ({{ cart.count }})</dt><dd><BasePrice :value="cart.subtotal" /></dd></div>
      <div>
        <dt>Kargo</dt>
        <dd>
          <template v-if="shippingFee === null">Sonraki adımda hesaplanır</template>
          <span v-else-if="shippingFee === 0" class="summary__free">Ücretsiz</span>
          <BasePrice v-else :value="shippingFee" />
        </dd>
      </div>
      <div class="summary__total"><dt>Toplam</dt><dd><BasePrice :value="cart.subtotal + (shippingFee ?? 0)" /></dd></div>
    </dl>
    <p v-if="cart.remainingForFreeShipping > 0" class="summary__hint">{{ formatPrice(cart.remainingForFreeShipping) }} daha ekleyin, kargo ücretsiz olsun.</p>
    <BaseButton v-if="buttonText && buttonTo" :to="buttonTo" block size="lg">{{ buttonText }}</BaseButton>
    <BaseButton v-else-if="buttonText" block size="lg" :loading="loading" :disabled="disabled" @click="emit('action')">{{ buttonText }}</BaseButton>
    <PaymentIcons class="summary__payments" />
  </aside>
</template>

<style scoped>
.summary { position: sticky; top: 140px; display: flex; flex-direction: column; gap: 16px; padding: 24px; border: 1px solid var(--neutral-100); border-radius: var(--radius-lg); background: var(--white); }
.summary__title { font-size: 18px; font-weight: 700; }
.summary__items { display: flex; flex-direction: column; gap: 10px; padding-bottom: 12px; border-bottom: 1px solid var(--neutral-100); font-size: 13px; }
.summary__items li { display: flex; justify-content: space-between; gap: 12px; }
.summary__rows { display: flex; flex-direction: column; gap: 12px; margin: 0; font-size: 14px; }
.summary__rows div { display: flex; justify-content: space-between; gap: 12px; }
.summary__rows dd { margin: 0; text-align: right; }
.summary__free { color: var(--primary-700); font-weight: 700; }
.summary__total { padding-top: 12px; border-top: 1px solid var(--neutral-100); font-size: 18px; font-weight: 700; }
.summary__hint { font-size: 12px; color: var(--secondary-700); }
.summary__payments { justify-content: center; }
</style>
