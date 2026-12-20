<script setup lang="ts">
// PAGE: Ödeme 2. adım — kargo yöntemi seçimi (seçenekler Express API'den gelir)
import type { ShippingMethod } from '~/types'
definePageMeta({ checkoutStep: 'kargo', middleware: 'checkout-step' })
const checkout = useCheckoutStore()
const cart = useCartStore()
const router = useRouter()
const { data: methods, status, error, refresh } = useApiData<ShippingMethod[]>('shipping-methods', '/shipping-methods', undefined, { default: () => [], server: false })

const selected = computed({
  get: () => checkout.shipping?.id ?? '',
  set: (id: string) => (checkout.shipping = methods.value?.find((m) => m.id === id) ?? null)
})
const feeOf = (m: ShippingMethod) => (m.freeOver !== null && cart.subtotal >= m.freeOver ? 0 : m.price)
</script>

<template>
  <div class="step">
    <section class="step__main">
      <BaseHeading :level="1" size="md" class="step__title">Kargo Seçimi</BaseHeading>
      <p class="step__address"><BaseIcon name="map-pin" :size="18" /> {{ checkout.address?.title }}: {{ checkout.address?.line }}, {{ checkout.address?.district }}/{{ checkout.address?.city }} <NuxtLink to="/odeme/adres">Değiştir</NuxtLink></p>
      <ErrorState v-if="error" @retry="refresh()" />
      <div v-else-if="status === 'pending'" class="step__list"><BaseSkeleton v-for="n in 3" :key="n" height="72px" radius="12px" /></div>
      <div v-else class="step__list" role="radiogroup" aria-label="Kargo yöntemi">
        <div v-for="m in methods" :key="m.id" class="step__option" :class="{ 'is-selected': selected === m.id }">
          <BaseRadio v-model="selected" :value="m.id" name="shipping">
            <span class="step__option-body">
              <span><strong>{{ m.name }}</strong><small>{{ m.description }} · {{ m.estimatedDays }}</small></span>
              <span v-if="feeOf(m) === 0" class="step__free">Ücretsiz</span>
              <BasePrice v-else :value="feeOf(m)" />
            </span>
          </BaseRadio>
        </div>
      </div>
    </section>
    <CheckoutSummary show-items :shipping-fee="checkout.shipping ? checkout.shippingFee : null" button-text="Ödeme Adımına Geç" :disabled="!checkout.shipping" @action="router.push('/odeme/odeme-bilgileri')" />
  </div>
</template>

<style scoped>
.step { display: grid; grid-template-columns: 1fr 360px; gap: 32px; align-items: start; }
.step__main { padding: 28px; border-radius: var(--radius-lg); background: var(--white); }
.step__title { margin-bottom: 12px; }
.step__address { display: flex; align-items: center; flex-wrap: wrap; gap: 6px; margin-bottom: 20px; font-size: 13px; color: var(--neutral-600); }
.step__address a { color: var(--primary-700); font-weight: 700; }
.step__list { display: flex; flex-direction: column; gap: 12px; }
.step__option { padding: 18px 20px; border: 1px solid var(--neutral-100); border-radius: var(--radius-md); }
.step__option.is-selected { border-color: var(--primary-700); background: var(--primary-100); }
.step__option-body { display: flex; justify-content: space-between; align-items: center; gap: 12px; font-size: 14px; }
.step__option-body > span:first-child { display: flex; flex-direction: column; gap: 4px; }
.step__option-body small { color: var(--neutral-600); }
.step__free { font-weight: 700; color: var(--primary-700); }
@media (max-width: 1023px) {
  .step { grid-template-columns: 1fr; }
}
</style>
