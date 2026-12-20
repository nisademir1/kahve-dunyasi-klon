<script setup lang="ts">
// MOLECULE: ReviewItem — tek bir ürün yorumu
import type { Review } from '~/types'
withDefaults(defineProps<{ review: Review; showProduct?: boolean; removable?: boolean }>(), { showProduct: false, removable: false })
const emit = defineEmits<{ remove: [] }>()
</script>

<template>
  <article class="review">
    <header class="review__head">
      <BaseRating :value="review.rating" :size="16" />
      <strong class="review__user">{{ review.userName }}</strong>
      <time class="review__date" :datetime="review.createdAt">{{ formatDate(review.createdAt) }}</time>
    </header>
    <p v-if="showProduct" class="review__product">{{ review.productName }}</p>
    <p class="review__comment">{{ review.comment }}</p>
    <button v-if="removable" type="button" class="review__remove" @click="emit('remove')">Yorumu Sil</button>
  </article>
</template>

<style scoped>
.review { display: flex; flex-direction: column; gap: 8px; padding: 20px 0; border-bottom: 1px solid var(--neutral-100); }
.review__head { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; }
.review__user { font-size: 14px; }
.review__date { font-size: 12px; color: var(--neutral-500); margin-left: auto; }
.review__product { font-size: 13px; font-weight: 700; color: var(--primary-700); }
.review__comment { font-size: 14px; line-height: 22px; }
.review__remove { align-self: flex-start; font-size: 13px; color: var(--error-700); }
</style>
