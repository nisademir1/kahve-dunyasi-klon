<script setup lang="ts">
// ORGANISM: InfoHero — bilgi sayfalarının üst alanı (Hikayemiz sayfasındaki banner düzeni): sayfa yolu, başlık, metin, görsel
defineProps<{ crumb: string; title: string; text: string; image: string }>()
</script>

<template>
  <section class="info-hero">
    <div class="container info-hero__inner">
      <div class="info-hero__text">
        <BreadcrumbNav :items="[{ label: crumb }]" />
        <h1 class="info-hero__title">{{ title }}</h1>
        <p class="info-hero__desc">{{ text }}</p>
      </div>
      <img :src="image" alt="" class="info-hero__image">
    </div>
  </section>
</template>

<style scoped>
.info-hero { background: #f4eee0 url(/img/about/hero-bg.svg) center / cover no-repeat; }
.info-hero__inner { display: flex; flex-direction: column; gap: 30px; padding: 30px 0; }
.info-hero__text { display: flex; flex-direction: column; gap: 20px; }
.info-hero__title { font-size: 28px; font-weight: 700; line-height: 1.25; }
.info-hero__desc { font-size: 16px; line-height: 160%; color: var(--neutral-800); }
.info-hero__image { width: 100%; border-radius: 20px; aspect-ratio: 4 / 3; object-fit: cover; }
@media screen and (min-width: 1024px) {
  .info-hero__inner { flex-direction: row; align-items: center; gap: 80px; padding: 60px 0; }
  .info-hero__text, .info-hero__image { flex: 1; min-width: 0; }
  .info-hero__title { font-size: 44px; }
  .info-hero__desc { font-size: 18px; }
}
</style>
