<script setup lang="ts">
/*
 * PAGE: Ana sayfa (SSR). Bölüm sırası hedef sitedeki ana sayfayla aynıdır:
 * Banner → Kategoriler → Haberler ve Fırsatlar → Yeni Çıkanlar → Atölyeler → Çok Satanlar
 * → Hediyelik Kutular → Blog → Instagram → (tam genişlik) Uygulama İndir
 */
import type { HomeData } from '~/types'

usePageSeo({
  title: 'Ana Sayfa',
  description: 'Kahve, çikolata, hediye kutuları ve aksesuarlar. Web Programlama dersi için hazırlanmış e-ticaret ön yüz klonu.'
})
const { data, status, error, refresh } = await useApiData<HomeData>('home', '/home')
// Instagram bölümü: hedef sitenin ana sayfasındaki Instagram görselleri
const INSTA = 'https://kd-prod.sm.mncdn.com/assets/home'
const instagramImages = ['k0667', 'kd_09_240973', 'kd_0151', 'k0263', 'k0359', '154A1880'].map((n) => `${INSTA}/${n}.jpg`)
</script>

<template>
  <div class="home">
    <div v-if="status === 'pending'" class="container home__loading">
      <BaseSkeleton height="420px" radius="20px" />
      <ProductGrid :products="[]" loading />
    </div>
    <ErrorState v-else-if="error || !data" @retry="refresh()" />
    <template v-else>
      <section class="container"><HeroCarousel :banners="data.heroBanners" /></section>
      <section class="container"><CategoryShowcase :categories="data.categories" /></section>
      <section class="container"><NewsBanners :banners="data.newsBanners.slice(0, 2)" /></section>
      <section class="container"><ProductCarousel title="Yeni Çıkanlar" :products="data.newProducts" to="/arama?sort=newest" /></section>

      <section class="container">
        <h2 class="home__title">Atölyeler</h2>
        <NuxtLink to="/atolye" class="home__workshop">
          <img src="/img/banners/banner-6.svg" alt="" loading="lazy">
          <span class="home__workshop-text"><strong>Kahve ve Çikolata Atölyeleri</strong><span>Demleme tekniklerini ve çikolata yapımını uzmanlarla deneyimleyin.</span><span class="home__workshop-cta">Detaylı Bilgi</span></span>
        </NuxtLink>
      </section>

      <section class="container"><ProductCarousel title="Çok Satanlar" :products="data.bestSellers" to="/arama?sort=best-seller" /></section>

      <section class="container">
        <h2 class="home__title">Hediyelik Kutular</h2>
        <div class="home__gifts">
          <NuxtLink to="/kategori/hediye-gonder" class="home__gift-banner">
            <img src="/img/banners/banner-2-m.svg" alt="" loading="lazy">
            <span class="home__gift-text"><strong>Sizin Hediyeniz Sizin Kadar Özel</strong><span>Kendi kutunu oluştur</span><span class="home__workshop-cta">Hediye Gönder</span></span>
          </NuxtLink>
          <ProductCard v-for="p in data.giftProducts.slice(0, 4)" :key="p.id" :product="p" />
        </div>
      </section>

      <section class="container"><BlogSection :posts="data.blogPosts" /></section>
      <section class="container"><InstagramFeed :images="instagramImages" /></section>
      <div class="home__app"><AppPromo /></div>
    </template>
  </div>
</template>

<style scoped>
.home { display: flex; flex-direction: column; gap: 30px; padding-top: 20px; }
.home__loading { display: flex; flex-direction: column; gap: 32px; }
.home__app { margin-bottom: -64px; }
.home__title { margin-bottom: 20px; font-size: 20px; font-weight: 700; line-height: 1.2; }
.home__workshop { position: relative; display: block; aspect-ratio: 1320 / 275; border-radius: 20px; overflow: hidden; color: var(--white); }
.home__workshop img, .home__gift-banner img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.home__workshop-text, .home__gift-text { position: absolute; inset: 0; display: flex; flex-direction: column; justify-content: center; align-items: flex-start; gap: 10px; padding: 0 8%; font-size: 16px; }
.home__workshop-text strong, .home__gift-text strong { font-size: 32px; }
.home__workshop-cta { margin-top: 8px; padding: 10px 24px; border: 2px solid currentColor; border-radius: 100px; font-weight: 700; font-size: 14px; }
.home__gifts { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 15px; }
.home__gift-banner { position: relative; grid-column: 1 / span 2; aspect-ratio: 335 / 495; border-radius: 20px; overflow: hidden; color: var(--white); }
.home__gift-text { justify-content: flex-end; padding: 32px; }
@media screen and (max-width: 767px) {
  .home__workshop { aspect-ratio: 1320 / 400; }
  .home__workshop-text strong, .home__gift-text strong { font-size: 18px; }
  .home__workshop-text { font-size: 12px; }
}
@media screen and (min-width: 768px) {
  .home__title { margin-bottom: 30px; font-size: 24px; }
  .home__gifts { gap: 30px; }
  .home__gift-banner { grid-row: 1 / span 2; aspect-ratio: 630 / 930; }
}
@media screen and (min-width: 1024px) {
  .home { gap: 80px; }
  .home__gifts { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}
@media screen and (min-width: 1440px) {
  .home__gifts { grid-template-columns: repeat(4, minmax(0, 1fr)); }
}
</style>
