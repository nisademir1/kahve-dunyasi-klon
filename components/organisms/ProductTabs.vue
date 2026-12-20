<script setup lang="ts">
/*
 * ORGANISM: ProductTabs — hedef sitedeki ürün sekmeleri: Ürün Açıklaması / Teslimat Bilgileri / Değerlendirmeler.
 * Açık sekme useState ile paylaşılır; ürün özetindeki "Değerlendirmeler" bağlantısı yorum sekmesini açar.
 */
import type { Product } from '~/types'
const props = defineProps<{ product: Product }>()
const active = useState<'aciklama' | 'teslimat' | 'yorumlar'>('product-tab', () => 'aciklama')
onBeforeUnmount(() => (active.value = 'aciklama'))
const reviewCount = useState(`reviews-${props.product.id}`, () => 0)
const tabs = computed(() => [
  { key: 'aciklama' as const, label: 'Ürün Açıklaması' },
  { key: 'teslimat' as const, label: 'Teslimat Bilgileri' },
  { key: 'yorumlar' as const, label: `Değerlendirmeler - ${reviewCount.value}` }
])
</script>

<template>
  <section id="urun-sekmeleri" class="tabs">
    <div class="tabs__list-container">
      <div class="tabs__list" role="tablist">
        <button v-for="t in tabs" :key="t.key" type="button" role="tab" class="tabs__tab" :class="{ 'is-active': active === t.key }" :aria-selected="active === t.key" @click="active = t.key">{{ t.label }}</button>
      </div>
    </div>
    <div v-show="active === 'aciklama'" class="desc" role="tabpanel">
      <div class="desc__left"><p>{{ product.description }}</p></div>
      <div class="desc__right">
        <div v-for="d in product.details" :key="d.label" class="desc__block"><p>{{ d.label }}</p><div>{{ d.value }}</div></div>
      </div>
    </div>
    <div v-show="active === 'teslimat'" class="desc desc--single" role="tabpanel">
      <div class="desc__left">
        <p>Siparişleriniz 1-3 iş günü içinde kargoya verilir. {{ formatPrice(FREE_SHIPPING_LIMIT) }} ve üzeri siparişlerde kargo ücretsizdir.</p>
        <p>Açılmamış ürünleri teslimden itibaren 14 gün içinde iade edebilirsiniz. Ayrıntılar için <NuxtLink to="/iade-ve-degisim">İade ve Değişim</NuxtLink> sayfasına bakın.</p>
      </div>
    </div>
    <div v-show="active === 'yorumlar'" role="tabpanel"><ProductReviews :product="product" /></div>
  </section>
</template>

<style scoped>
.tabs { display: flex; flex-direction: column; width: 100%; margin-top: 66px; scroll-margin-top: 180px; }
.tabs__list-container { border-bottom: 1px solid var(--neutral-100); overflow-x: auto; scrollbar-width: none; }
.tabs__list { display: flex; gap: 30px; width: max-content; }
.tabs__tab { padding: 22px 0; color: #949494; font-size: 16px; border-bottom: 2px solid transparent; }
.tabs__tab.is-active { border-color: var(--primary-700); color: var(--black); font-weight: 500; }
.desc { display: grid; grid-template-columns: 1fr; column-gap: 50px; padding-top: 40px; }
.desc__left { display: flex; flex-direction: column; gap: 12px; color: var(--neutral-800); font-size: 14px; line-height: 160%; }
.desc__left a { color: var(--primary-700); text-decoration: underline; }
.desc__right { display: flex; flex-direction: column; gap: 20px; padding: 15px 0; line-height: 28px; }
.desc__block { display: flex; flex-direction: column; gap: 4px; color: var(--neutral-800); font-size: 14px; }
.desc__block p { color: var(--primary-700); font-weight: 500; }
@media screen and (min-width: 1024px) {
  .desc { grid-template-columns: 2fr 1fr; }
  .desc--single { grid-template-columns: 1fr; }
  .desc__left, .desc__block { font-size: 16px; }
}
</style>
