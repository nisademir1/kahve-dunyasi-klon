<script setup lang="ts">
// PAGE: Siparişlerim — kullanıcının siparişleri (Firestore orders)
const { orders, loading, error, load } = useOrders()
onMounted(load)
</script>

<template>
  <div class="account-page">
    <BaseHeading :level="1" size="lg">Siparişlerim</BaseHeading>
    <ErrorState v-if="error" :message="error" @retry="load" />
    <div v-else-if="loading" class="account-page__list"><BaseSkeleton v-for="n in 3" :key="n" height="96px" radius="16px" /></div>
    <EmptyState v-else-if="!orders.length" title="Henüz siparişiniz yok" description="Verdiğiniz siparişler burada listelenir." icon="package" button-text="Alışverişe Başla" to="/" />
    <div v-else class="account-page__list"><OrderCard v-for="o in orders" :key="o.id" :order="o" /></div>
  </div>
</template>

<style scoped>
.account-page { display: flex; flex-direction: column; gap: 24px; }
.account-page__list { display: flex; flex-direction: column; gap: 12px; }
</style>
