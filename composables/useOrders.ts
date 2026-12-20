/** Kullanıcının siparişleri (Firestore: orders koleksiyonu). */
import type { Order } from '~/types'

export function useOrders() {
  const auth = useAuthStore()
  const orders = ref<Order[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)

  async function load() {
    if (!auth.user) return
    loading.value = true
    error.value = null
    try {
      const list = await useRepository().listByUid<Order>('orders', auth.user.uid)
      orders.value = list.sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    } catch {
      error.value = 'Siparişler yüklenemedi.'
    } finally {
      loading.value = false
    }
  }

  async function getById(id: string): Promise<Order | null> {
    const order = await useRepository().get<Order>('orders', id)
    // Başkasının siparişi gösterilmez (Firestore kuralları da bunu engeller)
    return order && order.uid === auth.user?.uid ? order : null
  }

  return { orders, loading, error, load, getById }
}
