<script setup lang="ts">
/*
 * PAGE: Hikayemiz (SSG) — /hikayemiz
 * Hedef sitedeki "Hakkımızda" sayfasının yerleşimi: üst banner → sekme şeridi → Biz Kimiz → Mağazalarımız
 * → Büyüme Hikayemiz → Tazelik → Misyon/Vizyon → Sosyal Sorumluluk + proje kartları → Sanat
 * → Değerler ve Etik Kurallar (akordeon) → Sertifikalar → Sürdürülebilirlik.
 * Metinler content/about.ts dosyasında, özgün olarak yazılmıştır.
 */
import { about } from '~/content/about'

usePageSeo({ title: 'Hikayemiz', description: about.hero.desc, image: about.hero.img })

const values = about.values
const ethics = about.ethics

const tabs = [
  { id: 'hikayemiz', label: 'Hikayemiz' },
  { id: 'biz-kimiz', label: 'Biz Kimiz' },
  { id: 'magazalarimiz', label: 'Mağazalarımız' },
  { id: 'global', label: 'Büyüme Hikayemiz' },
  { id: 'magazacilik', label: 'Tazelik ve Özen' },
  { id: 'vizyon-misyon', label: 'Vizyon & Misyon' },
  { id: 'sosyal', label: 'Sosyal Sorumluluklar' },
  { id: 'degerler', label: 'Değerlerimiz' },
  { id: 'etik', label: 'Etik Kurallarımız' },
  { id: 'sertifikalar', label: 'Sertifikalarımız' },
  { id: 'surdurulebilirlik', label: 'Sürdürülebilirlik' }
]
const active = ref('hikayemiz')
function go(id: string) {
  active.value = id
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

// Kaydırdıkça aktif sekme güncellenir
let observer: IntersectionObserver | undefined
onMounted(() => {
  observer = new IntersectionObserver(
    (entries) => entries.forEach((e) => e.isIntersecting && (active.value = e.target.id)),
    { rootMargin: '-40% 0px -55% 0px' }
  )
  tabs.forEach((t) => {
    const el = document.getElementById(t.id)
    if (el) observer?.observe(el)
  })
})
onBeforeUnmount(() => observer?.disconnect())

const openValue = ref(-1)
const openEthic = ref(-1)

// Etik kurallar: masaüstünde 3'erli sayfa, telefonda kaydırmalı
const ETHIC_PAGE = 3
const ethicPage = ref(0)
const ethicPages = Math.ceil(ethics.items.length / ETHIC_PAGE)
const pad = (n: number) => String(n).padStart(2, '0')
const touchX = ref(0)
function onSwipe(e: TouchEvent) {
  const dx = (e.changedTouches[0]?.clientX ?? 0) - touchX.value
  if (Math.abs(dx) > 40) ethicGo(dx < 0 ? 1 : -1)
}
function ethicGo(d: number) {
  const n = ethicPage.value + d
  if (n >= 0 && n < ethicPages) {
    ethicPage.value = n
    openEthic.value = -1
  }
}

const boxBg = '/img/about/box-bg.svg'
const boxBgMobile = '/img/about/box-bg.svg'
const certificates = about.certificates.map((text) => ({ icon: '/img/about/certificate.svg', text }))
const reports = about.reports.map((r) => ({ ...r, icon: r.video ? '/img/about/video.svg' : '/img/about/certificate.svg' }))
</script>

<template>
  <div class="about">
    <!-- sbwb: üst banner -->
    <section id="hikayemiz" class="sbwb" :style="{ backgroundImage: `url(${about.hero.bg})` }">
      <div class="container">
        <div class="sbwb__wrapper">
          <div class="sbwb__text">
            <BreadcrumbNav :items="[{ label: 'Hakkımızda' }]" />
            <h1 class="sbwb__title">{{ about.hero.title }}</h1>
            <p class="sbwb__desc">{{ about.hero.desc }}</p>
          </div>
          <div class="sbwb__image">
            <img :src="about.hero.img" :alt="about.hero.title" />
          </div>
        </div>
      </div>
    </section>

    <!-- sekme şeridi -->
    <nav class="tabs hide-scroll" aria-label="Hakkımızda bölümleri">
      <div class="container tabs__inner">
        <button
          v-for="t in tabs"
          :key="t.id"
          type="button"
          class="tabs__item"
          :class="{ 'is-active': active === t.id }"
          @click="go(t.id)"
        >
          {{ t.label }}
        </button>
      </div>
    </nav>

    <!-- twiui: Biz Kimiz -->
    <section id="biz-kimiz" class="twiui">
      <div class="container twiui__inner">
        <div class="twiui__text">
          <h2 class="twiui__title">{{ about.who.title }}</h2>
          <p v-for="p in about.who.paras" :key="p">{{ p }}</p>
          <ul>
            <li v-for="[b, t] in about.who.items" :key="b"><b>{{ b }}</b> {{ t }}</li>
          </ul>
        </div>
        <img class="twiui__image" :src="about.who.img" alt="Biz Kimiz" />
      </div>
    </section>

    <!-- twiswb: Mağazalarımız (koyu zemin) -->
    <section id="magazalarimiz" class="twiswb">
      <div class="container twiswb__inner">
        <div class="twiswb__left">
          <span class="twiswb__title">{{ about.stores.title }}</span>
          <p class="twiswb__lead" v-html="about.stores.lead" />
        </div>
        <div class="twiswb__right">
          <img :src="about.stores.img" alt="Mağazalarımız" />
          <div class="twiswb__desc">
            <p v-for="p in about.stores.paras" :key="p" v-html="p" />
          </div>
          <!-- sitede masaüstünde "Mağazalarımız", tablet/telefonda "Mağazaları Göster" yazar -->
          <NuxtLink to="/magazalar" class="twiswb__link twiswb__link--desktop">Mağazalarımız</NuxtLink>
          <NuxtLink to="/magazalar" class="twiswb__link twiswb__link--mobile">Mağazaları Göster</NuxtLink>
        </div>
      </div>
    </section>

    <!-- iwts: Global Başarılarımız -->
    <section id="global" class="iwts container">
      <div class="iwts__text">
        <p class="iwts__label">{{ about.global.title }}</p>
        <h2 class="iwts__title">{{ about.global.title }}</h2>
        <p v-for="p in about.global.paras" :key="p">{{ p }}</p>
      </div>
      <img class="iwts__image" :src="about.global.img" alt="Global Başarılarımız" />
    </section>

    <!-- twihs: Mağazacılık Anlayışımız -->
    <section id="magazacilik" class="twihs">
      <div class="container twihs__inner">
        <div class="twihs__text">
          <h2 class="twihs__title">{{ about.quality.title }}</h2>
          <p v-for="p in about.quality.paras" :key="p">{{ p }}</p>
          <img class="twihs__icon" src="/img/logo-kd.svg" alt="" />
        </div>
        <img class="twihs__image" :src="about.quality.img" :alt="about.quality.title" />
      </div>
    </section>

    <!-- twiwb: Misyon / Vizyon -->
    <section id="vizyon-misyon" class="twiwb">
      <div class="container twiwb__inner">
        <div v-for="m in about.mv" :key="m.title" class="mv">
          <img class="mv__icon" :src="m.icon" alt="" />
          <div class="mv__text">
            <span class="mv__title">{{ m.title }}</span>
            <p class="mv__desc">{{ m.text }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Sosyal sorumluluk -->
    <section id="sosyal" class="container social">
      <div class="social__text">
        <span class="social__title">{{ about.social.title }}</span>
        <h2 class="social__sub">
          <span v-for="s in about.social.sub" :key="s">{{ s }}</span>
        </h2>
        <p v-for="p in about.social.paras" :key="p" v-html="p" />
      </div>
      <div class="social__logo social__logo--text" aria-hidden="true"><BaseIcon name="heart" :size="40" /><span>Birlikte Güzel</span></div>
    </section>

    <!-- ici: proje kartları -->
    <div class="container ici">
      <article v-for="p in about.projects" :key="p.title" class="ici__card">
        <img :src="p.img" :alt="p.title" />
        <div class="ici__body">
          <span class="ici__since">{{ p.since }}</span>
          <span class="ici__title">{{ p.title }}</span>
          <span class="ici__desc">{{ p.text }}</span>
        </div>
      </article>
    </div>

    <!-- twlis: Mağaza duvarında sanat -->
    <section class="container twlis">
      <div class="twlis__left">
        <h2 class="twlis__title">{{ about.art.title }}</h2>
        <div class="twlis__image">
          <img :src="about.art.img" alt="Mağaza duvarında sanat" />
        </div>
      </div>
      <div class="twlis__right">
        <p v-for="p in about.art.paras" :key="p">{{ p }}</p>
      </div>
    </section>

    <!-- apwi: Değerler + Etik kurallar -->
    <section id="degerler" class="apwi">
      <div class="container apwi__inner">
        <h6 class="apwi__title">{{ values.title }}</h6>
        <AccordionItem
          v-for="(item, i) in values.items"
          :key="item.title"
          :title="item.title"
          :open="openValue === i"
          @toggle="openValue = openValue === i ? -1 : i"
        >
          <p v-for="p in item.paras" :key="p" class="apwi__p">{{ p }}</p>
        </AccordionItem>
        <!-- telefonda swiper noktaları (sitedeki apwi_mobile) -->
        <div class="apwi__dots"><span class="apwi__dot is-active" /></div>
        <div class="apwi__pagination">
          <span class="apwi__first"><template v-for="t in ['0', '1']" :key="t">{{ t }}</template></span><span class="apwi__second"><template v-for="t in ['- 0', '1']" :key="t">{{ t }}</template></span>
          <span class="apwi__back"><svg width="8" height="14" viewBox="0 0 8 14" fill="none"><path d="M7 1L1 7L7 13" stroke="#888" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" /></svg></span>
          <span class="apwi__next"><svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M9 4.5L16.5 12L9 19.5" stroke="#292929" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" /></svg></span>
        </div>
      </div>
    </section>
    <section id="etik" class="apwi apwi--last">
      <div class="container apwi__inner" @touchstart.passive="touchX = $event.touches[0]?.clientX ?? 0" @touchend="onSwipe">
        <h6 class="apwi__title">{{ ethics.title }}</h6>
        <AccordionItem
          v-for="(item, i) in ethics.items"
          :key="item.title"
          :class="{ 'apwi__other-page': Math.floor(i / ETHIC_PAGE) !== ethicPage }"
          :title="item.title"
          :open="openEthic === i"
          @toggle="openEthic = openEthic === i ? -1 : i"
        >
          <p v-for="p in item.paras" :key="p" class="apwi__p">{{ p }}</p>
        </AccordionItem>
        <div class="apwi__dots">
          <span
            v-for="n in ethicPages"
            :key="n"
            class="apwi__dot"
            :class="{ 'is-active': n - 1 === ethicPage }"
            role="button"
            @click="ethicPage = n - 1; openEthic = -1"
          />
        </div>
        <div class="apwi__pagination">
          <span class="apwi__first"><template v-for="(t, k) in [pad(ethicPage + 1)[0], pad(ethicPage + 1)[1]]" :key="k">{{ t }}</template></span><span class="apwi__second"><template v-for="(t, k) in ['- ' + pad(ethicPages)[0], pad(ethicPages)[1]]" :key="k">{{ t }}</template></span>
          <span class="apwi__back" role="button" @click="ethicGo(-1)"><svg width="8" height="14" viewBox="0 0 8 14" fill="none"><path d="M7 1L1 7L7 13" stroke="#888" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" /></svg></span>
          <span class="apwi__next" role="button" @click="ethicGo(1)"><svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M9 4.5L16.5 12L9 19.5" stroke="#292929" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" /></svg></span>
        </div>
      </div>
    </section>

    <!-- twdwbb: Sertifikalarımız -->
    <section id="sertifikalar" class="container twdwbb">
      <div class="twdwbb__boxes">
        <div v-for="c in certificates" :key="c.text" class="twdwbb__box">
          <picture>
            <source media="(max-width:768px)" :srcset="boxBgMobile" />
            <img class="twdwbb__bg" :src="boxBg" alt="" />
          </picture>
          <img class="twdwbb__icon" :src="c.icon" alt="" />
          <div class="twdwbb__desc"><p>{{ c.text }}</p></div>
        </div>
      </div>
    </section>

    <!-- twdwbb: Sürdürülebilirlik -->
    <section id="surdurulebilirlik" class="container twdwbb twdwbb--reports">
      <div class="twdwbb__head">
        <p class="twdwbb__label">Sürdürülebilirlik</p>
        <p class="twdwbb__title">Sürdürülebilirlik Yaklaşımımız</p>
      </div>
      <div class="twdwbb__boxes">
        <div v-for="r in reports" :key="r.text" class="twdwbb__box twdwbb__box--small" :class="{ 'twdwbb__box--video': r.video }">
          <picture>
            <source media="(max-width:768px)" :srcset="boxBgMobile" />
            <img class="twdwbb__bg" :src="boxBg" alt="" />
          </picture>
          <img class="twdwbb__icon" :src="r.icon" alt="" />
          <div class="twdwbb__desc"><p>{{ r.text }}</p></div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.social__logo--text { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--secondary-700); font-weight: 700; }
.about {
  color: rgb(41, 41, 41);
}
.about section {
  scroll-margin-top: 148px;
}
img {
  display: block;
  max-width: 100%;
}

/* sbwb */
.sbwb {
  padding: 25px 0;
  background-repeat: no-repeat;
  background-size: cover;
}
.sbwb__wrapper {
  display: flex;
  flex-direction: column;
  gap: 30px;
  padding: 15px;
  border-radius: 20px;
  background-color: var(--white);
}
.sbwb__title {
  margin: 35px 0 20px;
  font-size: 26px;
  font-weight: 700;
  line-height: 33px;
}
.sbwb__desc {
  max-width: 677px;
  font-size: 14px;
  font-weight: 500;
  line-height: 22px;
}
.sbwb__image img {
  width: 100%;
  border-radius: 20px;
}

/* sekmeler */
.tabs {
  position: sticky;
  top: var(--sticky-header-height, 0px);
  z-index: 5;
  overflow-x: auto;
  border-bottom: 1px solid var(--neutral-100);
  background: var(--white);
}
.tabs__inner {
  display: flex;
  gap: 30px;
}
.tabs__item {
  flex-shrink: 0;
  padding: 20px 0;
  border-bottom: 2px solid transparent;
  color: rgb(41, 41, 41);
  font-size: 16px;
  font-weight: 500;
  white-space: nowrap;
}
.tabs__item.is-active {
  border-bottom-color: rgb(41, 41, 41);
}

/* twiui */
.twiui__inner {
  display: flex;
  flex-direction: column;
  gap: 30px;
  padding: 40px 0;
}
.twiui__title {
  font-size: 20px;
  font-weight: 700;
  line-height: 28px;
}
.twiui__text p {
  margin-top: 20px;
  font-size: 14px;
  line-height: 22px;
}
.twiui__text ul {
  margin-top: 10px;
  padding-left: 10px;
  list-style: disc inside;
}
.twiui__text li {
  padding: 0 0 10px 10px;
  font-size: 14px;
  line-height: 22px;
}
.twiui__image {
  width: 100%;
  border-radius: 20px;
}

/* twiswb */
.twiswb {
  padding: 60px 0;
  background-color: #292929;
}
.twiswb__inner {
  display: flex;
  flex-direction: column;
  gap: 40px;
}
.twiswb__title {
  display: block;
  margin-bottom: 20px;
  color: var(--neutral-400);
  font-size: 14px;
}
.twiswb__lead {
  max-width: 520px;
  color: var(--white);
  font-size: 24px;
  font-weight: 500;
  line-height: 32px;
}
.twiswb__lead :deep(span) {
  color: #01a49f;
}
.twiswb__right img {
  width: 100%;
  max-width: 615px;
  border-radius: 20px;
}
.twiswb__desc {
  max-width: 615px;
  margin: 40px 0;
  color: var(--neutral-400);
  font-size: 16px;
  line-height: 26px;
}
.twiswb__desc p + p {
  margin-top: 20px;
}
.twiswb__desc :deep(span) {
  color: var(--white);
}
.twiswb__link {
  display: inline-flex;
  align-items: center;
  height: 52px;
  padding: 0 30px;
  border-radius: 12px;
  background: var(--white);
  color: rgb(41, 41, 41);
  font-weight: 400;
}

/* iwts */
.iwts__label {
  margin-bottom: 20px;
  color: #363636;
  font-size: 14px;
}
.iwts {
  display: flex;
  flex-direction: column;
  gap: 30px;
  padding: 60px 0;
}
.iwts__title {
  margin-bottom: 36px;
  font-size: 20px;
  font-weight: 700;
  line-height: 28px;
}
.iwts__text p {
  font-size: 16px;
  line-height: 26px;
}
.iwts__image {
  width: 100%;
  border-radius: 20px;
}

/* twihs */
.twihs {
  background: #6c0733;
  color: var(--white);
}
.twihs__inner {
  display: flex;
  flex-direction: column;
  gap: 30px;
  padding: 40px 0 0;
}
.twihs__title {
  margin-bottom: 20px;
  font-size: 20px;
  font-weight: 500;
}
.twihs__text p {
  font-size: 16px;
  line-height: 26px;
}
.twihs__icon {
  width: 120px;
  margin: 30px 0 0 auto;
}
.twihs__image {
  width: calc(100% + 2 * var(--mobile-margin, 20px));
  max-width: none;
  margin: 0 calc(-1 * var(--mobile-margin, 20px));
  border-radius: 0;
  object-fit: cover;
}
.twiswb__link--desktop {
  display: none !important;
}
@media screen and (min-width: 1024px) {
  .twiswb__link--desktop {
    display: inline-flex !important;
  }
  .twiswb__link--mobile {
    display: none !important;
  }
}

/* twiwb */
.twiwb {
  background-color: var(--primary-100);
}
.twiwb__inner {
  display: flex;
  flex-direction: column;
  gap: 50px;
  padding: 50px 0;
}
.mv {
  display: flex;
  align-items: center;
  gap: 30px;
}
.mv__icon {
  width: 20%;
  max-width: 80px;
}
.mv__text {
  width: 80%;
}
.mv__title {
  display: block;
  margin-bottom: 20px;
  color: var(--primary-700);
  font-size: 18px;
  font-weight: 700;
}
.mv__desc {
  max-width: 500px;
  color: var(--primary-700);
  font-size: 14px;
  font-weight: 500;
  line-height: 21px;
}

/* sosyal */
.social {
  display: flex;
  flex-direction: column;
  gap: 30px;
  padding: 60px 0 30px;
}
.social__title {
  color: #363636;
  font-size: 14px;
}
.social__sub {
  display: flex;
  flex-direction: column;
  margin: 20px 0;
  font-size: 20px;
  font-weight: 700;
  line-height: 28px;
}
.social__text p {
  margin-top: 16px;
  font-size: 14px;
  line-height: 22px;
}
.social__logo img {
  width: 200px;
}

/* ici */
.ici {
  display: grid;
  grid-template-columns: 1fr;
  gap: 20px;
  margin-bottom: 30px;
}
.ici__card {
  border: 1px solid var(--neutral-100);
  border-radius: 20px;
}
.ici__card img {
  width: 100%;
  padding: 15px;
  border-radius: 20px;
  object-fit: contain;
}
.ici__body {
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 15px;
}
.ici__since {
  color: var(--neutral-800);
  font-size: 12px;
  line-height: 19px;
}
.ici__title {
  font-size: 18px;
  line-height: 21px;
}
.ici__desc {
  font-size: 14px;
  line-height: 19px;
}

/* twlis */
.twlis {
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 40px 0 60px;
}
.twlis__title {
  font-size: 20px;
  font-weight: 700;
  line-height: 28px;
}
.twlis__image {
  display: flex;
  justify-content: flex-end;
  margin: 40px 30px 0 0;
}
.twlis__image img {
  max-width: 200px;
}
.twlis__right p {
  max-width: 800px;
  margin-top: 20px;
  font-size: 16px;
  line-height: 26px;
}

/* apwi */
.apwi {
  background-color: var(--neutral-50);
}
.apwi__inner {
  padding: 50px 0 20px;
}
.apwi--last .apwi__inner {
  padding-bottom: 80px;
}
.apwi__title {
  margin-bottom: 20px;
  color: var(--secondary-700);
  font-size: 14px;
  font-weight: 400;
}
.apwi__p {
  font-size: 14px;
  line-height: 21px;
}
.apwi__p + .apwi__p {
  margin-top: 10px;
}

@media screen and (min-width: 768px) {
  .sbwb__wrapper {
    flex-direction: row;
    gap: 40px;
    padding: 15px 15px 15px 55px;
  }
  .sbwb__text {
    width: 60%;
    padding-top: 20px;
  }
  .sbwb__image {
    width: 40%;
  }
  .sbwb__title {
    font-size: 44px;
    line-height: 57.2px;
  }
  .sbwb__desc {
    margin-bottom: 50px;
    font-size: 18px;
    line-height: 28.8px;
  }
  .twiui {
    background-color: var(--neutral-50);
  }
  .twiui__inner {
    flex-direction: row;
    align-items: center;
    gap: 60px;
    padding: 75px 0 50px;
  }
  .twiui__text,
  .twiui__image {
    width: 50%;
  }
  .twiui__title {
    font-size: 36px;
    line-height: 46px;
  }
  .twiui__text p {
    margin-top: 50px;
    font-size: 18px;
    line-height: 28.8px;
  }
  .twiui__text li {
    font-size: 18px;
    line-height: 28.8px;
  }
  .twiswb {
    padding: 100px 0;
  }
  .twiswb__inner {
    flex-direction: row;
  }
  .twiswb__left,
  .twiswb__right {
    width: 50%;
  }
  .twiswb__left {
    padding: 60px 70px 60px 0;
  }
  .twiswb__lead {
    font-size: 36px;
    line-height: 43px;
  }
  .twiswb__desc {
    margin-top: 60px;
    font-size: 18px;
    line-height: 28px;
  }
  .iwts {
    flex-direction: row;
    align-items: center;
    gap: 80px;
    padding: 100px 0;
  }
  .iwts__text,
  .iwts__image {
    width: 50%;
  }
  .iwts__title {
    font-size: 36px;
    line-height: 46px;
  }
  .iwts__text p,
  .twihs__text p,
  .twlis__right p {
    font-size: 18px;
    line-height: 28px;
  }
  .twihs__inner {
    flex-direction: row;
    align-items: stretch;
    gap: 0;
    padding: 0;
  }
  .twihs__text {
    width: 50%;
    padding: 100px 50px 50px;
  }
  .twihs__image {
    width: calc(50% + (100vw - 100%) / 2);
    margin: 0 calc((100% - 100vw) / 2) 0 0;
    border-radius: 0;
  }
  .twihs__title {
    font-size: 36px;
    line-height: 46px;
  }
  .twiwb__inner {
    flex-direction: row;
    gap: 60px;
    padding: 80px 0;
  }
  .mv {
    width: 50%;
  }
  .social {
    flex-direction: row;
    justify-content: space-between;
    align-items: flex-end;
    padding: 100px 0 50px;
  }
  .social__text {
    max-width: 800px;
  }
  .social__sub {
    font-size: 36px;
    line-height: 46px;
  }
  .social__text p {
    font-size: 18px;
    line-height: 28px;
  }
  .ici {
    grid-template-columns: repeat(3, 1fr);
    gap: 30px;
    margin-bottom: 80px;
  }
  .twlis {
    flex-direction: row;
    gap: 60px;
    padding: 0 0 80px;
  }
  .twlis__left {
    width: 40%;
  }
  .twlis__right {
    width: 60%;
  }
  .twlis__title {
    font-size: 36px;
    line-height: 46px;
  }
  .twlis__right p:first-child {
    margin-top: 0;
  }
  .apwi__inner {
    max-width: 900px;
    padding: 80px 0 30px;
  }
  .apwi--last .apwi__inner {
    padding-bottom: 120px;
  }
  .apwi__p {
    font-size: 16px;
    line-height: 25.6px;
  }
}

/* apwi akordiyon başlıkları: 16px/500 siyah, 80px satır */
.apwi :deep(.accordion__head) {
  min-height: 80px;
  padding: 0 0 15px;
  color: #000;
  font-size: 16px;
  font-weight: 500;
}
.apwi :deep(.accordion__head:hover),
.apwi :deep(.is-open .accordion__head) {
  color: #000;
}

/* telefonda: tüm etik kurallar alt alta, sayfalama yok; masaüstünde 3'erli sayfa */
.apwi__pagination {
  display: none !important;
}
@media screen and (min-width: 768px) {
  .apwi__pagination {
    display: flex !important;
  }
}
.apwi__other-page {
  display: none !important;
}
.apwi__back,
.apwi__next {
  cursor: pointer;
}

/* telefon görünümü: gri zemin, üstte 60px beyaz boşluk, gri kalın başlık, altta noktalar */
.apwi--last {
  margin-top: 60px;
}
.apwi__inner,
.apwi--last .apwi__inner {
  padding: 20px 0 40px;
}
.apwi__title {
  color: #888;
  font-weight: 700;
}
.apwi__dots {
  display: flex;
  justify-content: center;
  margin-top: 26px;
}
.apwi__dot {
  width: 8px;
  height: 8px;
  margin: 0 4px;
  border-radius: 50%;
  background: #363636;
  opacity: 0.2;
  cursor: pointer;
}
.apwi__dot.is-active {
  opacity: 1;
}
@media screen and (min-width: 768px) {
  .apwi--last {
    margin-top: 0;
  }
  .apwi__inner {
    padding: 50px 0 20px;
  }
  .apwi--last .apwi__inner {
    padding-bottom: 80px;
  }
  .apwi__title {
    color: var(--secondary-700);
    font-weight: 400;
  }
  .apwi__dots {
    display: none;
  }
}

/* apwi sayfalama satırı (01 - 07) */
.apwi__pagination {
  display: flex;
  align-items: center;
  gap: 0;
  margin-top: 30px;
  padding-left: 20px;
  font-size: 18px;
}
.apwi__first {
  color: rgb(41, 41, 41);
}
.apwi__second {
  margin-left: 4px;
  color: #000;
}
.apwi__back {
  display: flex;
  margin-left: 44px;
}
.apwi__next {
  display: flex;
  margin-left: 30px;
}

/* twdwbb: sertifika ve rapor kutuları */
.twdwbb {
  padding: 70px 0 0;
}
.twdwbb--reports {
  padding: 150px 0 0;
}
.twdwbb__head {
  margin-bottom: 85px;
}
.twdwbb__label {
  margin-bottom: 20px;
  color: #888;
  font-size: 14px;
}
.twdwbb__title {
  color: rgb(41, 41, 41);
  font-size: 24px;
  font-weight: 700;
}
.twdwbb__boxes {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}
/* telefonda: 155x220 kutu, ikon üstte (145x100), ortalı 12px yazı */
.twdwbb__box {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  min-height: 220px;
  padding: 34px 5px 20px;
}
.twdwbb__box .twdwbb__icon {
  width: 145px;
  height: 100px;
}
.twdwbb__box .twdwbb__desc {
  font-size: 12px;
  line-height: 14px;
  text-align: center;
}
@media screen and (min-width: 768px) {
  .twdwbb__boxes {
    grid-template-columns: repeat(3, 1fr);
    gap: 30px 40px;
  }
  .twdwbb__title {
    font-size: 36px;
  }
  .twdwbb__box {
    flex-direction: row;
    gap: 30px;
    min-height: 128px;
    padding: 20px 5px;
  }
  .twdwbb__box .twdwbb__icon {
    width: 150px;
    height: 88px;
  }
  .twdwbb__box .twdwbb__desc {
    font-size: 16px;
    line-height: normal;
    text-align: left;
  }
}
.twdwbb__box--small {
  min-height: 109px;
}
.twdwbb__bg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}
.twdwbb__icon {
  position: relative;
  width: 150px;
  height: 88px;
  object-fit: contain;
}
.twdwbb__box--small .twdwbb__icon {
  width: 100px;
  height: 69px;
}
.twdwbb__box--video .twdwbb__icon {
  width: 44px;
  height: 45px;
  margin-left: 30px;
}
.twdwbb__desc {
  position: relative;
  padding: 0 10px;
  color: rgb(41, 41, 41);
  font-size: 16px;
}
</style>
