<script setup lang="ts">
// PAGE: Sepet (CSR) — hedef sitedeki sepet sayfası: ürün listesi, "Tümünü Temizle", sipariş özeti
useSeoMeta({ title: 'Sepetim', robots: 'noindex' })
const cart = useCartStore()
const router = useRouter()
const toast = useToast()
function remove(productId: number, variantId: string | null, name: string) {
  cart.remove(productId, variantId)
  toast.info(`${name} sepetten çıkarıldı.`)
}
</script>

<template>
  <div class="cart-template">
    <div class="cart-template__breadcrumb container"><BreadcrumbNav :items="[{ label: 'Sepetim' }]" /></div>
    <h1 class="cart-template__title container">Sepetim</h1>
    <div class="cart-template__layout">
      <div class="cart-template__products">
        <div v-if="!cart.ready" class="cart-state"><BaseSpinner /></div>
        <div v-else-if="cart.isEmpty" class="cart-state">
          <BaseIcon name="bag" :size="44" />
          <h2>Sepetin şu an boş</h2>
          <p>Sepetinde ürün bulunmamaktadır.</p>
          <BaseButton to="/kampanya">Alışverişe Başla</BaseButton>
        </div>
        <template v-else>
          <div class="cart-products">
            <div class="cart-products__header"><div class="cart-products__title"><h2>Ürünler</h2><span>({{ cart.count }} Ürün)</span></div></div>
            <div class="cart-products__list">
              <CartItemRow
                v-for="item in cart.items"
                :key="`${item.productId}-${item.variantId}`"
                :item="item"
                class="cart-products__item"
                @update:quantity="(q) => cart.setQuantity(item.productId, item.variantId, q)"
                @remove="remove(item.productId, item.variantId, item.name)"
              />
            </div>
          </div>
          <button type="button" class="cart-clear" @click="cart.clear()">Tümünü Temizle</button>
        </template>
      </div>
      <CartSummary v-if="cart.ready && !cart.isEmpty" @checkout="router.push('/odeme/adres')" />
    </div>
  </div>
</template>

<style scoped>
.cart-template {
  display: flex;
  flex-direction: column;
  padding-bottom: 40px;
}
.cart-template__breadcrumb {
  margin-top: 20px;
}
.cart-template__title {
  margin-top: 30px;
  margin-bottom: 20px;
  font-size: 22px;
  font-weight: 700;
  line-height: 1.5;
}
.cart-template__layout {
  display: flex;
  flex-direction: column;
  gap: 20px;
  width: 100%;
}
.cart-template__products {
  display: flex;
  flex-direction: column;
  gap: 20px;
  width: 100%;
  height: fit-content;
}
.cart-template__extra {
  margin-top: 40px;
  margin-bottom: 40px;
}
@media screen and (min-width: 768px) {
  .cart-template__title {
    margin-bottom: 30px;
    font-size: 32px;
    font-weight: 500;
  }
  /* bölüm .main-container ile aynı genişlikte */
  .cart-template__layout {
    flex-direction: row;
    gap: 30px;
    width: 768px;
    max-width: 768px;
    margin-left: auto;
    margin-right: auto;
  }
  .cart-template__products {
    flex: 1;
    min-width: 0;
  }
}
@media screen and (min-width: 1024px) {
  .cart-template__layout {
    width: 1024px;
    max-width: 1024px;
  }
}
@media screen and (min-width: 1440px) {
  .cart-template__layout {
    width: 1320px;
    max-width: 1320px;
  }
}
/* Telefonda bölüm kenardan kenara (iY0O9G_section_layout); altta sabit toplam çubuğu için boşluk */
@media (max-width: 767px) {
  .cart-template {
    padding-bottom: 151px;
  }
}


/* iY0O9G_cart_products */
.cart-products {
  width: 100%;
  height: fit-content;
}
.cart-products__header {
  display: flex;
  justify-content: space-between;
  padding: 15px 20px;
  border-top: 1px solid var(--neutral-100);
  border-bottom: 1px solid var(--neutral-100);
}
.cart-products__title {
  display: flex;
  align-items: center;
  gap: 10px;
}
.cart-products__title h2 {
  color: var(--neutral-800);
  font-size: 16px;
  font-weight: 500;
}
.cart-products__title span {
  color: var(--neutral-400);
  font-size: 14px;
  font-weight: 400;
}
.cart-products__list {
  display: flex;
  flex-direction: column;
  padding: 10px 30px;
}
.cart-products__item {
  padding: 15px 0;
  border-bottom: 1px solid var(--neutral-100);
}
.cart-clear {
  align-self: flex-end;
  width: fit-content;
  margin-right: 8px;
  color: var(--neutral-400);
  font-size: 14px;
  font-weight: 500;
}

/* Jj0Oha_container: boş sepet (üstte ince çizgi, ortalanmış ikon / başlık / buton) */
.cart-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  padding: 30px 16px;
  border-top: 1px solid var(--neutral-100);
  text-align: center;
  color: var(--primary-700);
}
.cart-state h2 {
  margin-top: 20px;
  color: var(--black);
  font-size: 24px;
  font-weight: 500;
}
.cart-state p {
  margin-top: 10px;
  color: var(--black);
  font-size: 14px;
}
.cart-state :deep(.btn) {
  height: auto;
  margin-top: 30px;
  padding: 16px 32px;
  font-size: 14px;
  font-weight: 500;
}
.cart-state--success {
  background: var(--primary-100);
}

@media screen and (min-width: 768px) {
  .cart-products {
    flex: 1;
    border: 1px solid var(--neutral-100);
    border-radius: 20px;
  }
  .cart-products__header {
    padding: 24px 30px;
    border-top: none;
  }
  .cart-products__item {
    padding: 30px 0;
  }
  .cart-products__item:last-child {
    border-bottom: none;
  }
}

</style>
