/*
 * Sepete ekleme işlemini arayüz geri bildirimiyle birlikte yapar:
 * stok kontrolü + toast + mini sepeti açma. Bileşenler doğrudan bunu kullanır.
 */
import type { Product, ProductVariant } from '~/types'

export function useCart() {
  const cart = useCartStore()
  const ui = useUiStore()
  const toast = useToast()

  function addToCart(product: Product, quantity = 1, variant: ProductVariant | null = null, openDrawer = true) {
    const stock = variant ? variant.stock : product.stock
    const inCart = cart.find(product.id, variant?.id ?? null)?.quantity ?? 0
    if (stock <= 0) {
      toast.error('Bu ürün şu an stokta yok.')
      return false
    }
    if (inCart + quantity > stock) {
      toast.error(`Bu üründen en fazla ${stock} adet ekleyebilirsiniz.`)
      return false
    }
    cart.add(product, quantity, variant)
    toast.success(`${product.name} sepete eklendi.`)
    if (openDrawer) ui.openDrawer('cart')
    return true
  }

  return { cart, addToCart }
}
