<script setup lang="ts">
/*
 * ORGANISM: CartSummary — sepet sayfasındaki sipariş özeti (hedef sitedeki tasarım): toplam, kargo, ürünler,
 * promosyon kodu alanı, ödeme/alışverişe devam butonları, kampanyalar bağlantısı; telefonda altta sabit çubuk.
 */
const emit = defineEmits<{ checkout: [] }>()
const cart = useCartStore()
const coupon = ref('')
const couponMessage = ref('')
const detailsOpen = ref(false)
const shippingFee = computed(() => (cart.subtotal >= FREE_SHIPPING_LIMIT ? 0 : 79.9))
const total = computed(() => cart.subtotal + shippingFee.value)
function applyCoupon() {
  // Ders projesi: gerçek kupon sistemi yoktur
  couponMessage.value = 'Girdiğiniz promosyon kodu geçerli değil.'
}
</script>

<template>
  <div class="right-side">
    <div class="order">
      <div class="order__header"><h2>Sipariş Özeti</h2></div>
      <div class="order__summary">
        <div class="order__info">
          <span class="order__total-amount order__item"><b>{{ formatPrice(total) }}</b> (KDV Dahil)</span>
          <div class="order__promotions order__item">
            <div class="order__row order__row--strong"><span>Kargo</span><b>{{ shippingFee ? formatPrice(shippingFee) : 'Ücretsiz' }}</b></div>
            <div class="order__row order__row--strong"><span>Ürünler</span><b>{{ formatPrice(cart.subtotal) }}</b></div>
          </div>
          <div class="order__cart-total order__item"><span>Sepet Toplamı</span><b>{{ formatPrice(total) }}</b></div>
        </div>
        <div class="promo">
          <span class="promo__label">Promosyon İndirimi</span>
          <form class="promo__input" @submit.prevent="applyCoupon">
            <input v-model="coupon" placeholder="Promosyon Kodu" type="text" name="couponCode" aria-label="Promosyon kodu" @input="couponMessage = ''">
            <BaseButton type="submit" class="promo__button" :disabled="!coupon.trim()">Ekle</BaseButton>
          </form>
          <span v-if="couponMessage" class="promo__message" role="alert">{{ couponMessage }}</span>
        </div>
        <div class="order__actions">
          <BaseButton class="order__button" @click="emit('checkout')">Ödeme Adımına Geç</BaseButton>
          <BaseButton variant="outline" class="order__button" to="/">Alışverişe Devam Et</BaseButton>
        </div>
      </div>
    </div>
    <NuxtLink to="/kampanya" class="campaign-btn">
      <div class="campaign-btn__text">
        <BaseIcon name="tag" :size="24" class="campaign-btn__icon" />
        <div class="campaign-btn__texts"><div class="campaign-btn__header">Kampanyalar</div><p>Sepetine uygun kampanyaları görüntüle!</p></div>
      </div>
      <BaseIcon name="chevron-right" :size="24" />
    </NuxtLink>
    <div class="bottom-bar">
      <div v-if="detailsOpen" class="bottom-bar__details">
        <div class="order__row order__row--strong"><span>Kargo</span><b>{{ shippingFee ? formatPrice(shippingFee) : 'Ücretsiz' }}</b></div>
        <div class="order__row order__row--strong"><span>Ürünler</span><b>{{ formatPrice(cart.subtotal) }}</b></div>
      </div>
      <div class="bottom-bar__container">
        <button type="button" class="bottom-bar__toggle" :class="{ 'is-open': detailsOpen }" aria-label="Fiyat detayları" @click="detailsOpen = !detailsOpen"><BaseIcon name="chevron-down" :size="20" /></button>
        <div class="bottom-bar__price">
          <span class="bottom-bar__label">Toplam Tutar</span>
          <span class="bottom-bar__total"><b>{{ formatPrice(total) }}</b> (KDV Dahil)</span>
        </div>
        <BaseButton class="bottom-bar__button" @click="emit('checkout')">Ödeme Adımına Geç</BaseButton>
      </div>
    </div>
  </div>
</template>

