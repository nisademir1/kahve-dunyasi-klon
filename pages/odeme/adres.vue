<script setup lang="ts">
// PAGE: Ödeme 1. adım — teslimat adresi seçimi / ekleme
definePageMeta({ checkoutStep: 'adres', middleware: 'checkout-step' })
const checkout = useCheckoutStore()
const ui = useUiStore()
const { addresses, loading, load, defaultAddress } = useAddresses()
const router = useRouter()

onMounted(async () => {
  await load()
  if (!checkout.address && defaultAddress.value) checkout.address = defaultAddress.value
})
// Yeni adres eklendiğinde veya seçili adres düzenlendiğinde seçimi güncelle
watch(addresses, (list, old) => {
  const added = list.find((a) => !old.some((o) => o.id === a.id))
  if (added && old.length) checkout.address = added
  else if (checkout.address) checkout.address = list.find((a) => a.id === checkout.address?.id) ?? defaultAddress.value
  else checkout.address = defaultAddress.value
})
function next() {
  if (checkout.address) void router.push('/odeme/kargo')
}
</script>

<template>
  <div class="step">
    <section class="step__main">
      <div class="step__head">
        <BaseHeading :level="1" size="md">Teslimat Adresi</BaseHeading>
        <BaseButton variant="outline" size="sm" @click="ui.openAddressModal()"><BaseIcon name="plus" :size="16" /> Yeni Adres</BaseButton>
      </div>
      <div v-if="loading" class="step__grid"><BaseSkeleton v-for="n in 2" :key="n" height="140px" radius="16px" /></div>
      <EmptyState v-else-if="!addresses.length" title="Kayıtlı adresiniz yok" description="Devam etmek için bir teslimat adresi ekleyin." icon="map-pin">
        <BaseButton @click="ui.openAddressModal()">Adres Ekle</BaseButton>
      </EmptyState>
      <div v-else class="step__grid" role="radiogroup" aria-label="Teslimat adresi">
        <AddressCard v-for="a in addresses" :key="a.id" :address="a" selectable :selected="checkout.address?.id === a.id" @select="checkout.address = a" />
      </div>
    </section>
    <CheckoutSummary show-items button-text="Kargo Seçimine Geç" :disabled="!checkout.address" @action="next" />
  </div>
</template>

<style scoped>
.step { display: grid; grid-template-columns: 1fr 360px; gap: 32px; align-items: start; }
.step__main { padding: 28px; border-radius: var(--radius-lg); background: var(--white); }
.step__head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; }
.step__grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
@media (max-width: 1023px) {
  .step { grid-template-columns: 1fr; }
}
@media (max-width: 600px) {
  .step__main { padding: 20px; }
  .step__grid { grid-template-columns: 1fr; }
}
</style>
