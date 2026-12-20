<script setup lang="ts">
/*
 * ORGANISM: AppFooter — hedef sitedeki footer yerleşimi:
 *  turkuaz zemin; solda kategori grupları (alt kategoriler 3 sütun) + Kurumsal + Yardım,
 *  altta ödeme yöntemleri ve telif notu; sağda koyu panelde "Bizi Takip Edin" ve sözleşmeler.
 *  1024px altında açılır-kapanır mobil footer.
 */
import type { IconName } from '~/components/atoms/BaseIcon.vue'
const catalog = useCatalogStore()
const PHONE = '0 (850) 000 00 00'
const open = ref('')
const toggle = (key: string) => (open.value = open.value === key ? '' : key)
const year = new Date().getFullYear()

const productGroups = computed(() => catalog.categories.filter((c) => c.children.length > 2))
const simpleGroups = computed(() => catalog.categories.filter((c) => c.children.length <= 2))
const kurumsal = [
  { label: 'Hikayemiz', to: '/hikayemiz' },
  { label: 'Üretim', to: '/uretim' },
  { label: 'Kurumsal Çözümler', to: '/kurumsal-cozumler' },
  { label: 'Kariyer', to: '/kariyer' },
  { label: 'Atölye', to: '/atolye' },
  { label: 'Mağazalar', to: '/magazalar' },
  { label: 'Franchise', to: '/franchise' },
  { label: 'Kampanyalar', to: '/kampanya' },
  { label: 'Blog', to: '/blog' }
]
const yardim = [
  { label: 'Sıkça Sorulan Sorular', to: '/sss' },
  { label: 'Siparişini Sorgula', to: '/siparis-sorgula' },
  { label: 'İletişim', to: '/iletisim' },
  { label: 'İade ve Değişim', to: '/iade-ve-degisim' }
]
const legal = [
  { label: 'Gizlilik Politikası', to: '/gizlilik-politikasi' },
  { label: 'Kullanım Koşulları', to: '/kullanim-kosullari' },
  { label: 'İade Koşulları', to: '/iade-ve-degisim' }
]
const social: Array<{ icon: IconName; label: string }> = [
  { icon: 'instagram', label: 'Instagram' },
  { icon: 'facebook', label: 'Facebook' },
  { icon: 'x', label: 'X' },
  { icon: 'youtube', label: 'YouTube' }
]
const copyright = `©${year} Web Programlama dersi dönem projesi — eğitim amaçlıdır, gerçek bir mağaza değildir.`
const subPath = (parent: string, slug: string) => `/kategori/${parent}/${slug}`
</script>

<template>
  <!-- Mobil / tablet footer (<1024px) -->
  <footer class="m-footer">
    <div class="m-footer__dark">
      <div class="container">
        <span class="m-footer__title">Bizi Takip Edin</span>
        <div class="m-footer__social">
          <a v-for="s in social" :key="s.icon" href="#" :aria-label="s.label" class="social-icon"><BaseIcon :name="s.icon" :size="20" /></a>
        </div>
      </div>
    </div>
    <div class="container m-footer__links-container">
      <div class="m-footer__accordion">
        <button type="button" class="m-footer__acc-title" :aria-expanded="open === 'kategoriler'" @click="toggle('kategoriler')">
          Kategoriler <BaseIcon :name="open === 'kategoriler' ? 'minus' : 'plus'" :size="24" />
        </button>
        <div v-if="open === 'kategoriler'" class="m-footer__links">
          <NuxtLink v-for="c in catalog.categories" :key="c.slug" :to="`/kategori/${c.slug}`">{{ c.name }}</NuxtLink>
        </div>
      </div>
      <div v-for="cat in productGroups" :key="cat.slug" class="m-footer__accordion">
        <button type="button" class="m-footer__acc-title" :aria-expanded="open === cat.slug" @click="toggle(cat.slug)">
          {{ cat.name }} <BaseIcon :name="open === cat.slug ? 'minus' : 'plus'" :size="24" />
        </button>
        <div v-if="open === cat.slug" class="m-footer__links">
          <NuxtLink v-for="sub in cat.children" :key="sub.slug" :to="subPath(cat.slug, sub.slug)">{{ sub.name }}</NuxtLink>
        </div>
      </div>
      <div class="m-footer__accordion">
        <button type="button" class="m-footer__acc-title" :aria-expanded="open === 'kurumsal'" @click="toggle('kurumsal')">
          Kurumsal <BaseIcon :name="open === 'kurumsal' ? 'minus' : 'plus'" :size="24" />
        </button>
        <div v-if="open === 'kurumsal'" class="m-footer__links"><NuxtLink v-for="l in kurumsal" :key="l.label" :to="l.to">{{ l.label }}</NuxtLink></div>
      </div>
      <div class="m-footer__accordion">
        <button type="button" class="m-footer__acc-title" :aria-expanded="open === 'yardim'" @click="toggle('yardim')">
          Yardım <BaseIcon :name="open === 'yardim' ? 'minus' : 'plus'" :size="24" />
        </button>
        <div v-if="open === 'yardim'" class="m-footer__links"><NuxtLink v-for="l in yardim" :key="l.label" :to="l.to">{{ l.label }}</NuxtLink></div>
      </div>
      <PaymentIcons class="m-footer__cards" inverted />
      <span class="m-footer__phone">Müşteri Hizmetleri: <b>{{ PHONE }}</b></span>
      <div class="m-footer__contracts"><NuxtLink v-for="l in legal" :key="l.label" :to="l.to">{{ l.label }}</NuxtLink></div>
    </div>
    <div class="m-footer__dark">
      <div class="container m-footer__licence"><p>{{ copyright }}</p></div>
    </div>
  </footer>

  <!-- Masaüstü footer (≥1024px) -->
  <footer class="footer">
    <div class="footer__links">
      <div class="footer__top">
        <div class="footer__categories">
          <div v-for="cat in productGroups" :key="cat.slug" class="footer__group">
            <NuxtLink :to="`/kategori/${cat.slug}`" class="footer__title">{{ cat.name }}</NuxtLink>
            <div class="footer__sub">
              <NuxtLink v-for="sub in cat.children" :key="sub.slug" :to="subPath(cat.slug, sub.slug)">{{ sub.name }}</NuxtLink>
            </div>
          </div>
          <NuxtLink v-for="cat in simpleGroups" :key="cat.slug" :to="`/kategori/${cat.slug}`" class="footer__title">{{ cat.name }}</NuxtLink>
        </div>
        <div class="footer__info">
          <div class="footer__list">
            <p class="footer__list-title">Kurumsal</p>
            <NuxtLink v-for="l in kurumsal" :key="l.label" :to="l.to">{{ l.label }}</NuxtLink>
          </div>
          <div class="footer__list">
            <p class="footer__list-title">Yardım</p>
            <NuxtLink v-for="l in yardim" :key="l.label" :to="l.to">{{ l.label }}</NuxtLink>
            <a :href="`tel:${PHONE.replace(/\D/g, '')}`" class="footer__phone"><BaseIcon name="headset" :size="20" /> {{ PHONE }}</a>
          </div>
        </div>
      </div>
      <div class="footer__bottom">
        <PaymentIcons inverted />
        <p>{{ copyright }}</p>
      </div>
    </div>
    <div class="footer__follow">
      <div>
        <p class="footer__social-title">Bizi Takip Edin</p>
        <div class="footer__social-icons">
          <a v-for="s in social" :key="s.icon" href="#" :aria-label="s.label" class="social-icon"><BaseIcon :name="s.icon" :size="20" /></a>
        </div>
      </div>
      <div class="footer__contracts"><NuxtLink v-for="l in legal" :key="l.label" :to="l.to">{{ l.label }}</NuxtLink></div>
    </div>
  </footer>
