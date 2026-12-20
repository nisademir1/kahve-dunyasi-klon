<script setup lang="ts">
/*
 * PAGE: Atölye (SSG) — /atolye
 * Hedef sitedeki atölye sayfasının yerleşimi: tanıtım + görsel → gri zeminde çikolata atölyesi kutusu
 * → "ATÖLYELER" kaydırmalı kartlar (Express API: /api/workshops) → "PASTA ATÖLYESİ" tanıtımı.
 * Metinler bu proje için özgün yazılmıştır.
 */
import type { Workshop } from '~/types'

usePageSeo({ title: 'Atölye', description: 'Kahve ve çikolata atölyelerimizde ustalarımızla birlikte kendi lezzetinizi hazırlayın.' })
const toast = useToast()
const { data: workshops, error, refresh } = await useApiData<Workshop[]>('workshops', '/workshops', undefined, { default: () => [] })

const track = ref<HTMLElement | null>(null)
const atStart = ref(true)
const atEnd = ref(false)
function update() {
  const el = track.value
  if (!el) return
  atStart.value = el.scrollLeft <= 2
  atEnd.value = el.scrollLeft + el.clientWidth >= el.scrollWidth - 2
}
function slide(dir: number) {
  track.value?.scrollBy({ left: dir * 324, behavior: 'smooth' })
}
onMounted(update)
function info(w: Workshop) {
  toast.info(`${w.title} (${w.place}) — ${w.dates.join(', ')} · ${w.duration} · ${formatPrice(w.price)}. Kayıt için mağazamızı arayabilirsiniz.`)
}
function toList() {
  document.getElementById('atolyeler')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

const LINK_ICON = `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18" fill="none"><mask id="path-1-outside-1_2686_54554" maskUnits="userSpaceOnUse" x="0" y="0" width="18" height="18" fill="black"><rect fill="white" width="18" height="18"></rect><path fill-rule="evenodd" clip-rule="evenodd" d="M9 16C12.866 16 16 12.866 16 9C16 5.13401 12.866 2 9 2C5.13401 2 2 5.13401 2 9C2 12.866 5.13401 16 9 16ZM8.38678 6.1839C8.09388 5.89101 7.61901 5.89101 7.32612 6.1839C7.03322 6.4768 7.03322 6.95167 7.32612 7.24456L9.0815 8.99995L7.32612 10.7553C7.03322 11.0482 7.03322 11.5231 7.32612 11.816C7.61901 12.1089 8.09388 12.1089 8.38678 11.816L10.6725 9.53028L11.2028 8.99995L10.6725 8.46962L8.38678 6.1839Z"></path></mask><path d="M7.32612 6.1839L6.26546 5.12324L6.26545 5.12324L7.32612 6.1839ZM8.38678 6.1839L9.44744 5.12324L9.44744 5.12324L8.38678 6.1839ZM7.32612 7.24456L6.26545 8.30522L6.26545 8.30522L7.32612 7.24456ZM9.0815 8.99995L10.1422 10.0606L11.2028 8.99995L10.1422 7.93929L9.0815 8.99995ZM7.32612 10.7553L6.26546 9.69467L6.26545 9.69467L7.32612 10.7553ZM7.32612 11.816L6.26545 12.8766L6.26546 12.8767L7.32612 11.816ZM8.38678 11.816L9.44743 12.8767L9.44744 12.8767L8.38678 11.816ZM10.6725 9.53028L9.61183 8.46962L9.61183 8.46962L10.6725 9.53028ZM11.2028 8.99995L12.2635 10.0606L13.3241 8.99995L12.2635 7.93929L11.2028 8.99995ZM10.6725 8.46962L9.61183 9.53028L9.61183 9.53028L10.6725 8.46962ZM14.5 9C14.5 12.0376 12.0376 14.5 9 14.5V17.5C13.6944 17.5 17.5 13.6944 17.5 9H14.5ZM9 3.5C12.0376 3.5 14.5 5.96243 14.5 9H17.5C17.5 4.30558 13.6944 0.5 9 0.5V3.5ZM3.5 9C3.5 5.96243 5.96243 3.5 9 3.5V0.5C4.30558 0.5 0.5 4.30558 0.5 9H3.5ZM9 14.5C5.96243 14.5 3.5 12.0376 3.5 9H0.5C0.5 13.6944 4.30558 17.5 9 17.5V14.5ZM8.38678 7.24456C8.09388 7.53746 7.61901 7.53746 7.32612 7.24456L9.44744 5.12324C8.56876 4.24456 7.14413 4.24456 6.26546 5.12324L8.38678 7.24456ZM8.38678 6.1839C8.67967 6.4768 8.67967 6.95167 8.38678 7.24456L6.26545 5.12324C5.38678 6.00192 5.38678 7.42654 6.26545 8.30522L8.38678 6.1839ZM10.1422 7.93929L8.38678 6.1839L6.26545 8.30522L8.02084 10.0606L10.1422 7.93929ZM8.38678 11.816L10.1422 10.0606L8.02084 7.93929L6.26546 9.69467L8.38678 11.816ZM8.38678 10.7553C8.67967 11.0482 8.67967 11.5231 8.38678 11.816L6.26545 9.69467C5.38678 10.5734 5.38678 11.998 6.26545 12.8766L8.38678 10.7553ZM7.32612 10.7553C7.61901 10.4624 8.09388 10.4624 8.38677 10.7553L6.26546 12.8767C7.14414 13.7553 8.56875 13.7553 9.44743 12.8767L7.32612 10.7553ZM9.61183 8.46962L7.32612 10.7553L9.44744 12.8767L11.7331 10.5909L9.61183 8.46962ZM10.1422 7.93929L9.61183 8.46962L11.7331 10.5909L12.2635 10.0606L10.1422 7.93929ZM9.61183 9.53028L10.1422 10.0606L12.2635 7.93929L11.7331 7.40896L9.61183 9.53028ZM7.32612 7.24456L9.61183 9.53028L11.7331 7.40896L9.44744 5.12324L7.32612 7.24456Z" fill="#6C0733" mask="url(#path-1-outside-1_2686_54554)"></path></svg>`
</script>

<template>
  <div class="workshop">
    <div class="container">
      <BreadcrumbNav :items="[{ label: 'Atölye' }]" />
      <div class="top">
        <div class="top__text">
          <h1 class="top__title">Atölyemize <span>davetlisiniz!</span></h1>
          <p class="top__desc">Her gün mağazalarımızda sunduğumuz lezzetlerin nasıl hazırlandığını merak ediyorsanız, atölyemiz tam size göre.</p>
          <p class="top__desc">Ustalarımız eşliğinde kendi çikolatanızı, kahvenizi ya da pastanızı hazırlayabilir, ürettiklerinizi özel kutusunda sevdiklerinize hediye edebilirsiniz. Tüm malzeme ve ekipmanlar atölyede sizi bekliyor.</p>
        </div>
        <div class="top__image"><img src="/img/workshops/top.svg" alt="Atölye"></div>
      </div>
    </div>

    <section class="sec" :style="{ '--bg': 'url(/img/workshops/sec-bg.svg)', '--bg-m': 'url(/img/workshops/sec-bg.svg)' }">
      <div class="sec__logo"><BaseLogo :size="96" /></div>
      <div class="sec__box">
        <p class="sec__title">Çikolata sevmek, onu yapmayı öğrenmekle başlar.</p>
        <p class="sec__desc">Çikolata atölyemizde kakao çekirdeğinden tablete uzanan yolculuğu adım adım keşfediyorsunuz.</p>
        <p class="sec__desc">Meyveli, kuruyemişli ve baharatlı tabletler hazırlıyor; günün sonunda kendi tarifinizle yaptığınız sıcak çikolatanın tadına bakıyorsunuz.</p>
        <p class="sec__desc">Atölye sonunda hazırladığınız ürünleri kutulayıp eve götürebilirsiniz.</p>
        <button type="button" class="sec__link" @click="toList">Bütün Atölyeleri Gör <BaseIcon name="arrow-right" :size="24" /></button>
      </div>
    </section>

    <section id="atolyeler" class="container list">
      <span class="list__title">ATÖLYELER</span>
      <div class="list__header">
        <span class="list__desc">Takvimdeki atölyelerden size uygun olanı seçin; ayrıntılar için karta dokunun.</span>
        <div class="list__arrows">
          <button type="button" :class="{ 'is-disabled': atStart }" aria-label="Önceki" @click="slide(-1)"><BaseIcon name="arrow-left" :size="24" /></button>
          <button type="button" :class="{ 'is-disabled': atEnd }" aria-label="Sonraki" @click="slide(1)"><BaseIcon name="arrow-right" :size="24" /></button>
        </div>
      </div>
      <ErrorState v-if="error" @retry="refresh()" />
      <div v-else ref="track" class="list__track hide-scroll" @scroll="update">
        <button v-for="w in workshops" :key="w.id" type="button" class="card" @click="info(w)">
          <img :src="w.image" :alt="w.title">
          <div class="card__location"><span class="card__place">{{ w.place }}</span><span>{{ w.district }}</span></div>
          <div class="card__button">{{ w.title }}</div>
        </button>
      </div>
    </section>

    <section class="fourth">
      <div class="container fourth__wrapper">
        <div class="fourth__title-box">
          <p class="fourth__subtitle">PASTA ATÖLYESİ</p>
          <p class="fourth__title">Tatlıyı Sevenler, <span>Yapmayı da Sever!</span></p>
          <img class="fourth__image" src="/img/workshops/pastry.svg" alt="Pasta Atölyesi">
        </div>
        <div class="fourth__content">
          <p>Fırından yeni çıkmış kurabiye kokusu eşliğinde, pasta ustalarımızla birlikte mutfağa giriyorsunuz.</p>
          <p>Hamurun kıvamından kremanın dokusuna kadar her aşamada püf noktalarını öğreniyor, kendi süslemenizle pastanızı tamamlıyorsunuz.</p>
          <p>Atölye boyunca kullanılan tüm malzemeler ve ekipmanlar tarafımızdan sağlanır. Hazırladığınız tatlıları özel kutusunda sevdiklerinize götürebilirsiniz.</p>
          <p>Kontenjanlar sınırlıdır; yerinizi ayırtmak için atölye kartına dokunarak ayrıntıları inceleyebilirsiniz.</p>
          <button type="button" class="fourth__link" @click="toList">Atölyeleri Görüntüle<span class="fourth__link-icon" v-html="LINK_ICON" /></button>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
img {
  display: block;
  max-width: 100%;
}
/* top */
.top {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 30px;
  padding: 20px 0 70px;
}
.top__title {
  padding-bottom: 30px;
  color: var(--neutral-800);
  font-size: 26px;
  font-weight: 700;
  line-height: 130%;
}
.top__title span {
  padding: 2px 8px;
  border-radius: 8px;
  background: var(--tertiary-700);
}
.top__desc {
  padding-bottom: 30px;
  color: var(--neutral-800);
  font-size: 14px;
  line-height: 160%;
}
.top__desc:last-child {
  padding-bottom: 0;
}
.top__image {
  width: 100%;
  min-width: 250px;
}
.top__image img {
  width: 100%;
  border-radius: 10px;
}

/* sec */
.sec {
  position: relative;
  width: 100%;
  min-height: 733px;
  padding-top: 60px;
  background-color: var(--neutral-50);
  background-image: var(--bg-m);
  background-position: 50% 135px;
  background-repeat: no-repeat;
  background-size: 100%;
}
.sec__logo {
  display: flex;
  justify-content: center;
}
.sec__box {
  display: flex;
  flex-direction: column;
  align-items: center;
  max-width: 763px;
  margin: auto;
  padding: 20px;
}
.sec__title {
  padding: 25px 0 20px;
  color: var(--secondary-700);
  text-align: center;
  font-size: 20px;
  font-weight: 700;
}
.sec__desc {
  padding-bottom: 20px;
  color: var(--neutral-800);
  text-align: center;
  font-size: 14px;
  line-height: 150%;
}
.sec__link {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 15px;
  padding: 14px 14px 14px 24px;
  border: 2px solid var(--secondary-700);
  border-radius: 15px;
  background: var(--white);
  color: var(--secondary-700);
  font-weight: 400;
}
.sec__link:hover {
  background: var(--secondary-700);
  color: var(--white);
}

/* list */
.list__title {
  display: flex;
  width: 100%;
  padding: 30px 0 24px;
  color: var(--neutral-400);
  letter-spacing: 1px;
  font-size: 14px;
  line-height: 160%;
}
.list__header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 24px;
}
.list__desc {
  color: var(--neutral-800);
  font-size: 14px;
  line-height: 160%;
}
.list__arrows {
  display: none;
  align-items: center;
  gap: 15px;
}
.list__arrows button {
  display: grid;
  place-items: center;
  padding: 10px;
  border-radius: 100px;
  background-color: var(--neutral-50);
}
.list__arrows button.is-disabled {
  opacity: 0.4;
  cursor: default;
}
.list__track {
  display: flex;
  gap: 24px;
  margin: 40px 0 24px;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
}
.card {
  position: relative;
  flex: 0 0 300px;
  max-width: 300px;
  scroll-snap-align: start;
  text-align: left;
}
.card img {
  width: 100%;
  border-radius: 20px;
}
.card__location {
  position: absolute;
  top: 12px;
  left: 12px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  color: #fff;
  font-size: 12px;
}
.card__button {
  position: absolute;
  bottom: 12px;
  left: 12px;
  width: fit-content;
  max-width: calc(100% - 24px);
  padding: 4px 10px;
  border: 1px solid var(--white);
  border-radius: 75px;
  background: #3131314d;
  color: #fff;
  font-size: 12px;
  font-weight: 500;
  text-align: center;
}

