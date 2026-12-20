<script setup lang="ts">
/*
 * TEMPLATE: checkout — ödeme adımları için dikkat dağıtmayan düzen: logo, adım göstergesi,
 * güvenli ödeme notu. Menü ve footer bağlantıları gösterilmez.
 */
const route = useRoute()
const current = computed(() => route.meta.checkoutStep ?? 'adres')
</script>

<template>
  <div class="checkout-layout">
    <header class="checkout-layout__header">
      <div class="container checkout-layout__bar">
        <NuxtLink to="/sepet" class="checkout-layout__back"><BaseIcon name="arrow-left" :size="20" /> Sepete Dön</NuxtLink>
        <NuxtLink to="/"><BaseLogo /></NuxtLink>
        <span class="checkout-layout__secure"><BaseIcon name="shield" :size="20" /> Güvenli Ödeme</span>
      </div>
      <div class="container checkout-layout__steps">
        <StepIndicator :steps="CHECKOUT_STEPS" :current="current" />
      </div>
    </header>
    <main class="container checkout-layout__main"><slot /></main>
    <AddressFormModal />
  </div>
</template>

<style scoped>
.checkout-layout { min-height: 100vh; background: var(--neutral-50); }
.checkout-layout__header { background: var(--white); border-bottom: 1px solid var(--neutral-100); }
.checkout-layout__bar { display: flex; justify-content: space-between; align-items: center; height: 72px; }
.checkout-layout__back, .checkout-layout__secure { display: inline-flex; align-items: center; gap: 6px; font-size: 14px; font-weight: 500; min-width: 140px; }
.checkout-layout__secure { justify-content: flex-end; color: var(--primary-700); }
.checkout-layout__steps { padding: 16px 0 24px; }
.checkout-layout__main { padding: 32px 0 64px; }
@media (max-width: 600px) {
  .checkout-layout__secure { display: none; }
  .checkout-layout__back { min-width: 0; font-size: 0; }
}
</style>
