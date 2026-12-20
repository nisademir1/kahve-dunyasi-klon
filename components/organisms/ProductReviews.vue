<script setup lang="ts">
/*
 * ORGANISM: ProductReviews — ürün yorumları (Firestore reviews koleksiyonu) ve yorum formu.
 * Yorumlar kullanıcıya özel veri kaynağından geldiği için yalnızca istemcide yüklenir.
 */
import type { Product, Review } from '~/types'

const props = defineProps<{ product: Product }>()
const auth = useAuthStore()
const ui = useUiStore()
const toast = useToast()
const reviewsApi = useReviews()
const reviews = ref<Review[]>([])
// Sekme başlığındaki sayı için paylaşılan yorum adedi
const reviewCount = useState(`reviews-${props.product.id}`, () => 0)
watch(reviews, (list) => (reviewCount.value = list.length))
const loading = ref(true)
const saving = ref(false)

const { values, errors, validate, reset } = useFormValidation(
  { rating: 0, comment: '' },
  {
    rating: [(v) => Number(v) > 0 || 'Lütfen puan verin'],
    comment: [required('Yorumunuzu yazın'), minLength(10, 'Yorum en az 10 karakter olmalıdır')]
  }
)
const rating = computed({ get: () => Number(values.rating), set: (v: number) => (values.rating = v) })
const comment = computed({ get: () => String(values.comment), set: (v: string) => (values.comment = v) })

async function load() {
  loading.value = true
  try {
    reviews.value = await reviewsApi.forProduct(props.product.id)
  } catch {
    reviews.value = []
  } finally {
    loading.value = false
  }
}
onMounted(load)

async function submit() {
  if (!validate()) return
  saving.value = true
  try {
    await reviewsApi.add({ productId: props.product.id, productName: props.product.name, rating: rating.value, comment: comment.value.trim() })
    toast.success('Yorumunuz için teşekkürler!')
    reset()
    await load()
  } catch {
    toast.error('Yorum kaydedilemedi.')
  } finally {
    saving.value = false
  }
}
const mineExists = computed(() => reviews.value.some((r) => r.uid === auth.user?.uid))
</script>

<template>
  <section id="yorumlar" class="reviews">
    <h2 class="visually-hidden">Değerlendirmeler</h2>

    <div class="reviews__layout">
      <div class="reviews__list">
        <template v-if="loading"><BaseSkeleton v-for="n in 2" :key="n" height="72px" /></template>
        <p v-else-if="!reviews.length" class="reviews__none">Bu ürün için henüz değerlendirme yapılmamış. İlk yorumu siz yazın!</p>
        <ReviewItem v-for="r in reviews" v-else :key="r.id" :review="r" />
      </div>

      <div class="reviews__form-wrap">
        <ClientOnly>
          <form v-if="auth.isLoggedIn && !mineExists" class="reviews__form" novalidate @submit.prevent="submit">
            <h3>Ürünü Değerlendirin</h3>
            <FormField label="Puanınız" :error="errors.rating" required>
              <BaseRating v-model="rating" interactive :size="28" />
            </FormField>
            <FormField label="Yorumunuz" for="review-comment" :error="errors.comment" required>
              <BaseTextarea id="review-comment" v-model="comment" :invalid="!!errors.comment" placeholder="Ürün hakkındaki düşüncelerinizi yazın" :maxlength="500" />
            </FormField>
            <BaseButton type="submit" :loading="saving">Gönder</BaseButton>
          </form>
          <p v-else-if="mineExists" class="reviews__none">Bu ürünü değerlendirdiniz. Yorumlarınızı Hesabım > Yorumlarım sayfasından yönetebilirsiniz.</p>
          <div v-else class="reviews__login">
            <p>Yorum yapmak için giriş yapmalısınız.</p>
            <BaseButton variant="outline" @click="ui.openModal('login')">Giriş Yap</BaseButton>
          </div>
        </ClientOnly>
      </div>
    </div>
  </section>
</template>

<style scoped>
.reviews { padding-top: 32px; }
.reviews__layout { display: grid; grid-template-columns: 1.4fr 1fr; gap: 40px; margin-top: 16px; }
.reviews__list { display: flex; flex-direction: column; gap: 8px; }
.reviews__none { font-size: 14px; color: var(--neutral-600); padding: 16px 0; }
.reviews__form { display: flex; flex-direction: column; gap: 16px; padding: 24px; border-radius: var(--radius-lg); background: var(--neutral-50); }
.reviews__form h3 { font-size: 16px; }
.reviews__login { display: flex; flex-direction: column; align-items: flex-start; gap: 12px; padding: 24px; border-radius: var(--radius-lg); background: var(--neutral-50); font-size: 14px; }
@media (max-width: 767px) {
  .reviews__layout { grid-template-columns: 1fr; }
}
</style>
