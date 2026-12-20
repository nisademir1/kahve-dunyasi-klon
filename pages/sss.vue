<script setup lang="ts">
/*
 * PAGE: Sıkça Sorulan Sorular (SSG) — /sss
 * Hedef sitedeki düzen: üstte gri alan (sayfa yolu + başlık + kahve çekirdekleri), solda konu listesi
 * (seçilinin solunda yeşil çizgi), sağda "• Soru" + cevap; mobilde konu seçim kutusu.
 * Sorular build sırasında Express API'den (/api/faqs) alınır.
 */
import type { Faq } from '~/types'
usePageSeo({ title: 'Sıkça Sorulan Sorular', description: 'Üyelik, sipariş, kargo, ödeme ve iade hakkında sık sorulan sorular.' })
const { data: faqs, error, refresh } = await useApiData<Faq[]>('faqs', '/faqs', undefined, { default: () => [] })
const CONTACT = 'Bize Ulaşın'
const topics = computed(() => [...new Set((faqs.value ?? []).map((f) => f.topic)), CONTACT].map((t) => ({ value: t, label: t })))
const active = ref(faqs.value?.[0]?.topic ?? 'Üyelik')
const items = computed(() => (faqs.value ?? []).filter((f) => f.topic === active.value))
useHead(() => ({
  script: [{
    type: 'application/ld+json',
    innerHTML: JSON.stringify({
      '@context': 'https://schema.org', '@type': 'FAQPage',
      mainEntity: (faqs.value ?? []).map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } }))
    })
  }]
}))
</script>

<template>
  <div class="faq">
    <div class="faq__hero">
      <img src="/img/patterns/faq-hero.svg" alt="" aria-hidden="true">
      <div class="container">
        <div class="faq__hero-inner">
          <BreadcrumbNav :items="[{ label: 'Sıkça Sorulan Sorular' }]" />
          <div class="faq__hero-title"><h1>Sıkça Sorulan Sorular</h1></div>
        </div>
      </div>
    </div>
    <div class="container">
      <ErrorState v-if="error" @retry="refresh()" />
      <div v-else class="faq__container">
        <div class="faq__topics">
          <div class="faq__mobile-options"><BaseSelect v-model="active" :options="topics" placeholder="Konu" /></div>
          <div class="faq__options">
            <button v-for="t in topics" :key="t.value" type="button" class="faq__option" :class="{ 'is-active': active === t.value }" @click="active = t.value">
              <svg width="3" height="44" viewBox="0 0 3 44" aria-hidden="true"><path d="M1 0C2.1 0 3 .9 3 2v40c0 1.1-.9 2-2 2H0V0h1Z" :fill="active === t.value ? '#005E5B' : 'transparent'" /></svg>
              <div>{{ t.label }}</div>
            </button>
          </div>
        </div>
        <div class="faq__questions">
          <template v-if="active !== CONTACT">
            <div v-for="item in items" :key="item.id">
              <h2 class="faq__question">• {{ item.question }}</h2>
              <div class="faq__answer">{{ item.answer }}</div>
            </div>
          </template>
          <div v-else>
            <h2 class="faq__question">• Bize nasıl ulaşabilirim?</h2>
            <div class="faq__answer">Müşteri Hizmetleri: <b>0 (850) 000 00 00</b><br>Hafta içi 09:00 - 18:00 saatleri arasında bize ulaşabilir ya da <NuxtLink to="/iletisim">iletişim formunu</NuxtLink> kullanabilirsiniz.</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.faq__hero {
  position: relative;
  overflow: hidden;
  background-color: var(--neutral-100);
}
.faq__hero img {
  position: absolute;
  top: -30px;
  right: -35px;
  width: fit-content;
  height: 160px;
}
.faq__hero-inner {
  position: relative;
  height: 150px;
  padding: 20px 0;
}
.faq__hero-title {
  position: absolute;
  bottom: 30px;
}
.faq__hero-title h1 {
  font-size: 22px;
  font-weight: 700;
  line-height: 33px;
}
.faq__container {
  display: flex;
  flex-direction: column;
  width: 100%;
  padding: 30px 0;
}
.faq__topics {
  width: 100%;
}
.faq__options {
  display: none;
  flex-direction: column;
  gap: 12px;
}
.faq__option {
  display: flex;
  align-items: center;
  gap: 20px;
  width: fit-content;
  color: var(--neutral-400);
  font-size: 18px;
  font-weight: 500;
  line-height: 24px;
  cursor: pointer;
  text-align: left;
}
.faq__option.is-active {
  color: var(--primary-700);
  font-weight: 400;
}
.faq__questions {
  display: flex;
  flex-direction: column;
  gap: 30px;
  width: 100%;
}
.faq__question {
  font-size: 16px;
  font-weight: 700;
  line-height: 22.4px;
}
.faq__answer {
  margin-top: 15px;
  font-size: 14px;
  font-weight: 400;
  line-height: 21px;
}
@media screen and (min-width: 768px) {
  .faq__hero img {
    top: -80px;
    right: -60px;
    height: 310px;
  }
  .faq__hero-inner {
    height: 260px;
  }
  .faq__hero-title {
    bottom: 60px;
  }
  .faq__hero-title h1 {
    font-size: 36px;
    line-height: 54px;
  }
  .faq__container {
    flex-direction: row;
    justify-content: space-between;
    padding: 80px 0;
  }
  .faq__topics {
    width: 30%;
  }
  .faq__mobile-options {
    display: none;
  }
  .faq__options {
    display: flex;
  }
  .faq__questions {
    gap: 40px;
    width: 70%;
  }
  .faq__question {
    font-size: 18px;
    line-height: 28.8px;
  }
  .faq__answer {
    margin-top: 10px;
    font-size: 16px;
    line-height: 25.6px;
  }
}
.faq__hero-title h1 { font-size: inherit; font-weight: inherit; }
.faq__question { font-size: inherit; }
.faq__answer a { color: var(--primary-700); text-decoration: underline; }
</style>
