<script setup lang="ts">
/*
 * PAGE: Siparişini Sorgula (CSR) — /siparis-sorgula
 * Sipariş numarasıyla Firestore'daki siparişi bulur. Firestore kuralları gereği yalnızca giriş yapmış
 * kullanıcı kendi siparişini görebilir; giriş yapılmamışsa giriş penceresi önerilir.
 */
import type { Order } from '~/types'
definePageMeta({ layout: 'auth' })
useSeoMeta({ title: 'Siparişini Sorgula', robots: 'noindex' })
const auth = useAuthStore()
const ui = useUiStore()
const { getById } = useOrders()
const orderNo = ref('')
const result = ref<Order | null>(null)
const notFound = ref(false)
const loading = ref(false)
const valid = computed(() => /^KD-\d{8}-\d{4}$/i.test(orderNo.value.trim()))

async function query() {
  if (!valid.value) return
  notFound.value = false
  result.value = null
  if (!auth.isLoggedIn) {
    ui.openModal('login')
    return
  }
  loading.value = true
  result.value = await getById(orderNo.value.trim().toUpperCase())
  notFound.value = !result.value
  loading.value = false
}
</script>

<template>
  <div>
    <NuxtLink to="/" class="track__close" aria-label="Kapat"><BaseIcon name="close" :size="24" /></NuxtLink>
    <h1 class="track__title">Siparişini Sorgula</h1>
    <span class="track__desc">Lütfen Sipariş Numaranızı Girin</span>
    <form class="track__form" novalidate @submit.prevent="query">
      <FormField label="Sipariş Numarası" for="track-no" hint="Örnek: KD-20261219-1234">
        <BaseInput id="track-no" v-model="orderNo" placeholder="Sipariş Numarası" />
      </FormField>
      <div class="track__button"><BaseButton type="submit" block :disabled="!valid" :loading="loading">Sorgula</BaseButton></div>
    </form>
    <ClientOnly>
      <p v-if="!auth.isLoggedIn" class="track__hint">Siparişinizi görüntülemek için <button type="button" @click="ui.openModal('login')">giriş yapmanız</button> gerekir.</p>
    </ClientOnly>
    <div v-if="result" class="track__result" role="status">
      <p><b>Sipariş No:</b> {{ result.id }}</p>
      <p><b>Durum:</b> {{ ORDER_STATUS_LABELS[result.status] }}</p>
      <p><b>Tarih:</b> {{ formatDate(result.createdAt) }}</p>
      <p><b>Tutar:</b> {{ formatPrice(result.total) }}</p>
      <NuxtLink :to="`/hesabim/siparislerim/${result.id}`">Sipariş detayına git →</NuxtLink>
    </div>
    <p v-else-if="notFound" class="track__error" role="alert">Bu numarayla size ait bir sipariş bulunamadı.</p>
    <div class="track__bottom" />
    <LoginModal />
  </div>
</template>

<style scoped>
.track__close {
  z-index: 1;
  position: absolute;
  top: 10px;
  right: 10px;
}
.track__title {
  width: 100%;
  margin-top: 51px;
  text-align: center;
  font-size: 20px;
  font-weight: 700;
}
.track__desc {
  display: block;
  margin: 30px 0 24px;
  color: var(--neutral-400);
  text-align: center;
  font-size: 14px;
}
.track__button {
  display: flex;
  justify-content: center;
  padding: 24px 0 0;
}
.track__button :deep(.btn) {
  font-size: 14px;
}
@media screen and (min-width: 768px) {
  .track__button :deep(.btn) {
    font-size: 18px;
  }
}
.track__result {
  display: grid;
  gap: 6px;
  margin-top: 24px;
  padding: 16px 20px;
  border-radius: 15px;
  background: var(--primary-100);
  color: var(--primary-700);
  font-size: 14px;
}
.track__result small {
  color: var(--neutral-400);
}
.track__bottom {
  height: 40px;
}
@media screen and (min-width: 768px) {
  .track__title {
    font-size: 24px;
  }
  .track__desc {
    font-size: 16px;
  }
}
.track__hint { margin-top: 16px; font-size: 13px; text-align: center; color: var(--neutral-600); }
.track__hint button { color: var(--primary-700); font-weight: 700; text-decoration: underline; }
.track__error { margin-top: 20px; color: var(--error-700); font-size: 14px; text-align: center; }
.track__result a { font-weight: 700; color: var(--primary-700); }
</style>
