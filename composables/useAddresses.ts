/*
 * Kullanıcının adresleri (Firestore: addresses koleksiyonu, her belge uid alanı taşır).
 * Durum useState ile paylaşılır; böylece adres penceresi ve sayfalar aynı listeyi görür.
 */
import type { Address } from '~/types'

type StoredAddress = Address & { uid: string }

export function useAddresses() {
  const auth = useAuthStore()
  const addresses = useState<Address[]>('addresses', () => [])
  const loading = useState('addresses-loading', () => false)

  async function load() {
    if (!auth.user) return
    loading.value = true
    try {
      const list = await useRepository().listByUid<StoredAddress>('addresses', auth.user.uid)
      addresses.value = list.map(({ uid: _uid, ...a }) => a).sort((a, b) => Number(b.isDefault) - Number(a.isDefault))
    } finally {
      loading.value = false
    }
  }

  async function save(address: Address) {
    if (!auth.user) throw new Error('Giriş yapmalısınız')
    const repo = useRepository()
    // Yeni varsayılan adres seçildiyse diğerlerinin varsayılan işaretini kaldır
    if (address.isDefault) {
      for (const other of addresses.value.filter((a) => a.id !== address.id && a.isDefault)) {
        await repo.set<StoredAddress>('addresses', other.id, { ...other, isDefault: false, uid: auth.user.uid })
      }
    }
    const first = addresses.value.length === 0
    await repo.set<StoredAddress>('addresses', address.id, { ...address, isDefault: address.isDefault || first, uid: auth.user.uid })
    await load()
  }

  async function remove(id: string) {
    await useRepository().remove('addresses', id)
    await load()
  }

  const defaultAddress = computed(() => addresses.value.find((a) => a.isDefault) ?? addresses.value[0] ?? null)

  return { addresses, loading, defaultAddress, load, save, remove }
}