/* fourth */
.fourth {
  position: relative;
  width: 100%;
  padding-top: 40px;
  background-color: var(--neutral-50);
}
.fourth__wrapper {
  display: grid;
  grid-template-columns: 1fr;
  gap: 40px;
}
.fourth__subtitle {
  padding-bottom: 20px;
  color: var(--neutral-400);
  letter-spacing: 1px;
  font-size: 14px;
  font-weight: 700;
}
.fourth__title {
  font-size: 20px;
  font-weight: 700;
}
.fourth__title span {
  display: flex;
  width: 100%;
  color: var(--primary-700);
}
.fourth__image {
  width: 100%;
  margin-top: 40px;
  border-radius: 20px;
}
.fourth__content {
  padding-top: 20px;
}
.fourth__content p {
  padding-bottom: 15px;
  color: var(--neutral-800);
  font-size: 14px;
  line-height: 150%;
}
.fourth__link {
  display: flex;
  align-items: center;
  gap: 8px;
  padding-bottom: 40px;
  color: var(--secondary-700);
  font-size: 14px;
  font-weight: 500;
  text-decoration: underline;
}
.fourth__link-icon {
  display: flex;
  line-height: 0;
}
.workshop-video {
  margin-top: 40px;
  margin-bottom: 40px;
}
.workshop-video iframe {
  display: block;
  width: 100%;
  height: 100%;
  min-height: 500px;
  border: 0;
  border-radius: 20px;
}
@media screen and (min-width: 1024px) {
  .fourth__link {
    font-size: 16px;
  }
  .workshop-video {
    margin-top: 80px;
    margin-bottom: 80px;
  }
}

