<script setup lang="ts">
// ORGANISM: NewsBanners — "Haberler ve Fırsatlar": yan yana iki geniş kampanya görseli (kaydırılabilir)
import type { Banner } from '~/types'
defineProps<{ banners: Banner[] }>()
// Görsel açılamazsa kırık resim ikonu yerine bej zemin görünsün
function onImgError(e: Event) {
  (e.target as HTMLImageElement).style.visibility = 'hidden'
}
</script>

<template>
  <SliderSection title="Haberler Ve Fırsatlar" link="/kampanya" fill>
    <NuxtLink v-for="b in banners" :key="b.id" :to="b.link" class="news">
      <img :src="b.image" :alt="b.title" class="news__img" loading="lazy" @error="onImgError">
      <span v-if="b.subtitle" class="news__text"><strong>{{ b.title }}</strong><span>{{ b.subtitle }}</span></span>
    </NuxtLink>
  </SliderSection>
</template>

<style scoped>
.news { position: relative; display: block; aspect-ratio: 645 / 269; border-radius: 20px; overflow: hidden; color: var(--white); }
.news__img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.news__text { position: absolute; inset: 0; display: flex; flex-direction: column; justify-content: center; align-items: center; gap: 8px; text-align: center; font-size: 16px; }
.news__text strong { font-size: 28px; letter-spacing: 1px; text-transform: uppercase; }
@media (max-width: 767px) {
  .news { aspect-ratio: 303 / 184; }
  .news__text strong { font-size: 18px; }
  .news__text { font-size: 13px; }
}
</style>
