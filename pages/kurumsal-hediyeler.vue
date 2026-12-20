<script setup lang="ts">
/*
 * PAGE: Kurumsal Hediyeler (SSG) — /kurumsal-hediyeler
 * Hedef sitedeki düzen: solda açık gri zeminde sayfa yolu, başlık ve açıklama (kahve çekirdeği deseni, dalga);
 * sağda teklif formu.
 */
usePageSeo({ title: 'Kurumsal Hediyeler', description: 'Kurumlara özel kahve ve çikolata hediyeleri için teklif alın.' })
const patterns = { '--bean': 'url(/img/patterns/bean.svg)', '--wave': 'url(/img/patterns/wave.svg)' }
</script>

<template>
  <div class="corp" :style="patterns">
    <div class="corp__left">
      <BreadcrumbNav :items="[{ label: 'Kurumsal Hediyeler' }]" />
      <div class="corp__content">
        <h1>Kurumsal Hediyeler</h1>
        <h3>Ekibinize ve müşterilerinize lezzetli bir teşekkür</h3>
        <p>Yılbaşı, bayram ve özel günler için kahve ve çikolatadan oluşan hediye kutularını kurumunuza özel fiyatlarla hazırlıyoruz. Kutularınızı logonuz ve mesajınızla kişiselleştirebilirsiniz.</p>
        <p>Size uygun seçenekleri anlatabilmemiz için yandaki formu doldurmanız yeterli; ekibimiz kısa süre içinde sizinle iletişime geçecek.</p>
      </div>
    </div>
    <div class="corp__right"><CorporateGiftForm /></div>
  </div>
</template>

<style scoped>
.corp {
  position: relative;
  display: grid;
  grid-template-columns: 100%;
  gap: 20px;
  margin-bottom: 40px;
}
.corp__left {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  gap: 70px;
  padding: 10px 20px 20px;
  background-color: var(--neutral-50);
}
.corp__left::before {
  content: '';
  position: absolute;
  top: -60px;
  right: 0;
  z-index: -1;
  width: 220px;
  height: 220px;
  background-image: var(--bean);
  background-position: 100% 0;
  background-size: cover;
}
.corp__content {
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.corp__content h1 {
  color: var(--primary-700);
  font-size: 22px;
  font-weight: 700;
}
.corp__content h3 {
  font-size: 14px;
  font-weight: 500;
  line-height: 25px;
}
.corp__content p {
  font-size: 14px;
  line-height: 25px;
}
.corp__pdf {
  display: flex;
  width: 100%;
  padding: 10px 0;
  color: var(--primary-700);
  font-weight: 700;
  text-decoration: underline;
}
.corp__right {
  position: relative;
  display: flex;
  width: 100%;
  padding: 20px;
}
@media screen and (min-width: 1024px) {
  .corp {
    grid-template-columns: 1fr 1fr;
  }
  .corp__left {
    gap: 40px;
    padding: 20px 25px 150px;
  }
  .corp__left::before {
    top: 0;
    width: 50%;
    height: 50%;
    background-image: none;
  }
  .corp__left::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    display: flex;
    width: 100%;
    height: 25%;
    background-image: var(--wave);
    background-position: 0 100%;
    background-size: cover;
  }
  .corp__content {
    gap: 30px;
  }
  .corp__content h1 {
    max-width: 410px;
    font-size: 36px;
  }
  .corp__content h3 {
    max-width: 410px;
    font-size: 18px;
  }
  .corp__content p {
    max-width: 410px;
    font-size: 16px;
  }
  .corp__right {
    padding: 40px;
  }
  .corp__right::before {
    content: '';
    position: absolute;
    top: -155px;
    right: 0;
    display: flex;
    width: 50%;
    height: 50%;
    background-image: var(--bean);
    background-position: 100% 0;
    background-size: cover;
  }
}
@media screen and (min-width: 1440px) {
  .corp__left {
    padding-left: 75px;
  }
}
</style>
