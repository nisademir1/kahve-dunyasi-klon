/*
 * Ödeme akışı durumu: seçilen adres, kargo yöntemi ve ödeme yöntemi.
 * Sipariş oluşturulunca Firestore orders koleksiyonuna yazılır ve sepet boşaltılır.
 * NOT: Gerçek ödeme yapılmaz; kart bilgisi saklanmaz, yalnızca son 4 hane siparişe yazılır.
 */
import { defineStore } from 'pinia'
import type { Address, Order, PaymentSummary, ShippingMethod } from '~/types'

export const useCheckoutStore = defineStore('checkout', () => {
  const address = ref<Address | null>(null)
  const shipping = ref<ShippingMethod | null>(null)
  const lastOrderId = ref<string | null>(null)

  const cart = useCartStore()

  const shippingFee = computed(() => {
    if (!shipping.value) return 0
    const { price, freeOver } = shipping.value
    return freeOver !== null && cart.subtotal >= freeOver ? 0 : price
  })
  const total = computed(() => cart.subtotal + shippingFee.value)

  /** Bir adıma geçmek için önceki adımların tamamlanmış olması gerekir */
  function canEnter(step: 'adres' | 'kargo' | 'odeme'): boolean {
    if (step === 'adres') return true
    if (step === 'kargo') return address.value !== null
    return address.value !== null && shipping.value !== null
  }

  async function placeOrder(payment: PaymentSummary): Promise<Order> {
    const auth = useAuthStore()
    if (!auth.user || !address.value || !shipping.value) throw new Error('Sipariş bilgileri eksik')
    // Ödeme sağlayıcısı simülasyonu
    await new Promise((r) => setTimeout(r, 900))
    const order: Order = {
      id: createOrderId(),
      uid: auth.user.uid,
      items: cart.items.map((i) => ({ ...i })),
      address: address.value,
      shipping: shipping.value,
      payment,
      subtotal: cart.subtotal,
      shippingFee: shippingFee.value,
      total: total.value,
      status: 'hazirlaniyor',
      createdAt: new Date().toISOString()
    }
    await useRepository().set('orders', order.id, order)
    lastOrderId.value = order.id
    cart.clear()
    reset()
    return order
  }

  function reset() {
    address.value = null
    shipping.value = null
  }

  return { address, shipping, lastOrderId, shippingFee, total, canEnter, placeOrder, reset }
})