</template>

<style scoped>
.social-icon { display: grid; place-items: center; width: 44px; height: 44px; border-radius: 50%; background: var(--white); color: var(--primary-700) !important; }
.m-footer { display: flex; flex-direction: column; width: 100%; margin-top: 64px; background-color: var(--primary-700); color: var(--white); }
.m-footer a { color: var(--white); }
.m-footer__dark { background: #00000012; }
.m-footer__title { display: flex; width: 100%; margin-top: 40px; padding-bottom: 28px; font-size: 18px; font-weight: 500; }
.m-footer__social { display: flex; gap: 15px; margin-bottom: 40px; }
.m-footer__links-container { display: flex; flex-direction: column; align-items: center; margin-top: 40px; margin-bottom: 50px; }
.m-footer__accordion { width: 100%; border-bottom: 1px solid var(--white); }
.m-footer__acc-title { display: flex; justify-content: space-between; align-items: center; width: 100%; padding: 20px 0; color: var(--white); font-size: 16px; font-weight: 500; text-align: left; }
.m-footer__links { display: flex; flex-direction: column; gap: 20px; padding-bottom: 25px; font-size: 16px; }
.m-footer__cards { margin: 50px 0 40px; }
.m-footer__phone { font-size: 14px; }
.m-footer__contracts { display: flex; flex-direction: column; align-items: center; gap: 20px; margin-top: 24px; font-size: 12px; }
.m-footer__licence { padding: 24px 0; }
.m-footer__licence p { text-align: center; font-size: 12px; }
.footer { display: none; width: 100%; margin-top: 64px; background-color: var(--primary-700); color: var(--white); }
.footer a { color: var(--white); }
.footer__links { display: flex; flex-direction: column; justify-content: space-between; width: 100%; margin-left: 55px; padding: 80px 0 40px; }
.footer__top { display: flex; align-items: flex-start; gap: 105px; margin-bottom: 50px; }
.footer__categories { display: flex; flex-direction: column; align-items: flex-start; gap: 24px; }
.footer__group { display: flex; flex-direction: column; gap: 11px; }
.footer__title { font-size: 16px; font-weight: 500; }
.footer__sub { display: grid; grid-template-columns: repeat(3, auto); justify-content: start; column-gap: 20px; }
.footer__sub a { white-space: nowrap; font-size: 14px; line-height: 240%; }
.footer__info { display: flex; flex-wrap: wrap; align-items: flex-start; gap: 32px; }
.footer__list { display: flex; flex-direction: column; font-size: 16px; }
.footer__list-title { margin-bottom: 10px; font-weight: 500; }
.footer__list a { display: flex; align-items: center; gap: 10px; line-height: 240%; }
.footer__list a.footer__phone { font-weight: 500; }
.footer__bottom { display: flex; flex-direction: column; gap: 50px; }
.footer__bottom p { font-size: 12px; }
.footer__follow { display: flex; flex-direction: column; justify-content: space-between; gap: 40px; width: 560px; min-width: 560px; padding: 80px 75px 40px; background: #0000000d; font-size: 14px; line-height: 170%; }
.footer__social-title { padding-bottom: 28px; font-size: 18px; font-weight: 500; line-height: normal; }
.footer__social-icons { display: flex; gap: 15px; }
.footer__contracts { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 20px; }
.footer__contracts a { white-space: nowrap; }
@media screen and (min-width: 1024px) {
  .m-footer { display: none; }
  .footer { display: flex; justify-content: flex-end; gap: 20px; min-height: 700px; }
}
@media screen and (min-width: 1024px) and (max-width: 1400px) {
  .footer__top { gap: 48px; }
  .footer__follow { width: 380px; min-width: 380px; padding: 80px 40px 40px; }
}
</style>
