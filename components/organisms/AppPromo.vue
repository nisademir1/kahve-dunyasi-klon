<script setup lang="ts">
// ORGANISM: AppPromo — kenardan kenara "Uygulamayı İndir" alanı (beyazdan açık sarıya geçiş, hedef sitedeki telefon görseli)
</script>

<template>
  <section class="app-promo">
    <div class="container app-promo__inner">
      <div class="app-promo__content">
        <h2 class="app-promo__eyebrow">HEMEN İNDİR</h2>
        <p class="app-promo__title">Uygulamamızı İndir, Sana Özel Fırsatları Kaçırma!</p>
        <p class="app-promo__text">Mobil uygulamaya özel indirimler ve sürpriz kampanyalar seni bekliyor. (Bu alan ders projesi için temsilidir.)</p>
        <span class="store-btn app-promo__mobile-btn">Uygulamayı İndir <BaseIcon name="arrow-right" :size="20" /></span>
        <div class="app-promo__stores">
          <span class="store-btn"><BaseIcon name="play-store" :size="22" /> Google Play</span>
          <span class="store-btn"><BaseIcon name="apple" :size="22" /> App Store</span>
          <span class="store-btn"><BaseIcon name="app-gallery" :size="22" /> App Gallery</span>
        </div>
      </div>
      <div class="app-promo__image" aria-hidden="true">
        <img src="https://1cc70113f19cb055.mncdn.com/kahvedunyasi-prod/assets/home/mockup.png" alt="Kahve Dünyası mobil uygulaması" class="app-promo__mockup" loading="lazy">
      </div>
    </div>
  </section>
</template>

<style scoped>
.app-promo { width: 100%; background: linear-gradient(#fff, #fffac4); }
.app-promo__inner { display: flex; flex-direction: column; justify-content: center; }
.app-promo__content { width: 100%; margin: 60px 0; }
.app-promo__eyebrow { color: var(--secondary-700); font-size: 14px; font-weight: 700; line-height: 160%; }
.app-promo__title { margin-top: 20px; font-size: 20px; font-weight: 700; line-height: 150%; }
.app-promo__text { margin-top: 10px; font-size: 14px; line-height: 160%; }
.app-promo__stores { display: none; flex-wrap: wrap; gap: 10px; margin-top: 30px; }
.store-btn { display: inline-flex; align-items: center; gap: 10px; width: fit-content; padding: 12px 17px; border-radius: 100px; background: var(--black); color: var(--white); font-size: 14px; font-weight: 500; }
.app-promo__mobile-btn { margin-top: 30px; }
.app-promo__image { display: flex; justify-content: center; }
.app-promo__mockup { display: block; width: 100%; max-width: 420px; height: auto; margin-inline: auto; }
.phone { width: 230px; height: 360px; padding: 12px 12px 0; border-radius: 36px 36px 0 0; background: #1a1a1a; }
.phone__screen { display: flex; flex-direction: column; align-items: center; gap: 14px; height: 100%; padding-top: 40px; border-radius: 26px 26px 0 0; background: var(--primary-700); }
.phone__screen span { width: 70%; height: 44px; border-radius: 12px; background: #ffffff30; }
@media screen and (min-width: 768px) {
  .app-promo__inner { flex-direction: row; align-items: flex-end; }
  .app-promo__content { width: 50%; align-self: center; }
  .app-promo__eyebrow { font-size: 20px; }
  .app-promo__title { margin-top: 27px; font-size: 36px; }
  .app-promo__text { margin-top: 16px; font-size: 16px; font-weight: 500; }
  .app-promo__stores { display: flex; margin-top: 50px; }
  .app-promo__mobile-btn { display: none; }
  .app-promo__image { width: 50%; padding-top: 40px; }
}
</style>
