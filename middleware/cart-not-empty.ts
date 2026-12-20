// Ödeme adımları sepet boşken açılamaz.
export default defineNuxtRouteMiddleware(async () => {
  if (import.meta.server) return
  await useAuthStore().init()
  const cart = useCartStore()
  if (cart.isEmpty) {
    useToast().info('Ödeme adımına geçmek için sepetinize ürün ekleyin.')
    return navigateTo('/sepet')
  }
})
