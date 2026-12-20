<script setup lang="ts">
// PAGE: Sipariş onayı (CSR) — sipariş tamamlandıktan sonra gösterilir
import type { Order } from '~/types'
definePageMeta({ middleware: 'auth' })
useSeoMeta({ title: 'Siparişiniz Alındı', robots: 'noindex' })
const route = useRoute()
const { getById } = useOrders()
const order = ref<Order | null>(null)
const loading = ref(true)
onMounted(async () => {
  order.value = await getById(String(route.params.id))
  loading.value = false
})
</script>

<template>
  <div class="container confirm">
    <div v-if="loading" class="confirm__loading"><BaseSpinner /></div>
    <EmptyState v-else-if="!order" title="Sipariş bulunamadı" icon="package" button-text="Ana Sayfaya Dön" to="/" />
    <div v-else class="confirm__card">
      <span class="confirm__icon"><BaseIcon name="check" :size="48" :stroke-width="2.5" /></span>
      <BaseHeading :level="1" size="xl">Siparişiniz Alındı!</BaseHeading>
      <p>Teşekkür ederiz. <strong>{{ order.id }}</strong> numaralı siparişiniz hazırlanıyor.</p>
      <dl class="confirm__info">
        <div><dt>Teslimat Adresi</dt><dd>{{ order.address.line }}, {{ order.address.district }}/{{ order.address.city }}</dd></div>
        <div><dt>Kargo</dt><dd>{{ order.shipping.name }} ({{ order.shipping.estimatedDays }})</dd></div>
        <div><dt>Ödeme</dt><dd>{{ order.payment.method === 'kart' ? `Kart (**** ${order.payment.cardLast4})` : 'Kapıda Ödeme' }}</dd></div>
        <div><dt>Toplam</dt><dd><BasePrice :value="order.total" /></dd></div>
      </dl>
      <div class="confirm__buttons">
        <BaseButton :to="`/hesabim/siparislerim/${order.id}`" variant="outline">Sipariş Detayı</BaseButton>
        <BaseButton to="/">Alışverişe Devam Et</BaseButton>
      </div>
    </div>
  </div>
</template>

<style scoped>
.confirm { padding: 48px 0; }
.confirm__loading { display: grid; place-items: center; min-height: 300px; color: var(--primary-700); }
.confirm__card { display: flex; flex-direction: column; align-items: center; gap: 16px; max-width: 640px; margin: 0 auto; padding: 48px 32px; border: 1px solid var(--neutral-100); border-radius: var(--radius-xl); text-align: center; font-size: 15px; }
.confirm__icon { display: grid; place-items: center; width: 96px; height: 96px; border-radius: 50%; background: var(--primary-100); color: var(--primary-700); }
.confirm__info { display: flex; flex-direction: column; gap: 10px; width: 100%; margin: 8px 0; padding: 20px; border-radius: var(--radius-md); background: var(--neutral-50); text-align: left; font-size: 14px; }
.confirm__info div { display: flex; justify-content: space-between; gap: 16px; }
.confirm__info dt { color: var(--neutral-600); }
.confirm__info dd { margin: 0; font-weight: 500; text-align: right; }
.confirm__buttons { display: flex; gap: 12px; flex-wrap: wrap; justify-content: center; }
</style>
