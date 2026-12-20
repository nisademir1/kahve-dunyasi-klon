/*
 * Favoriler: ürün id listesi. Misafirde localStorage, girişte Firestore favorites/{uid}.
 */
import { defineStore } from 'pinia'

const GUEST_KEY = 'kd:guest-favorites'

interface FavoritesDoc {
  uid: string
  productIds: number[]
}

export const useFavoritesStore = defineStore('favorites', () => {
  const productIds = ref<number[]>([])
  const uid = ref<string | null>(null)

  const count = computed(() => productIds.value.length)
  const isFavorite = (id: number) => productIds.value.includes(id)

  async function persist() {
    if (!import.meta.client) return
    if (uid.value) {
      const doc: FavoritesDoc = { uid: uid.value, productIds: productIds.value }
      await useRepository().set('favorites', uid.value, doc)
    } else {
      localStorage.setItem(GUEST_KEY, JSON.stringify(productIds.value))
    }
  }

  /** Eklendiyse true, çıkarıldıysa false döner */
  function toggle(id: number): boolean {
    const added = !isFavorite(id)
    productIds.value = added ? [...productIds.value, id] : productIds.value.filter((x) => x !== id)
    void persist()
    return added
  }

  function loadGuest() {
    try {
      productIds.value = JSON.parse(localStorage.getItem(GUEST_KEY) ?? '[]') as number[]
    } catch {
      productIds.value = []
    }
  }

  async function syncWithUser(nextUid: string | null) {
    if (nextUid === uid.value) return
    if (nextUid) {
      const guest = uid.value ? [] : [...productIds.value]
      const saved = await useRepository().get<FavoritesDoc>('favorites', nextUid)
      uid.value = nextUid
      productIds.value = [...new Set([...(saved?.productIds ?? []), ...guest])]
      localStorage.removeItem(GUEST_KEY)
      await persist()
    } else {
      uid.value = null
      productIds.value = []
      localStorage.removeItem(GUEST_KEY)
    }
  }

  return { productIds, count, isFavorite, toggle, loadGuest, syncWithUser }
})
