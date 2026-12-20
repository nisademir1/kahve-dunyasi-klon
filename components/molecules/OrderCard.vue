<script setup lang="ts">
// MOLECULE: OrderCard — siparişlerim listesindeki tek sipariş özeti
import type { Order } from '~/types'
defineProps<{ order: Order }>()
</script>

<template>
  <NuxtLink :to="`/hesabim/siparislerim/${order.id}`" class="order-card">
    <div class="order-card__images">
      <BaseImage v-for="item in order.items.slice(0, 3)" :key="`${item.productId}-${item.variantId}`" :src="item.image" :alt="item.name" class="order-card__img" />
      <span v-if="order.items.length > 3" class="order-card__more">+{{ order.items.length - 3 }}</span>
    </div>
    <dl class="order-card__info">
      <div><dt>Sipariş No</dt><dd>{{ order.id }}</dd></div>
      <div><dt>Tarih</dt><dd>{{ formatDate(order.createdAt) }}</dd></div>
      <div><dt>Tutar</dt><dd><BasePrice :value="order.total" /></dd></div>
    </dl>
    <span class="order-card__status" :class="`is-${order.status}`">{{ ORDER_STATUS_LABELS[order.status] }}</span>
    <BaseIcon name="chevron-right" :size="20" />
  </NuxtLink>
</template>

<style scoped>
.order-card { display: flex; align-items: center; gap: 20px; padding: 20px; border: 1px solid var(--neutral-100); border-radius: var(--radius-lg); transition: border-color var(--transition); }
.order-card:hover { border-color: var(--primary-700); }
.order-card__images { display: flex; gap: 6px; align-items: center; }
.order-card__img { width: 56px; height: 56px; border-radius: 10px; overflow: hidden; background: var(--neutral-50); }
.order-card__more { font-size: 13px; color: var(--neutral-500); }
.order-card__info { flex: 1; display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin: 0; }
.order-card__info dt { font-size: 12px; color: var(--neutral-500); }
.order-card__info dd { margin: 2px 0 0; font-size: 14px; font-weight: 500; }
.order-card__status { padding: 6px 12px; border-radius: var(--radius-pill); font-size: 12px; font-weight: 700; background: var(--tertiary-100); color: #8a6d00; }
.order-card__status.is-kargoda { background: var(--primary-100); color: var(--primary-700); }
.order-card__status.is-teslim-edildi { background: #e8f8ee; color: #1f7a3f; }
.order-card__status.is-iptal { background: var(--secondary-100); color: var(--secondary-700); }
@media (max-width: 767px) {
  .order-card { flex-wrap: wrap; }
  .order-card__info { grid-template-columns: 1fr 1fr; flex-basis: 100%; order: 3; }
}
</style>