<style scoped>
.right-side {
  display: flex;
  flex-direction: column;
}
.order {
  width: 100%;
  height: fit-content;
  overflow: hidden;
}
.order__header {
  display: none;
}
.order__header h2 {
  color: var(--neutral-800);
  font-size: 16px;
  font-weight: 500;
}
.order__info {
  display: none;
}
.order__item {
  padding: 16px 0;
  border-bottom: 1px solid var(--neutral-100);
}
.order__item:last-child {
  border-bottom: none;
}
.order__total-amount {
  color: var(--neutral-400);
  font-size: 14px;
  font-weight: 500;
}
.order__total-amount b {
  color: var(--primary-700);
  font-size: 24px;
  font-weight: 700;
}
.order__promotions {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 20px 0;
}
.order__row,
.order__cart-total {
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: var(--neutral-400);
  font-size: 16px;
  font-weight: 400;
}
.order__row--strong b {
  color: var(--black);
}
.order__row--discount b,
.order__cart-total b {
  color: var(--primary-700);
}
.order__cart-total b {
  font-weight: 700;
}

/* Promosyon kutusu */
.promo {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 4px;
  width: 100%;
  padding: 20px;
  background-color: var(--neutral-50);
}
.promo__label {
  margin-bottom: 4px;
  color: var(--black);
  font-size: 16px;
  font-weight: 500;
}
.promo__input {
  display: flex;
  gap: 7px;
  width: 100%;
}
.promo__input input {
  flex: 1;
  width: 100%;
  padding: 14px 15px;
  border: 1px solid var(--neutral-100);
  border-radius: 10px;
  color: var(--black);
  font-size: 12px;
  font-weight: 500;
  outline: none;
}
.promo__input input::placeholder {
  color: var(--neutral-400);
  font-weight: 400;
}
.promo__button {
  width: fit-content;
  min-width: 80px;
  height: fit-content;
  max-height: 42px;
  padding: 14px 15px;
  border-radius: 10px;
  font-size: 12px;
  font-weight: 500;
}
.promo__message {
  color: var(--error-700);
  font-size: 12px;
  font-weight: 500;
}

.order__actions {
  display: none;
  flex-direction: column;
  gap: 17px;
  padding: 30px 20px;
}
.order__button {
  width: 100%;
  height: auto;
  padding: 12px 28px;
  font-size: 14px;
  font-weight: 500;
}

/* iY0O9G_campaign_button */
.campaign-btn {
  display: flex;
  justify-content: space-between;
  align-items: center;
  min-height: 75px;
  padding: 16px 20px;
  border-radius: 0;
  background: var(--primary-700);
  color: var(--white);
}
.campaign-btn__text {
  display: flex;
  gap: 12px;
}
.campaign-btn__texts {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  font-size: 12px;
  font-weight: 400;
  line-height: 20px;
}
.campaign-btn__header {
  font-size: 16px;
  font-weight: 500;
}

@media screen and (min-width: 768px) {
  .right-side {
    gap: 20px;
  }
  .order {
    width: 300px;
    border: 1px solid var(--neutral-100);
    border-radius: 20px;
  }
  .order__header {
    display: block;
    padding: 24px 30px;
    border-bottom: 1px solid var(--neutral-100);
  }
  .order__summary {
    padding: 4px 0;
  }
  .order__info {
    display: flex;
    flex-direction: column;
    padding: 4px 20px;
  }
  .order__actions {
    display: flex;
  }
  .campaign-btn {
    border-radius: 12px;
  }
  .campaign-btn__icon {
    display: none;
  }
}

/* _72tXIG: sabit alt çubuk (yalnızca telefonda) */
.bottom-bar {
  position: fixed;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 40;
}
.bottom-bar__details {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 20px;
  border-top: 1px solid var(--neutral-100);
  background: var(--white);
}
.bottom-bar__container {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 40px 20px 20px;
  border-top: 1px solid var(--neutral-100);
  background: var(--white);
}
.bottom-bar__toggle {
  position: absolute;
  top: 9px;
  left: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: var(--neutral-100);
  color: var(--black);
  transform: translateX(-50%);
}
.bottom-bar__toggle.is-open :deep(svg) {
  transform: rotate(180deg);
}
.bottom-bar__price {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.bottom-bar__label {
  color: var(--black);
  font-size: 14px;
  font-weight: 500;
}
.bottom-bar__total {
  color: var(--neutral-400);
  font-size: 14px;
  font-weight: 500;
}
.bottom-bar__total b {
  color: var(--primary-700);
  font-size: 20px;
  font-weight: 700;
}
.bottom-bar__button {
  width: 100%;
  height: 52px;
  padding: 14px 28px;
  font-size: 14px;
  font-weight: 500;
}
@media screen and (min-width: 768px) {
  .bottom-bar {
    display: none;
  }
}

</style>
