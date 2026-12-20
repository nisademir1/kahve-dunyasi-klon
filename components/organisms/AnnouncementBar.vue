<script setup lang="ts">
/*
 * ORGANISM: AnnouncementBar — sayfanın en üstündeki kapatılabilir duyuru alanı.
 * Hedef sitedeki yerleşim: gri zemin, ortada ücretsiz kargo yazısı, solda turkuaz kurumsal alan (≥1440px).
 */
const visible = useState('announcement-visible', () => true)
const limit = FREE_SHIPPING_LIMIT
</script>

<template>
  <div v-if="visible" class="top-banner">
    <svg class="top-banner__left-bg" viewBox="0 0 520 80" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 0H480L520 40L480 80H0Z" fill="#005e5b" />
    </svg>
    <svg class="top-banner__right-bg" viewBox="0 0 400 80" aria-hidden="true">
      <g fill="none" stroke="#e7e7e7" stroke-width="1.5">
        <circle cx="330" cy="10" r="60" />
        <circle cx="250" cy="70" r="44" />
        <path d="M120 80c30-40 70-40 100 0M300 80c20-30 50-30 70 0" />
      </g>
    </svg>
    <div class="top-banner__content">
      <div class="top-banner__left">
        <p>Kurumsal hediyeler, kurumlara özel fiyatlarıyla</p>
        <NuxtLink to="/kurumsal-hediyeler">bizimle iletişime geçin</NuxtLink>
      </div>
      <span class="top-banner__center">{{ limit }} TL VE ÜZERİ SİPARİŞLERİNİZDE <b>KARGO BEDAVA!</b></span>
      <div class="top-banner__placeholder" />
    </div>
    <button type="button" class="top-banner__close" aria-label="Duyuruyu kapat" @click="visible = false">
      <BaseIcon name="close" :size="20" />
    </button>
  </div>
</template>

<style scoped>
.top-banner { position: relative; background-color: var(--neutral-50); }
.top-banner__content { position: relative; z-index: 2; display: flex; justify-content: space-between; align-items: center; min-height: 50px; max-height: 50px; margin: 0 20px; }
.top-banner__left { display: none; color: var(--white); font-size: 16px; }
.top-banner__left a { color: var(--tertiary-700); letter-spacing: 2px; font-size: 14px; font-weight: 500; text-decoration: underline; }
.top-banner__center { padding-right: 20px; font-size: 12px; font-weight: 500; }
.top-banner__center b { color: var(--secondary-700); font-weight: 700; }
.top-banner__placeholder { width: 1px; }
.top-banner__left-bg, .top-banner__right-bg { position: absolute; top: 0; z-index: 1; display: none; height: 100%; }
.top-banner__left-bg { left: 0; width: 520px; }
.top-banner__right-bg { right: 0; width: 400px; }
.top-banner__close { position: absolute; top: 10px; right: 10px; z-index: 2; display: none; }
@media screen and (min-width: 768px) {
  .top-banner__content { min-height: 80px; max-height: 80px; margin: 0 60px; }
  .top-banner__center { text-align: center; padding-right: 0; font-size: 18px; }
  .top-banner__right-bg, .top-banner__close { display: block; }
}
@media screen and (min-width: 1440px) {
  .top-banner__left, .top-banner__left-bg { display: block; }
}
</style>
