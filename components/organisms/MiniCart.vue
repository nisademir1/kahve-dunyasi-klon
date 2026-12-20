<script setup lang="ts">
/*
 * ORGANISM: MiniCart — sağdan açılan sepet çekmecesi (hedef sitedeki tasarım):
 * başlık + ürün sayısı, kargo kampanya şeridi, ürün listesi, açılır fiyat detayı, ara toplam,
 * "Sepete Git" ve "Ödeme Yap" butonları.
 */
const ui = useUiStore()
const cart = useCartStore()
const router = useRouter()
const route = useRoute()
const detailsOpen = ref(false)
const open = computed(() => ui.drawer === 'cart')
const shippingFee = computed(() => (cart.subtotal >= FREE_SHIPPING_LIMIT ? 0 : 79.9))
watch(() => route.fullPath, () => open.value && ui.closeDrawer())
function onKey(e: KeyboardEvent) {
  if (e.key === 'Escape' && open.value) ui.closeDrawer()
}
onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => window.removeEventListener('keydown', onKey))
function go(path: string) {
  ui.closeDrawer()
  void router.push(path)
}
</script>

<template>
  <Teleport to="body">
    <Transition name="fade"><div v-if="open" class="drawer-overlay" @click="ui.closeDrawer()" /></Transition>
    <Transition name="slide-right">
      <aside v-if="open" class="drawer" role="dialog" aria-modal="true" aria-label="Sepetim">
        <header class="drawer__header">
          <div class="drawer__title"><p>Sepetim</p><span v-if="cart.count">({{ cart.count }} Ürün Eklendi)</span></div>
          <button type="button" aria-label="Sepeti kapat" @click="ui.closeDrawer()"><BaseIcon name="close" :size="24" /></button>
        </header>
        <div class="drawer__content">
          <div class="drawer__campaign"><span>{{ FREE_SHIPPING_LIMIT }} TL VE ÜZERİ SİPARİŞLERİNİZDE <b>KARGO BEDAVA!</b> 🎉</span></div>
          <div v-if="cart.isEmpty" class="drawer__list drawer__list--empty">
            <div class="drawer__empty">
              <BaseIcon name="bag" :size="44" :stroke-width="1.4" />
              <h3>Sepetin şu an boş</h3>
              <p>Sepetinde ürün bulunmamaktadır.</p>
              <BaseButton @click="go('/kampanya')">Alışverişe Başla</BaseButton>
            </div>
          </div>
          <template v-else>
            <div class="drawer__list">
              <CartItemRow
                v-for="item in cart.items"
                :key="`${item.productId}-${item.variantId}`"
                :item="item"
                size="medium"
                class="drawer__product"
                @update:quantity="(q) => cart.setQuantity(item.productId, item.variantId, q)"
                @remove="cart.remove(item.productId, item.variantId)"
                @navigate="ui.closeDrawer()"
              />
            </div>
            <div class="drawer__actions">
              <div class="drawer__price-details">
                <button type="button" class="drawer__details-btn" :aria-expanded="detailsOpen" aria-label="Fiyat detayları" @click="detailsOpen = !detailsOpen">
                  <BaseIcon :name="detailsOpen ? 'chevron-down' : 'chevron-up'" :size="18" />
                </button>
                <hr>
              </div>
              <div v-if="detailsOpen" class="drawer__promotions">
                <div class="drawer__promo"><span>Ürünlerin Toplamı</span><b>{{ formatPrice(cart.subtotal) }}</b></div>
                <div class="drawer__promo"><span>Kargo</span><b>{{ shippingFee ? formatPrice(shippingFee) : 'Ücretsiz' }}</b></div>
              </div>
              <div class="drawer__subtotal"><span>Ara Toplam</span><p>{{ formatPrice(cart.subtotal + shippingFee) }}</p></div>
              <div class="drawer__buttons">
                <BaseButton variant="outline" class="drawer__button" @click="go('/sepet')">Sepete Git</BaseButton>
                <BaseButton class="drawer__button" @click="go('/odeme/adres')">Ödeme Yap</BaseButton>
              </div>
            </div>
          </template>
        </div>
      </aside>
    </Transition>
  </Teleport>
</template>

<style scoped>
.drawer-overlay { position: fixed; inset: 0; z-index: var(--z-drawer); background: #00000080; }
.drawer { position: fixed; top: 0; right: 0; z-index: calc(var(--z-drawer) + 1); display: flex; flex-direction: column; width: 100%; height: 100%; background: #fff; box-shadow: -2px 0 5px #00000080; }
.drawer__header { display: flex; justify-content: space-between; align-items: center; padding: 30px 30px 21px; border-bottom: 1px solid var(--neutral-100); box-shadow: 0 2px 4px #0000001a; }
.drawer__title { display: flex; flex-flow: wrap; align-items: center; gap: 10px; }
.drawer__title p { font-size: 18px; font-weight: 500; }
.drawer__title span { color: var(--neutral-400); font-size: 14px; }
.drawer__content { position: relative; display: flex; flex: 1; flex-direction: column; min-height: 0; }
.drawer__campaign { padding: 15px; border-bottom: 1px solid var(--black); overflow-x: auto; }
.drawer__campaign span { display: block; width: max-content; font-size: 12px; font-weight: 500; }
.drawer__campaign b { color: var(--secondary-700); }
.drawer__list { display: flex; flex: 1; flex-direction: column; padding: 0 15px; overflow-y: auto; }
.drawer__product { padding: 20px 0; border-bottom: 1px solid var(--neutral-100); }
.drawer__product:last-child { border-bottom: none; }
.drawer__list--empty { justify-content: center; align-items: center; }
.drawer__empty { display: flex; flex-direction: column; align-items: center; gap: 12px; color: var(--primary-700); text-align: center; }
.drawer__empty h3 { color: var(--black); font-size: 24px; font-weight: 500; }
.drawer__empty p { margin-bottom: 18px; color: var(--black); font-size: 14px; }
.drawer__actions { display: flex; flex-direction: column; gap: 14px; padding: 20px; background: var(--white); }
.drawer__price-details { display: flex; flex-direction: column; align-items: center; }
.drawer__price-details hr { width: 100%; border: none; border-top: 1px solid var(--neutral-100); }
.drawer__details-btn { z-index: 2; display: flex; justify-content: center; align-items: center; width: 30px; height: 30px; margin-bottom: -15px; border-radius: 50%; background: var(--neutral-100); }
.drawer__promotions { display: flex; flex-direction: column; gap: 16px; padding-top: 20px; }
.drawer__promo { display: flex; justify-content: space-between; color: var(--neutral-400); font-size: 16px; }
.drawer__promo b { color: var(--black); }
.drawer__subtotal { display: flex; justify-content: space-between; font-size: 16px; font-weight: 500; }
.drawer__subtotal span { color: var(--neutral-400); }
.drawer__subtotal p { color: var(--primary-700); }
.drawer__buttons { display: flex; gap: 15px; }
.drawer__button { width: 50%; height: auto; padding: 14px 28px; font-size: 14px; font-weight: 500; }
@media screen and (min-width: 768px) {
  .drawer { max-width: 485px; }
  .drawer__campaign { padding: 15px 30px; }
  .drawer__list { padding: 0 30px; }
  .drawer__actions { padding: 25px 30px 30px; }
  .drawer__button { padding: 16px 32px; font-size: 18px; }
}
</style>
