<script setup lang="ts">
/*
 * ORGANISM: MobileMenu — telefonda soldan açılan tam ekran menü (hedef sitedeki tasarım):
 * üstte kapat + logo + hesap/sepet, kategoriler (artı ile açılan ikonlu alt kategoriler),
 * altta Hakkımızda, Kurumsal Hediyeler, dil seçimi ve "Uygulamayı İndir".
 */
import type { IconName } from '~/components/atoms/BaseIcon.vue'
const ui = useUiStore()
const catalog = useCatalogStore()
const auth = useAuthStore()
const cart = useCartStore()
const toast = useToast()
const route = useRoute()
const expanded = ref<string | null>(null)
const langOpen = ref(false)
const toggle = (key: string) => (expanded.value = expanded.value === key ? null : key)
watch(() => route.fullPath, () => ui.drawer === 'menu' && ui.closeDrawer())
const aboutMenu: Array<{ label: string; to: string; icon: IconName }> = [
  { label: 'Hikayemiz', to: '/hikayemiz', icon: 'medal' },
  { label: 'Mağazalar', to: '/magazalar', icon: 'storefront' },
  { label: 'Atölye', to: '/atolye', icon: 'coffee' },
  { label: 'Blog', to: '/blog', icon: 'article' },
  { label: 'Sıkça Sorulan Sorular', to: '/sss', icon: 'info' },
  { label: 'Sipariş Sorgula', to: '/siparis-sorgula', icon: 'package' }
]
function chooseLang(l: string) {
  langOpen.value = false
  if (l === 'EN') toast.info('English version is not available in this student project.')
}
function account() {
  if (auth.isLoggedIn) void navigateTo('/hesabim')
  else void navigateTo('/giris')
}
</script>

<template>
  <Teleport to="body">
    <Transition name="slide-left">
      <aside v-if="ui.drawer === 'menu'" class="m-menu" aria-label="Mobil menü">
        <div class="m-menu__head">
          <div class="m-menu__head-left">
            <button type="button" class="m-menu__icon" aria-label="Menüyü kapat" @click="ui.closeDrawer()"><BaseIcon name="close" :size="24" /></button>
            <NuxtLink to="/" aria-label="Anasayfa"><BaseLogo :size="50" /></NuxtLink>
          </div>
          <div class="m-menu__head-right">
            <button type="button" class="m-menu__icon" aria-label="Hesabım" @click="account"><BaseIcon name="user" :size="24" /></button>
            <button type="button" class="m-menu__icon m-menu__cart" aria-label="Sepetim" @click="ui.openDrawer('cart')">
              <BaseIcon name="bag" :size="24" />
              <span v-if="cart.count" class="m-menu__count">{{ cart.count }}</span>
            </button>
          </div>
        </div>

        <div class="m-menu__categories">
          <div v-for="cat in catalog.categories" :key="cat.slug" class="m-menu__accordion" :class="{ 'is-link': !cat.children.length }">
            <div class="m-menu__title">
              <NuxtLink :to="`/kategori/${cat.slug}`" class="m-menu__title-link">{{ cat.name.toLocaleUpperCase('tr-TR') }}</NuxtLink>
              <button v-if="cat.children.length" type="button" class="m-menu__toggle" :aria-expanded="expanded === cat.slug" :aria-label="`${cat.name} alt kategorileri`" @click="toggle(cat.slug)">
                <BaseIcon :name="expanded === cat.slug ? 'minus' : 'plus'" :size="24" />
              </button>
            </div>
            <div v-if="expanded === cat.slug" class="m-menu__detail-list">
              <NuxtLink v-for="child in cat.children" :key="child.slug" :to="catalog.categoryPath(child)" class="m-menu__detail-item">
                <span class="m-menu__detail-icon"><img :src="child.image" alt="" width="36" height="36"></span>
                <span class="m-menu__detail-title">{{ child.name.toLocaleUpperCase('tr-TR') }}</span>
              </NuxtLink>
            </div>
          </div>
        </div>

        <div class="m-menu__info">
          <div class="m-menu__info-wrapper">
            <div class="m-menu__info-accordion">
              <button type="button" class="m-menu__info-title" :aria-expanded="expanded === 'about'" @click="toggle('about')">
                Hakkımızda <BaseIcon :name="expanded === 'about' ? 'minus' : 'plus'" :size="24" />
              </button>
              <div v-if="expanded === 'about'" class="m-menu__info-detail">
                <NuxtLink v-for="link in aboutMenu" :key="link.label" :to="link.to" class="m-menu__info-item">
                  <span class="m-menu__info-icon"><BaseIcon :name="link.icon" :size="24" :stroke-width="1.2" /></span>
                  <span class="m-menu__info-text">{{ link.label }}</span>
                </NuxtLink>
              </div>
            </div>
            <div class="m-menu__info-accordion"><NuxtLink to="/kurumsal-hediyeler" class="m-menu__info-title">Kurumsal Hediyeler</NuxtLink></div>
            <div class="m-menu__lang">
              <button type="button" class="m-menu__pill" :aria-expanded="langOpen" @click="langOpen = !langOpen">TR <BaseIcon name="chevron-down" :size="14" /></button>
              <ul v-if="langOpen" class="m-menu__lang-list">
                <li><button type="button" class="is-selected" @click="chooseLang('TR')">Türkçe</button></li>
                <li><button type="button" @click="chooseLang('EN')">English</button></li>
              </ul>
            </div>
          </div>
          <div class="m-menu__app-wrap"><span class="m-menu__app">Uygulamayı İndir</span></div>
        </div>
      </aside>
    </Transition>
  </Teleport>
