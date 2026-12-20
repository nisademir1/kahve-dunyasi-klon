<script setup lang="ts">
/*
 * ORGANISM: LoginForm — e-posta/şifre ile giriş formu (doğrulama + Firebase Auth).
 * Giriş sayfası ve giriş modalı aynı formu kullanır.
 */
const emit = defineEmits<{ success: [] }>()
const auth = useAuthStore()
const toast = useToast()
const loading = ref(false)
const serverError = ref('')
const showPassword = ref(false)

const { values, errors, validate, onBlur } = useFormValidation(
  { email: '', password: '' },
  { email: [required('E-posta adresinizi girin'), email()], password: [required('Şifrenizi girin')] }
)
const emailValue = computed({ get: () => String(values.email), set: (v: string) => (values.email = v) })
const passwordValue = computed({ get: () => String(values.password), set: (v: string) => (values.password = v) })

async function submit() {
  serverError.value = ''
  if (!validate()) return
  loading.value = true
  try {
    await auth.login(emailValue.value, passwordValue.value)
    toast.success(`Hoş geldiniz${auth.user?.firstName ? `, ${auth.user.firstName}` : ''}!`)
    emit('success')
  } catch (err) {
    serverError.value = authErrorMessage(err)
  } finally {
    loading.value = false
  }
}
const id = useId()
</script>

<template>
  <form class="login-form" novalidate @submit.prevent="submit">
    <p v-if="serverError" class="login-form__error" role="alert">{{ serverError }}</p>
    <FormField label="E-posta" :for="`${id}-email`" :error="errors.email" required>
      <BaseInput :id="`${id}-email`" v-model="emailValue" type="email" autocomplete="email" placeholder="ornek@mail.com" :invalid="!!errors.email" @blur="onBlur('email')" />
    </FormField>
    <FormField label="Şifre" :for="`${id}-password`" :error="errors.password" required>
      <div class="login-form__password">
        <BaseInput :id="`${id}-password`" v-model="passwordValue" :type="showPassword ? 'text' : 'password'" autocomplete="current-password" placeholder="Şifreniz" :invalid="!!errors.password" @blur="onBlur('password')" />
        <button type="button" class="login-form__eye" :aria-label="showPassword ? 'Şifreyi gizle' : 'Şifreyi göster'" @click="showPassword = !showPassword"><BaseIcon name="eye" :size="20" /></button>
      </div>
    </FormField>
    <NuxtLink to="/sifremi-unuttum" class="login-form__forgot">Şifremi Unuttum</NuxtLink>
    <BaseButton type="submit" block size="lg" :loading="loading">Giriş Yap</BaseButton>
  </form>
</template>

<style scoped>
.login-form { display: flex; flex-direction: column; gap: 16px; }
.login-form__error { padding: 12px 16px; border-radius: var(--radius-md); background: var(--secondary-100); color: var(--secondary-700); font-size: 14px; }
.login-form__password { position: relative; }
.login-form__eye { position: absolute; right: 14px; top: 50%; transform: translateY(-50%); display: inline-flex; color: var(--neutral-500); }
.login-form__forgot { align-self: flex-end; font-size: 13px; font-weight: 500; color: var(--primary-700); }
</style>
