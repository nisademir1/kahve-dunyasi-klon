/** Ürün yorumları (Firestore: reviews koleksiyonu). */
import type { Review } from '~/types'

export function useReviews() {
  const auth = useAuthStore()
  const repo = () => useRepository()

  async function forProduct(productId: number): Promise<Review[]> {
    const list = await repo().listByField<Review>('reviews', 'productId', productId)
    return list.sort((a, b) => b.createdAt.localeCompare(a.createdAt))
  }

  async function mine(): Promise<Review[]> {
    if (!auth.user) return []
    const list = await repo().listByUid<Review>('reviews', auth.user.uid)
    return list.sort((a, b) => b.createdAt.localeCompare(a.createdAt))
  }

  async function add(input: { productId: number; productName: string; rating: number; comment: string }): Promise<Review> {
    if (!auth.user) throw new Error('Yorum yapmak için giriş yapmalısınız')
    const review: Review = {
      id: `${auth.user.uid}-${input.productId}`,
      uid: auth.user.uid,
      userName: `${auth.user.firstName} ${auth.user.lastName.charAt(0)}.`.trim(),
      ...input,
      createdAt: new Date().toISOString()
    }
    await repo().set('reviews', review.id, review)
    return review
  }

  async function remove(id: string) {
    await repo().remove('reviews', id)
  }

  return { forProduct, mine, add, remove }
}
