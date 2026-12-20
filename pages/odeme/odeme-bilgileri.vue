<script setup lang="ts">
/*
 * PAGE: Ödeme 3. adım — kart bilgileri (simülasyon) veya kapıda ödeme, sözleşme onayı, siparişi tamamla.
 * Kart numarası hiçbir yere kaydedilmez; siparişe yalnızca son 4 hane yazılır.
 */
definePageMeta({ checkoutStep: 'odeme', middleware: 'checkout-step' })
const checkout = useCheckoutStore()
const toast = useToast()
const router = useRouter()
const method = ref<'kart' | 'kapida'>('kart')
const placing = ref(false)

const cardForm = useFormValidation(
  { holder: '', number: '', expiry: '', cvc: '' },
  {
    holder: [required('Kart üzerindeki ismi girin'), minLength(3)],
    number: [required('Kart numarasını girin'), cardNumber()],
    expiry: [required('Son kullanma tarihini girin'), cardExpiry()],
    cvc: [required('CVC girin'), cvc()]
  }
)
const termsForm = useFormValidation({ terms: false as boolean }, { terms: [mustBeTrue('Mesafeli satış sözleşmesini onaylamalısınız')] })

const holder = computed({ get: () => String(cardForm.values.holder), set: (v: string) => (cardForm.values.holder = v.toLocaleUpperCase('tr-TR')) })
// Kart numarasını 4'lü gruplar halinde biçimlendir
const number = computed({
  get: () => String(cardForm.values.number),
  set: (v: string) => (cardForm.values.number = v.replace(/\D/g, '').slice(0, 16).replace(/(\d{4})(?=\d)/g, '$1 '))
})
const expiry = computed({
  get: () => String(cardForm.values.expiry),
  set: (v: string) => {
    const d = v.replace(/\D/g, '').slice(0, 4)
    cardForm.values.expiry = d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d
  }
})
const cvcValue = computed({ get: () => String(cardForm.values.cvc), set: (v: string) => (cardForm.values.cvc = v.replace(/\D/g, '').slice(0, 3)) })
const terms = computed({ get: () => termsForm.values.terms === true, set: (v: boolean) => (termsForm.values.terms = v) })

async function placeOrder() {
  const cardOk = method.value === 'kapida' || cardForm.validate()
  const termsOk = termsForm.validate()
  if (!cardOk || !termsOk) return
  placing.value = true
  try {
    const order = await checkout.placeOrder({
      method: method.value,
      cardLast4: method.value === 'kart' ? number.value.replace(/\D/g, '').slice(-4) : null
    })
    cardForm.reset()
    await router.replace(`/siparis-onay/${order.id}`)
  } catch {
    toast.error('Sipariş oluşturulamadı. Lütfen tekrar deneyin.')
  } finally {
    placing.value = false
  }
}
</script>

<template>
  <div class="step">
    <section class="step__main">
      <BaseHeading :level="1" size="md" class="step__title">Ödeme Bilgileri</BaseHeading>
      <p class="step__note"><BaseIcon name="info" :size="18" /> Bu bir ders projesidir; gerçek ödeme alınmaz. Test için 4111 1111 1111 1111 numarasını kullanabilirsiniz.</p>

      <div class="step__methods" role="radiogroup" aria-label="Ödeme yöntemi">
        <div class="step__option" :class="{ 'is-selected': method === 'kart' }">
          <BaseRadio v-model="method" value="kart" name="payment"><strong>Kredi / Banka Kartı</strong></BaseRadio>
        </div>
        <div class="step__option" :class="{ 'is-selected': method === 'kapida' }">
          <BaseRadio v-model="method" value="kapida" name="payment"><strong>Kapıda Ödeme</strong></BaseRadio>
        </div>
      </div>

      <form v-if="method === 'kart'" class="step__card" novalidate autocomplete="off" @submit.prevent="placeOrder">
        <FormField label="Kart Üzerindeki İsim" for="card-holder" :error="cardForm.errors.holder" required>
          <BaseInput id="card-holder" v-model="holder" :invalid="!!cardForm.errors.holder" @blur="cardForm.onBlur('holder')" />
        </FormField>
        <FormField label="Kart Numarası" for="card-number" :error="cardForm.errors.number" required>
          <BaseInput id="card-number" v-model="number" inputmode="numeric" placeholder="0000 0000 0000 0000" :maxlength="19" :invalid="!!cardForm.errors.number" @blur="cardForm.onBlur('number')" />
        </FormField>
        <div class="step__row">
          <FormField label="Son Kullanma (AA/YY)" for="card-expiry" :error="cardForm.errors.expiry" required>
            <BaseInput id="card-expiry" v-model="expiry" inputmode="numeric" placeholder="AA/YY" :maxlength="5" :invalid="!!cardForm.errors.expiry" @blur="cardForm.onBlur('expiry')" />
          </FormField>
          <FormField label="CVC" for="card-cvc" :error="cardForm.errors.cvc" required>
            <BaseInput id="card-cvc" v-model="cvcValue" type="password" inputmode="numeric" placeholder="000" :maxlength="3" :invalid="!!cardForm.errors.cvc" @blur="cardForm.onBlur('cvc')" />
          </FormField>
        </div>
      </form>
      <p v-else class="step__cod">Siparişinizi teslim alırken nakit veya kartla ödeyebilirsiniz.</p>

      <FormField label="" :error="termsForm.errors.terms">
        <BaseCheckbox v-model="terms" :invalid="!!termsForm.errors.terms">
          <NuxtLink to="/kullanim-kosullari" target="_blank">Mesafeli satış sözleşmesini</NuxtLink> ve <NuxtLink to="/iade-ve-degisim" target="_blank">iade koşullarını</NuxtLink> okudum, onaylıyorum.
        </BaseCheckbox>
      </FormField>
    </section>
    <CheckoutSummary show-items :shipping-fee="checkout.shippingFee" button-text="Siparişi Tamamla" :loading="placing" @action="placeOrder" />
  </div>
</template>

<style scoped>
.step { display: grid; grid-template-columns: 1fr 360px; gap: 32px; align-items: start; }
.step__main { display: flex; flex-direction: column; gap: 20px; padding: 28px; border-radius: var(--radius-lg); background: var(--white); }
.step__note { display: flex; gap: 8px; padding: 12px 16px; border-radius: var(--radius-md); background: var(--tertiary-100); font-size: 13px; line-height: 19px; }
.step__methods { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
.step__option { padding: 18px 20px; border: 1px solid var(--neutral-100); border-radius: var(--radius-md); font-size: 14px; }
.step__option.is-selected { border-color: var(--primary-700); background: var(--primary-100); }
.step__card { display: flex; flex-direction: column; gap: 16px; }
.step__row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
.step__cod { font-size: 14px; color: var(--neutral-600); }
.step__main :deep(.checkbox a) { color: var(--primary-700); text-decoration: underline; }
@media (max-width: 1023px) {
  .step { grid-template-columns: 1fr; }
}
@media (max-width: 600px) {
  .step__main { padding: 20px; }
  .step__methods { grid-template-columns: 1fr; }
}
</style>