</template>

<style scoped>
.nav__desktop {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 25px;
}

/* ---------- Mobil menü: gerçek sitedeki _5BdgWq_* ve _aGpxq_* ölçüleri ---------- */
.m-menu {
  position: fixed;
  inset: 0;
  z-index: calc(var(--z-drawer) + 1);
  display: flex;
  flex-direction: column;
  overflow-y: auto;
  background: var(--neutral-50);
}
.m-menu__head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 20px;
  border-bottom: 1px solid var(--neutral-100);
  background: var(--white);
}
.m-menu__head-left {
  display: flex;
  align-items: center;
  gap: 16px;
}
.m-menu__head-right {
  display: flex;
  align-items: center;
  gap: 2px;
}
.m-menu__icon {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 10px;
  color: var(--black);
}
.m-menu__head-left .m-menu__icon {
  padding: 0;
}

/* Kategori listesi */
.m-menu__categories {
  padding: 0 20px;
  background: var(--white);
}
.m-menu__accordion {
  padding: 20px 0;
  border-bottom: 1px solid var(--neutral-100);
}
.m-menu__title {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
}
.m-menu__title-link {
  flex: 1;
  color: var(--black);
  font-size: 16px;
  font-weight: 600;
}
.m-menu__toggle {
  display: flex;
  color: var(--black);
}
.m-menu__detail-list {
  display: flex;
  flex-direction: column;
  padding-top: 6px;
}
.m-menu__detail-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 5px 0;
}
.m-menu__detail-icon {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 50px;
  height: 50px;
  padding: 6px;
  border: 1px solid var(--neutral-100);
  border-radius: 8px;
  transition: all 0.3s;
}
.m-menu__detail-icon img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}
.m-menu__detail-item:hover .m-menu__detail-icon,
.m-menu__detail-item.router-link-exact-active .m-menu__detail-icon {
  border-color: var(--primary-700);
}
.m-menu__detail-title {
  color: var(--black);
  font-size: 14px;
  font-weight: 400;
}

/* Hakkımızda bölümü (gri zemin) */
.m-menu__info {
  display: flex;
  flex: 1;
  flex-direction: column;
  justify-content: space-between;
  gap: 20px;
  background: var(--neutral-50);
}
.m-menu__info-wrapper {
  padding: 0 20px;
}
.m-menu__info-accordion {
  padding: 10px 0;
  border-bottom: 1px solid var(--neutral-100);
}
.m-menu__info-title {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  padding: 10px 0;
  color: var(--black);
  font-size: 16px;
  font-weight: 600;
  text-align: left;
}
.m-menu__info-detail {
  display: flex;
  flex-direction: column;
  padding: 0 10px 10px;
}
.m-menu__info-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 5px 0;
}
.m-menu__info-icon {
  display: flex;
  justify-content: center;
  align-items: center;
  color: var(--black);
}
.m-menu__info-text {
  color: var(--black);
  font-size: 14px;
  font-weight: 400;
}
.m-menu__lang {
  position: relative;
  padding: 20px 0 0;
}
.m-menu__pill {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 10px 20px;
  border: 1px solid var(--neutral-100);
  border-radius: 100px;
  background: var(--white);
  color: var(--black);
  font-size: 16px;
  font-weight: 500;
}
.m-menu__lang-list {
  position: absolute;
  bottom: calc(100% + 6px);
  left: 0;
  z-index: 2;
  min-width: 160px;
  padding: 12px;
  border: 1px solid var(--neutral-100);
  border-radius: 20px;
  background: var(--white);
  box-shadow: 0 2px 10px #0000001a;
}
.m-menu__lang-list button {
  width: 100%;
  padding: 10px;
  border-bottom: 1px solid var(--neutral-100);
  font-size: 14px;
  text-align: left;
}
.m-menu__lang-list li:last-child button {
  border-bottom: none;
}
.m-menu__lang-list button.is-selected {
  color: var(--primary-700);
}
.m-menu__app-wrap {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 0 20px;
}
.m-menu__app {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  max-width: 335px;
  height: 50px;
  margin: 30px 0;
  padding: 10px;
  border-radius: 100px;
  background-color: var(--primary-700);
  color: var(--white);
  font-size: 16px;
  font-weight: 600;
  text-align: center;
}

@media (max-width: 1023px) {
  .nav__desktop {
    display: none;
  }
}
@media (min-width: 1024px) {
  .m-menu {
    display: none;
  }
}


.m-menu__cart { position: relative; }
.m-menu__count { position: absolute; top: 2px; left: 23px; display: flex; justify-content: center; align-items: center; min-width: 20px; height: 20px; padding: 4px; border: 2px solid var(--white); border-radius: 999px; background: var(--black); color: var(--white); font-size: 12px; }
</style>
