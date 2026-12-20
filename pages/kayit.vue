<script setup lang="ts">
// PAGE: Kayıt (CSR) — doğrulamalı üyelik formu (Firebase Auth + Firestore users)
definePageMeta({ layout: 'auth', middleware: 'guest' })
useSeoMeta({ title: 'Üye Ol', robots: 'noindex' })
const auth = useAuthStore()
const toast = useToast()
const route = useRoute()
const router = useRouter()
const loading = ref(false)
const serverError = ref('')

const { values, errors, validate, onBlur } = useFormValidation(
  { firstName: '', lastName: '', email: '', phone: '', password: '', passwordAgain: '', terms: false as boolean },
  {
    firstName: [required('Adınızı girin'), minLength(2)],
    lastName: [required('Soyadınızı girin'), minLength(2)],
    email: [required('E-posta adresinizi girin'), email()],
    phone: [required('Telefon numaranızı girin'), phone()],
    password: [required('Şifre belirleyin'), minLength(6, 'Şifre en az 6 karakter olmalıdır'), (v) => /\d/.test(String(v)) || 'Şifre en az bir rakam içermelidir'],
    passwordAgain: [required('Şifrenizi tekrar girin'), sameAs('password', 'Şifreler eşleşmiyor')],
    terms: [mustBeTrue('Üyelik sözleşmesini onaylamalısınız')]
  }
)
type TextKey = 'firstName' | 'lastName' | 'email' | 'phone' | 'password' | 'passwordAgain'
const text = (k: TextKey) => computed({ get: () => String(values[k]), set: (v: string) => (values[k] = v) })
const f = { firstName: text('firstName'), lastName: text('lastName'), email: text('email'), phone: text('phone'), password: text('password'), passwordAgain: text('passwordAgain') }
const terms = computed({ get: () => values.terms === true, set: (v: boolean) => (values.terms = v) })

async function submit() {
  serverError.value = ''
  if (!validate()) return
  loading.value = true
  try {
    await auth.register({
      firstName: f.firstName.value, lastName: f.lastName.value, email: f.email.value,
      phone: f.phone.value.replace(/\D/g, ''), password: f.password.value
    })
    toast.success('Üyeliğiniz oluşturuldu. Hoş geldiniz!')
    const redirect = typeof route.query.redirect === 'string' && route.query.redirect.startsWith('/') ? route.query.redirect : '/hesabim'
    await router.replace(redirect)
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
    <h1 class="login__title">Üye Ol</h1>
    <form class="login__form" novalidate @submit.prevent="submit">
      <p v-if="serverError" class="login__error" role="alert">{{ serverError }}</p>
      <div class="login__row">
        <FormField label="Ad" for="reg-first" :error="errors.firstName" required>
          <BaseInput id="reg-first" v-model="f.firstName.value" autocomplete="given-name" :invalid="!!errors.firstName" @blur="onBlur('firstName')" />
        </FormField>
        <FormField label="Soyad" for="reg-last" :error="errors.lastName" required>
          <BaseInput id="reg-last" v-model="f.lastName.value" autocomplete="family-name" :invalid="!!errors.lastName" @blur="onBlur('lastName')" />
        </FormField>
      </div>
      <FormField label="E-posta" for="reg-email" :error="errors.email" required>
        <BaseInput id="reg-email" v-model="f.email.value" type="email" autocomplete="email" :invalid="!!errors.email" @blur="onBlur('email')" />
      </FormField>
      <FormField label="Cep Telefonu" for="reg-phone" :error="errors.phone" required>
        <BaseInput id="reg-phone" v-model="f.phone.value" type="tel" inputmode="tel" placeholder="5xx xxx xx xx" autocomplete="tel" :maxlength="14" :invalid="!!errors.phone" @blur="onBlur('phone')" />
      </FormField>
      <FormField label="Şifre" for="reg-pass" :error="errors.password" hint="En az 6 karakter ve bir rakam" required>
        <BaseInput id="reg-pass" v-model="f.password.value" type="password" autocomplete="new-password" :invalid="!!errors.password" @blur="onBlur('password')" />
      </FormField>
      <FormField label="Şifre Tekrar" for="reg-pass2" :error="errors.passwordAgain" required>
        <BaseInput id="reg-pass2" v-model="f.passwordAgain.value" type="password" autocomplete="new-password" :invalid="!!errors.passwordAgain" @blur="onBlur('passwordAgain')" />
      </FormField>
      <FormField label="" :error="errors.terms">
        <BaseCheckbox v-model="terms" :invalid="!!errors.terms"><NuxtLink to="/kullanim-kosullari" target="_blank">Üyelik sözleşmesini</NuxtLink> ve <NuxtLink to="/gizlilik-politikasi" target="_blank">gizlilik politikasını</NuxtLink> okudum, kabul ediyorum.</BaseCheckbox>
      </FormField>
      <BaseButton type="submit" block size="lg" :loading="loading">Üye Ol</BaseButton>
    </form>
    <p class="login__desc">Zaten üye misiniz? <NuxtLink :to="{ path: '/giris', query: route.query }">Giriş Yap</NuxtLink></p>
  </div>
</template>

<style scoped>
.auth-page { display: flex; flex-direction: column; gap: 20px; }
.auth-page__form { display: flex; flex-direction: column; gap: 16px; }
.auth-page__row { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
.auth-page__error { padding: 12px 16px; border-radius: var(--radius-md); background: var(--secondary-100); color: var(--secondary-700); font-size: 14px; }
.auth-page__form :deep(.checkbox a), .auth-page__switch a { color: var(--primary-700); font-weight: 700; }
.auth-page__switch { font-size: 14px; text-align: center; }
</style>