@media screen and (min-width: 768px) {
  .top {
    flex-direction: row;
    gap: 80px;
    padding: 80px 0 100px;
  }
  .top__title {
    font-size: 60px;
  }
  .top__desc {
    font-size: 18px;
  }
  .sec {
    min-height: 783px;
    padding-top: 100px;
    background-image: var(--bg);
    background-position: bottom;
    background-size: unset;
  }
  .sec__box {
    padding: 0;
  }
  .sec__title {
    padding: 63px 0 30px;
    font-size: 36px;
  }
  .sec__desc {
    padding-bottom: 30px;
    font-size: 18px;
  }
  .list__title {
    padding-top: 140px;
  }
  .list__desc {
    font-size: 16px;
  }
  .list__arrows {
    display: flex;
  }
  .list__track {
    margin-bottom: 100px;
  }
  .card__location,
  .card__button {
    left: 24px;
    padding: 8px 16px;
    font-size: 16px;
  }
  .card__location {
    top: 0;
  }
  .card__place {
    padding-top: 30px;
  }
  .card__button {
    bottom: 18px;
    max-width: calc(100% - 48px);
  }
  .fourth {
    min-height: 903px;
    padding-top: 80px;
  }
  .fourth__wrapper {
    grid-template-columns: 1fr 1fr;
  }
  .fourth__title-box {
    padding-top: 20px;
  }
  .fourth__title {
    font-size: 36px;
  }
  .fourth__content {
    padding-top: 186px;
  }
  .fourth__content p {
    padding-bottom: 25px;
    font-size: 16px;
  }
  .fourth__link {
    font-size: 16px;
  }
}
@media screen and (min-width: 1024px) {
  .top__text {
    max-width: 500px;
  }
}
</style>
