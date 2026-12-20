<script setup lang="ts">
// PAGE: Yorumlarım / değerlendirmelerim (Firestore reviews)
import type { Review } from '~/types'
const { mine, remove } = useReviews()
const toast = useToast()
const reviews = ref<Review[]>([])
const loading = ref(true)
async function load() {
  loading.value = true
  reviews.value = await mine()
  loading.value = false
}
onMounted(load)
async function onRemove(id: string) {
  await remove(id)
  toast.info('Yorum silindi.')
  await load()
}
</script>

<template>
  <div class="account-page">
    <BaseHeading :level="1" size="lg">Yorumlarım</BaseHeading>
    <div v-if="loading"><BaseSkeleton v-for="n in 3" :key="n" height="80px" /></div>
    <EmptyState v-else-if="!reviews.length" title="Henüz yorum yapmadınız" description="Satın aldığınız ürünleri ürün sayfasından değerlendirebilirsiniz." icon="star" />
    <div v-else>
      <ReviewItem v-for="r in reviews" :key="r.id" :review="r" show-product removable @remove="onRemove(r.id)" />
    </div>
  </div>
</template>

<style scoped>
.account-page { display: flex; flex-direction: column; gap: 24px; }
</style>
