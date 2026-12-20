<script setup lang="ts">
// PAGE: Sipariş detayı (iç içe dinamik rota) — /hesabim/siparislerim/KD-20261219-1234
import type { Order } from '~/types'
const route = useRoute()
const { getById } = useOrders()
const order = ref<Order | null>(null)
const loading = ref(true)
onMounted(async () => {
  order.value = await getById(String(route.params.id))
  loading.value = false
})
const steps = ['hazirlaniyor', 'kargoda', 'teslim-edildi'] as const
</script>

<template>
  <div class="account-page">
    <NuxtLink to="/hesabim/siparislerim" class="account-page__back">← Siparişlerim</NuxtLink>
    <div v-if="loading"><BaseSkeleton height="300px" radius="16px" /></div>
    <EmptyState v-else-if="!order" title="Sipariş bulunamadı" icon="package" button-text="Siparişlerime Dön" to="/hesabim/siparislerim" />
    <template v-else>
      <header class="account-page__head">
        <BaseHeading :level="1" size="lg">Sipariş {{ order.id }}</BaseHeading>
        <span>{{ formatDate(order.createdAt) }}</span>
      </header>
      <ol v-if="order.status !== 'iptal'" class="tracking">
        <li v-for="(s, i) in steps" :key="s" :class="{ 'is-done': steps.indexOf(order.status as (typeof steps)[number]) >= i }">
          <span class="tracking__dot" />{{ ORDER_STATUS_LABELS[s] }}
        </li>
      </ol>
      <section class="account-page__box">
        <h2>Ürünler</h2>
        <CartItemRow v-for="i in order.items" :key="`${i.productId}-${i.variantId}`" :item="i" readonly />
      </section>
      <div class="account-page__grid">
        <section class="account-page__box">
          <h2>Teslimat Adresi</h2>
          <p><strong>{{ order.address.fullName }}</strong> · {{ order.address.phone }}</p>
          <p>{{ order.address.line }}</p>
          <p>{{ order.address.district }} / {{ order.address.city }}</p>
        </section>
        <section class="account-page__box">
          <h2>Ödeme Özeti</h2>
          <dl class="account-page__sum">
            <div><dt>Ürünler</dt><dd><BasePrice :value="order.subtotal" /></dd></div>
            <div><dt>Kargo ({{ order.shipping.name }})</dt><dd>{{ order.shippingFee === 0 ? 'Ücretsiz' : formatPrice(order.shippingFee) }}</dd></div>
            <div><dt>Ödeme</dt><dd>{{ order.payment.method === 'kart' ? `Kart **** ${order.payment.cardLast4}` : 'Kapıda Ödeme' }}</dd></div>
            <div class="is-total"><dt>Toplam</dt><dd><BasePrice :value="order.total" /></dd></div>
          </dl>
        </section>
      </div>
    </template>
  </div>
</template>

<style scoped>
.account-page { display: flex; flex-direction: column; gap: 24px; }
.account-page__back { font-size: 14px; font-weight: 700; color: var(--primary-700); }
.account-page__head { display: flex; justify-content: space-between; align-items: baseline; flex-wrap: wrap; gap: 8px; font-size: 14px; color: var(--neutral-600); }
.account-page__box { padding: 24px; border: 1px solid var(--neutral-100); border-radius: var(--radius-lg); font-size: 14px; line-height: 22px; }
.account-page__box h2 { margin-bottom: 8px; font-size: 16px; }
.account-page__grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
.account-page__sum { display: flex; flex-direction: column; gap: 8px; margin: 0; }
.account-page__sum div { display: flex; justify-content: space-between; gap: 12px; }
.account-page__sum dd { margin: 0; }
.account-page__sum .is-total { padding-top: 8px; border-top: 1px solid var(--neutral-100); font-weight: 700; font-size: 16px; }
.tracking { display: flex; justify-content: space-between; padding: 0; list-style: none; }
.tracking li { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 8px; font-size: 13px; color: var(--neutral-400); position: relative; }
.tracking li + li::before { content: ''; position: absolute; top: 9px; right: 50%; width: 100%; height: 2px; background: var(--neutral-100); z-index: -1; }
.tracking li.is-done { color: var(--primary-700); font-weight: 700; }
.tracking li.is-done + li.is-done::before { background: var(--primary-700); }
.tracking__dot { width: 20px; height: 20px; border-radius: 50%; border: 2px solid currentColor; background: var(--white); }
.is-done .tracking__dot { background: var(--primary-700); }
@media (max-width: 767px) {
  .account-page__grid { grid-template-columns: 1fr; }
}
</style>
