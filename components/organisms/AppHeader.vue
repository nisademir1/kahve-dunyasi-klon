<script setup lang="ts">
/*
 * ORGANISM: AppHeader — hedef sitedeki header düzeni:
 *  1) AnnouncementBar (sayfayla birlikte kayar)
 *  2) Yapışkan blok: bilgi çubuğu (uygulama ikonları | çağrı merkezi ... TR | Kurumsal Hediyeler | Hakkımızda)
 *     + ana satır (logo + kategori menüsü ... arama | hesap | sepet). 1024px altında mobil satır.
 * Sepet adedi kullanıcıya özel olduğu için <ClientOnly> içinde çizilir (hidrasyon uyumu).
 */
import type { IconName } from '~/components/atoms/BaseIcon.vue'

const catalog = useCatalogStore()
const ui = useUiStore()
const auth = useAuthStore()
const cart = useCartStore()
const toast = useToast()
const route = useRoute()
const router = useRouter()
const lang = ref('TR')
const PHONE = '0 (850) 000 00 00'

const aboutMenu: Array<{ label: string; to: string; icon: IconName }> = [
  { label: 'Hikayemiz', to: '/hikayemiz', icon: 'medal' },
  { label: 'Mağazalar', to: '/magazalar', icon: 'storefront' },
  { label: 'Atölye', to: '/atolye', icon: 'coffee' },
  { label: 'Blog', to: '/blog', icon: 'article' },
  { label: 'Kariyer', to: '/kariyer', icon: 'briefcase' },
  { label: 'Franchise', to: '/franchise', icon: 'storefront' },
  { label: 'Kampanyalar', to: '/kampanya', icon: 'tag' },
  { label: 'Sıkça Sorulan Sorular', to: '/sss', icon: 'info' },
  { label: 'İletişim', to: '/iletisim', icon: 'headset' }
]
const storeLinks: Array<{ icon: IconName; label: string }> = [
  { icon: 'play-store', label: 'Google Play' },
  { icon: 'apple', label: 'App Store' },
  { icon: 'app-gallery', label: 'AppGallery' }
]

function setLang(value: string) {
  if (value === 'EN') toast.info('English version is not available in this student project.')
  else lang.value = value
}
function goAccount() {
  if (auth.isLoggedIn) void router.push('/hesabim')
  else void router.push({ path: '/giris', query: route.path === '/' ? {} : { redirect: route.fullPath } })
}
const hideMobileSearch = computed(() => route.path === '/sepet')
</script>

<template>
  <header class="header">
    <AnnouncementBar />
    <div class="header__sticky">
      <!-- Bilgi çubuğu (≥1024px) -->
      <div class="info-bar">
        <div class="info-bar__content container">
          <div class="info-bar__left">
            <div class="info-bar__apps">
              <span v-for="s in storeLinks" :key="s.label" :title="s.label" class="info-bar__app"><BaseIcon :name="s.icon" :size="16" /></span>
            </div>
            <a class="info-bar__call" :href="`tel:${PHONE.replace(/\D/g, '')}`"><BaseIcon name="headset" :size="20" /><span>{{ PHONE }}</span></a>
          </div>
          <div class="info-bar__right">
            <div class="info-bar__item dropdown">
              <span class="dropdown__toggle">{{ lang }} <BaseIcon name="chevron-down" :size="14" /></span>
              <ul class="dropdown__menu dropdown__menu--lang">
                <li :class="{ 'is-selected': lang === 'TR' }" @click="setLang('TR')">Türkçe</li>
                <li @click="setLang('EN')">English</li>
              </ul>
            </div>
            <NuxtLink to="/kurumsal-hediyeler" class="info-bar__item">Kurumsal Hediyeler</NuxtLink>
            <div class="info-bar__item dropdown">
              <span class="dropdown__toggle">Hakkımızda <BaseIcon name="chevron-down" :size="14" /></span>
              <ul class="dropdown__menu dropdown__menu--about">
                <li v-for="link in aboutMenu" :key="link.label">
                  <NuxtLink :to="link.to"><span class="about-icon"><BaseIcon :name="link.icon" :size="24" :stroke-width="1.3" /></span>{{ link.label }}</NuxtLink>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <!-- Ana satır (≥1024px) -->
      <div class="main-row">
        <div class="main-row__content container">
          <div class="main-row__categories">
            <NuxtLink to="/" aria-label="Anasayfa"><BaseLogo :size="67" /></NuxtLink>
            <nav aria-label="Kategoriler">
              <ul class="main-row__nav">
                <NavigationItem v-for="cat in catalog.categories" :key="cat.slug" :label="cat.name" :to="`/kategori/${cat.slug}`" />
              </ul>
            </nav>
          </div>
          <div class="main-row__menu">
            <button type="button" class="main-row__item" aria-label="Ürün ara" @click="ui.openDrawer('search')"><BaseIcon name="search" :size="24" /></button>
            <button type="button" class="main-row__item" :aria-label="auth.isLoggedIn ? 'Hesabım' : 'Giriş yap'" @click="goAccount"><BaseIcon name="user" :size="24" /></button>
            <button type="button" class="main-row__item cart-btn" aria-label="Sepetim" @click="ui.openDrawer('cart')">
              <BaseIcon name="bag" :size="24" />
              <ClientOnly><span v-if="cart.count" class="cart-btn__count">{{ cart.count > 99 ? '99+' : cart.count }}</span></ClientOnly>
            </button>
          </div>
        </div>
      </div>

      <!-- Mobil header (<1024px) -->
      <div class="mobile-row">
        <div class="mobile-row__content">
          <div class="mobile-row__left">
            <button type="button" aria-label="Menüyü aç" @click="ui.openDrawer('menu')"><BaseIcon name="menu" :size="24" /></button>
            <NuxtLink to="/" aria-label="Anasayfa"><BaseLogo :size="50" /></NuxtLink>
          </div>
          <div class="mobile-row__menu">
            <button type="button" class="main-row__item" aria-label="Hesabım" @click="goAccount"><BaseIcon name="user" :size="24" /></button>
            <button type="button" class="main-row__item cart-btn" aria-label="Sepetim" @click="ui.openDrawer('cart')">
              <BaseIcon name="bag" :size="24" />
              <ClientOnly><span v-if="cart.count" class="cart-btn__count">{{ cart.count > 99 ? '99+' : cart.count }}</span></ClientOnly>
            </button>
          </div>
        </div>
        <div v-if="!hideMobileSearch" class="container mobile-row__search">
          <button type="button" class="mobile-row__search-input" @click="ui.openDrawer('search')"><BaseIcon name="search" :size="22" /><span>Arama yap</span></button>
        </div>
      </div>
    </div>
  </header>
