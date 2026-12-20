<script setup lang="ts">
// PAGE: Profilim — kişisel bilgileri görüntüleme ve güncelleme
const auth = useAuthStore()
const toast = useToast()
const saving = ref(false)
const { values, errors, validate, onBlur } = useFormValidation(
  {
    firstName: auth.user?.firstName ?? '',
    lastName: auth.user?.lastName ?? '',
    phone: auth.user?.phone ?? '',
    birthDate: auth.user?.birthDate ?? ''
  },
  {
    firstName: [required('Adınızı girin'), minLength(2)],
    lastName: [required('Soyadınızı girin'), minLength(2)],
    phone: [required('Telefon numaranızı girin'), phone()]
  }
)
type Key = 'firstName' | 'lastName' | 'phone' | 'birthDate'
const text = (k: Key) => computed({ get: () => String(values[k] ?? ''), set: (v: string) => (values[k] = v) })
const f = { firstName: text('firstName'), lastName: text('lastName'), phone: text('phone'), birthDate: text('birthDate') }

async function save() {
  if (!validate()) return
  saving.value = true
  try {
    await auth.updateProfile({
      firstName: f.firstName.value.trim(), lastName: f.lastName.value.trim(),
      phone: f.phone.value.replace(/\D/g, ''), birthDate: f.birthDate.value || null
    })
    toast.success('Bilgileriniz güncellendi.')
  } catch {
    toast.error('Bilgiler kaydedilemedi.')
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <div class="account-page">
    <BaseHeading :level="1" size="lg">Profilim</BaseHeading>
    <form class="account-page__form" novalidate @submit.prevent="save">
      <div class="account-page__row">
        <FormField label="Ad" for="p-first" :error="errors.firstName" required>
          <BaseInput id="p-first" v-model="f.firstName.value" :invalid="!!errors.firstName" @blur="onBlur('firstName')" />
        </FormField>
        <FormField label="Soyad" for="p-last" :error="errors.lastName" required>
          <BaseInput id="p-last" v-model="f.lastName.value" :invalid="!!errors.lastName" @blur="onBlur('lastName')" />
        </FormField>
      </div>
      <FormField label="E-posta" for="p-email" hint="E-posta adresi değiştirilemez.">
        <BaseInput id="p-email" :model-value="auth.user?.email ?? ''" disabled />
      </FormField>
      <div class="account-page__row">
        <FormField label="Cep Telefonu" for="p-phone" :error="errors.phone" required>
          <BaseInput id="p-phone" v-model="f.phone.value" type="tel" inputmode="tel" :maxlength="14" :invalid="!!errors.phone" @blur="onBlur('phone')" />
        </FormField>
        <FormField label="Doğum Tarihi" for="p-birth">
          <input id="p-birth" v-model="f.birthDate.value" type="date" class="account-page__date">
        </FormField>
      </div>
      <BaseButton type="submit" :loading="saving" class="account-page__save">Bilgilerimi Güncelle</BaseButton>
    </form>
  </div>
</template>

<style scoped>
.account-page { display: flex; flex-direction: column; gap: 24px; }
.account-page__form { display: flex; flex-direction: column; gap: 16px; max-width: 640px; }
.account-page__row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
.account-page__date { height: 48px; padding: 0 16px; border: 1px solid var(--neutral-200); border-radius: var(--radius-md); font-size: 14px; }
.account-page__save { align-self: flex-start; }
@media (max-width: 600px) {
  .account-page__row { grid-template-columns: 1fr; }
}
</style>
