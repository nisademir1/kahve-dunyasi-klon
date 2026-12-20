/*
 * Sepet durumu.
 * Misafir kullanıcıda sepet localStorage'da, giriş yapılmışsa Firestore'daki carts/{uid} belgesinde tutulur.
 * Giriş yapıldığında misafir sepeti kullanıcının sepetiyle birleştirilir.
 */
import { defineStore } from 'pinia'
import type { CartItem, Product, ProductVariant } from '~/types'

const GUEST_KEY = 'kd:guest-cart'

interface CartDoc {
  uid: string
  items: CartItem[]
  updatedAt: string
}

export const useCartStore = defineStore('cart', () => {
  const items = ref<CartItem[]>([])
  const uid = ref<string | null>(null)
  const ready = ref(false)

  const count = computed(() => items.value.reduce((sum, i) => sum + i.quantity, 0))
  const subtotal = computed(() => items.value.reduce((sum, i) => sum + i.unitPrice * i.quantity, 0))
  const isEmpty = computed(() => items.value.length === 0)
  const remainingForFreeShipping = computed(() => Math.max(0, FREE_SHIPPING_LIMIT - subtotal.value))

  const key = (productId: number, variantId: string | null) => `${productId}:${variantId ?? '-'}`

  function find(productId: number, variantId: string | null = null): CartItem | undefined {
    return items.value.find((i) => key(i.productId, i.variantId) === key(productId, variantId))
  }

  function quantityOf(productId: number): number {
    return items.value.filter((i) => i.productId === productId).reduce((s, i) => s + i.quantity, 0)
  }

  async function persist() {
    if (!import.meta.client) return
    if (uid.value) {
      const doc: CartDoc = { uid: uid.value, items: items.value, updatedAt: new Date().toISOString() }
      await useRepository().set('carts', uid.value, doc)
    } else {
      localStorage.setItem(GUEST_KEY, JSON.stringify(items.value))
    }
  }

  function add(product: Product, quantity = 1, variant: ProductVariant | null = null) {
    const existing = find(product.id, variant?.id ?? null)
    if (existing) {
      existing.quantity += quantity
    } else {
      items.value.push({
        productId: product.id,
        variantId: variant?.id ?? null,
        slug: product.slug,
        name: variant ? `${product.name} - ${variant.label}` : product.name,
        image: product.images[0] ?? '',
        unitPrice: product.price + (variant?.priceDiff ?? 0),
        quantity
      })
    }
    void persist()
  }

  function setQuantity(productId: number, variantId: string | null, quantity: number) {
    const item = find(productId, variantId)
    if (!item) return
    if (quantity <= 0) remove(productId, variantId)
    else {
      item.quantity = quantity
      void persist()
    }
  }

  function remove(productId: number, variantId: string | null) {
    items.value = items.value.filter((i) => key(i.productId, i.variantId) !== key(productId, variantId))
    void persist()
  }

  function clear() {
    items.value = []
    void persist()
  }

  function loadGuest() {
    try {
      items.value = JSON.parse(localStorage.getItem(GUEST_KEY) ?? '[]') as CartItem[]
    } catch {
      items.value = []
    }
    ready.value = true
  }

  /** Oturum değiştiğinde çağrılır (plugins/session.client.ts) */
  async function syncWithUser(nextUid: string | null) {
    if (nextUid === uid.value) return
    if (nextUid) {
      const guestItems = uid.value ? [] : [...items.value]
      const saved = await useRepository().get<CartDoc>('carts', nextUid)
      uid.value = nextUid
      items.value = saved?.items ?? []
      for (const g of guestItems) {
        const existing = find(g.productId, g.variantId)
        if (existing) existing.quantity += g.quantity
        else items.value.push(g)
      }
      localStorage.removeItem(GUEST_KEY)
      await persist()
    } else {
      uid.value = null
      items.value = []
      localStorage.removeItem(GUEST_KEY)
    }
    ready.value = true
  }

  return {
    items, ready, count, subtotal, isEmpty, remainingForFreeShipping,
    find, quantityOf, add, setQuantity, remove, clear, loadGuest, syncWithUser
  }
})