</template>

<style scoped>
.header { display: contents; }
.header__sticky { position: sticky; top: 0; z-index: var(--z-header); display: flex; flex-direction: column; width: 100%; background: var(--white); box-shadow: 0 2px 4px #0000000d; }
.info-bar { display: none; width: 100%; height: 53px; border-top: 1px solid var(--neutral-100); border-bottom: 1px solid var(--neutral-100); }
.info-bar__content { display: flex; justify-content: space-between; align-items: center; height: 100%; }
.info-bar__left { display: flex; align-items: center; height: 100%; }
.info-bar__apps { display: flex; align-items: center; gap: 12px; height: 100%; padding: 0 15px; border-right: 1px solid var(--neutral-100); }
.info-bar__app { display: grid; place-items: center; width: 32px; height: 32px; border: 1px solid var(--neutral-100); border-radius: 50%; }
.info-bar__call { display: flex; align-items: center; gap: 10px; height: 100%; padding: 0 20px; font-size: 13px; color: #000; }
.info-bar__right { display: flex; align-items: center; height: 100%; margin-right: 15px; border-left: 1px solid var(--neutral-100); }
.info-bar__item { display: flex; align-items: center; gap: 20px; height: 100%; padding: 0 20px; border-right: 1px solid var(--neutral-100); color: var(--neutral-800); font-size: 13px; font-weight: 500; cursor: pointer; }
.dropdown { position: relative; }
.dropdown__toggle { display: flex; align-items: center; gap: 4px; }
.dropdown__menu { position: absolute; top: 45px; right: 0; z-index: 1000; display: none; background: var(--white); border: 1px solid var(--neutral-100); box-shadow: 0 2px 10px #0000001a; }
.dropdown:hover .dropdown__menu { display: block; }
.dropdown__menu::before { content: ''; position: absolute; top: -8px; right: 14px; border-style: solid; border-width: 0 8px 8px; border-color: transparent transparent var(--neutral-100); }
.dropdown__menu::after { content: ''; position: absolute; top: -7px; right: 15px; border-style: solid; border-width: 0 7px 7px; border-color: transparent transparent var(--white); }
.dropdown__menu--lang { min-width: 112px; border-radius: 12px; }
.dropdown__menu--lang li { padding: 8px 12px; font-size: 14px; font-weight: 400; color: var(--neutral-800); border-bottom: 1px solid var(--neutral-100); }
.dropdown__menu--lang li:last-child { border-bottom: none; }
.dropdown__menu--lang li:hover { background: var(--neutral-50); }
.dropdown__menu--lang li.is-selected { color: var(--primary-700); font-weight: 500; }
.dropdown__menu--about { width: 253px; padding: 15px; border-radius: 20px; }
.dropdown__menu--about li { padding: 10px; font-size: 14px; font-weight: 500; border-bottom: 1px solid var(--neutral-100); }
.dropdown__menu--about li:last-child { border-bottom: none; }
.dropdown__menu--about a { display: flex; align-items: center; color: var(--black); }
.about-icon { display: flex; align-items: center; margin-right: 10px; }
.main-row { display: none; position: relative; }
.main-row__content { display: flex; justify-content: space-between; align-items: center; min-height: 71px; margin-bottom: 20px; }
.main-row__categories { display: flex; align-items: center; gap: 30px; }
.main-row__nav { display: flex; align-items: center; gap: 20px; }
.main-row__menu { display: flex; align-items: center; gap: 10px; }
.main-row__item { position: relative; display: flex; justify-content: center; align-items: center; padding: 10px; color: var(--black); }
.cart-btn__count { position: absolute; top: 2px; left: 23px; display: flex; justify-content: center; align-items: center; min-width: 20px; height: 20px; padding: 4px; border: 2px solid var(--white); border-radius: 999px; background: var(--black); color: var(--white); font-size: 12px; line-height: 1; }
.mobile-row__content { display: flex; justify-content: space-between; align-items: center; min-height: 80px; padding: 12px 20px; border-top: 1px solid var(--neutral-100); border-bottom: 1px solid var(--neutral-100); }
.mobile-row__left { display: flex; align-items: center; gap: 16px; }
.mobile-row__menu { display: flex; align-items: center; gap: 2px; }
.mobile-row__search { margin-top: 12px; margin-bottom: 12px; }
.mobile-row__search-input { display: flex; align-items: center; gap: 14px; width: 100%; height: 44px; padding: 0 20px; border: 1px solid var(--neutral-50); border-radius: 12px; color: var(--neutral-400); font-size: 13px; text-align: left; }
@media screen and (min-width: 768px) {
  .header__sticky { gap: 20px; }
}
@media screen and (min-width: 1024px) {
  .info-bar, .main-row { display: block; }
  .mobile-row { display: none; }
}
</style>
