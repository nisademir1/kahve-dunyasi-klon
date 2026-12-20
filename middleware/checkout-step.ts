// Ödeme adımları sırayla ilerler: adres seçilmeden kargoya, kargo seçilmeden ödemeye geçilemez.
export default defineNuxtRouteMiddleware((to) => {
  if (import.meta.server) return
  const checkout = useCheckoutStore()
  const step = to.meta.checkoutStep
  if (step === 'kargo' && !checkout.canEnter('kargo')) return navigateTo('/odeme/adres')
  if (step === 'odeme' && !checkout.canEnter('odeme')) return navigateTo(checkout.canEnter('kargo') ? '/odeme/kargo' : '/odeme/adres')
})
