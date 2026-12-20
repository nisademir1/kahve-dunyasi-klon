<script setup lang="ts">
// PAGE: Şifre sıfırlama (CSR) — Firebase sıfırlama e-postası gönderir
definePageMeta({ layout: 'auth', middleware: 'guest' })
useSeoMeta({ title: 'Şifremi Unuttum', robots: 'noindex' })
const auth = useAuthStore()
const sent = ref(false)
const loading = ref(false)
const serverError = ref('')
const { values, errors, validate, onBlur } = useFormValidation({ email: '' }, { email: [required('E-posta adresinizi girin'), email()] })
const emailValue = computed({ get: () => String(values.email), set: (v: string) => (values.email = v) })

async function submit() {
  serverError.value = ''
  if (!validate()) return
  loading.value = true
  try {
    await auth.resetPassword(emailValue.value)
    sent.value = true
  } catch (err) {
    serverError.value = authErrorMessage(err)
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="login">
    <NuxtLink to="/" class="login__close" aria-label="Kapat"><BaseIcon name="close" :size="24" /></NuxtLink>
    <h1 class="login__title">Şifremi Unuttum</h1>
    <template v-if="!sent">
      <p class="login__desc">Kayıtlı e-posta adresinizi girin, size şifre sıfırlama bağlantısı gönderelim.</p>
      <form class="login__form" novalidate @submit.prevent="submit">
        <p v-if="serverError" class="login__error" role="alert">{{ serverError }}</p>
        <FormField label="E-posta" for="reset-email" :error="errors.email" required>
          <BaseInput id="reset-email" v-model="emailValue" type="email" autocomplete="email" :invalid="!!errors.email" @blur="onBlur('email')" />
        </FormField>
        <BaseButton type="submit" block size="lg" :loading="loading">Sıfırlama Bağlantısı Gönder</BaseButton>
      </form>
    </template>
    <div v-else class="auth-page__sent" role="status">
      <BaseIcon name="mail" :size="40" />
      <p><strong>{{ emailValue }}</strong> adresi kayıtlıysa şifre sıfırlama bağlantısı gönderildi. Gelen kutunuzu (ve gereksiz klasörünü) kontrol edin.</p>
      <p v-if="isDemoMode()" class="login__desc">Demo modunda gerçek e-posta gönderilmez.</p>
    </div>
    <NuxtLink to="/giris" class="login__secondary">← Giriş sayfasına dön</NuxtLink>
  </div>
</template>

<style scoped>
.auth-page { display: flex; flex-direction: column; gap: 20px; }
.auth-page__sub { font-size: 14px; color: var(--neutral-600); }
.auth-page__form { display: flex; flex-direction: column; gap: 16px; }
.auth-page__error { padding: 12px 16px; border-radius: var(--radius-md); background: var(--secondary-100); color: var(--secondary-700); font-size: 14px; }
.auth-page__sent { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 24px; border-radius: var(--radius-md); background: var(--primary-100); color: var(--primary-700); text-align: center; font-size: 14px; }
.auth-page__sent p { color: var(--black); }
.auth-page__back { font-size: 14px; font-weight: 700; color: var(--primary-700); text-align: center; }
</style>
