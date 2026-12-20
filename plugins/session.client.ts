/*
 * Oturum ve kalıcı durum eklentisi: kullanıcı oturumunu dinler, sepeti ve favorileri yükler.
 * Eklentiler dosya adına göre sırayla çalışır; firebase.client.ts bundan önce yüklenir.
 */
export default defineNuxtPlugin({
  name: 'session',
  async setup() {
    const auth = useAuthStore()
    const cart = useCartStore()
    const favorites = useFavoritesStore()

    cart.loadGuest()
    favorites.loadGuest()
    await auth.init()

    // Oturum açıldığında/kapandığında kullanıcıya özel veriyi yeniden yükle
    watch(
      () => auth.user?.uid ?? null,
      async (uid) => {
        await Promise.all([cart.syncWithUser(uid), favorites.syncWithUser(uid)])
      },
      { immediate: true }
    )
  }
})
