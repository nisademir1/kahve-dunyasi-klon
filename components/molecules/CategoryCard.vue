<script setup lang="ts">
// MOLECULE: CategoryCard — ana sayfadaki çerçeveli kategori kartı: başlık, "İncele" butonu ve sağ altta görsel
defineProps<{ name: string; image: string; to: string }>()
</script>

<template>
  <NuxtLink :to="to" class="cat-card">
    <img :src="image" alt="" class="cat-card__img" loading="lazy">
    <span class="cat-card__title">{{ name.toLocaleUpperCase('tr-TR') }}</span>
    <span class="cat-card__btn">İncele</span>
  </NuxtLink>
</template>

<style scoped>
.cat-card { position: relative; display: flex; flex-direction: column; justify-content: space-between; align-items: flex-start; width: 100%; aspect-ratio: 3 / 2; padding: 20px; border: 1px solid var(--neutral-50); border-radius: 15px; color: var(--black); overflow: hidden; background: linear-gradient(135deg, #f7f5f2 0%, #e9e4dd 100%); }
.cat-card__img { position: absolute; right: 2%; bottom: 0; width: 70%; height: 92%; object-fit: contain; object-position: right bottom; transition: transform 0.4s; }
.cat-card:hover .cat-card__img { transform: scale(1.04); }
.cat-card__title, .cat-card__btn { position: relative; z-index: 1; }
.cat-card__title { font-size: 16px; font-weight: 700; line-height: 140%; }
.cat-card__btn { display: inline-flex; justify-content: center; align-items: center; min-height: 42px; padding: 8px 16px; border: 1px solid #ffffff99; border-radius: 100px; background: #ffffff66; backdrop-filter: blur(4px); font-size: 14px; font-weight: 500; }
.cat-card:hover .cat-card__btn { border-color: var(--black); }
@media screen and (min-width: 768px) {
  .cat-card__title { font-size: 18px; }
  .cat-card__btn { padding: 10px 20px; font-size: 16px; }
}
</style>
