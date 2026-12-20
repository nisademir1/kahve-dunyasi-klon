<script setup lang="ts">
/*
 * ORGANISM: CorporateGiftForm — kurumsal hediye teklif formu (hedef sitedeki form düzeni).
 * Doğrulama useFormValidation ile yapılır; form bir sunucuya gönderilmez (ders projesi).
 */
const toast = useToast()
const sent = ref(false)
const sending = ref(false)
const { values, errors, validate, onBlur, reset } = useFormValidation(
  { name: '', surname: '', phone: '', email: '', company: '', customBox: false as boolean, message: '', consent: false as boolean },
  {
    name: [required('İsim zorunludur')],
    surname: [required('Soyisim zorunludur')],
    phone: [required('Telefon numarası zorunludur'), phone()],
    email: [required('E-posta zorunludur'), email()],
    message: [required('Mesajınızı yazın'), minLength(10, 'Mesaj en az 10 karakter olmalıdır')],
    consent: [mustBeTrue('Devam etmek için onay vermelisiniz')]
  }
)
type TextKey = 'name' | 'surname' | 'phone' | 'email' | 'company' | 'message'
const text = (k: TextKey) => computed({ get: () => String(values[k]), set: (v: string) => (values[k] = v) })
const f = { name: text('name'), surname: text('surname'), phone: text('phone'), email: text('email'), company: text('company'), message: text('message') }
const customBox = computed({ get: () => values.customBox === true, set: (v: boolean) => (values.customBox = v) })
const consent = computed({ get: () => values.consent === true, set: (v: boolean) => (values.consent = v) })
const ready = computed(() => f.name.value && f.surname.value && f.phone.value && f.email.value && f.message.value && consent.value)

async function submit() {
  if (!validate()) return
  sending.value = true
  await new Promise((r) => setTimeout(r, 600))
  sending.value = false
  sent.value = true
  reset()
  toast.success('Talebiniz alındı.')
}
</script>

<template>
  <div v-if="sent" class="corp-form corp-form--sent" role="status">
    <BaseIcon name="check" :size="44" />
    <h3>Talebiniz alındı!</h3>
    <p>Kurumsal satış ekibimiz en kısa sürede sizinle iletişime geçecek. (Ders projesi — form bir sunucuya gönderilmez.)</p>
    <BaseButton variant="outline" @click="sent = false">Yeni Talep Oluştur</BaseButton>
  </div>
  <form v-else class="corp-form" novalidate @submit.prevent="submit">
    <div class="corp-form__username">
      <FormField label="İsim" for="cg-name" :error="errors.name" required class="corp-form__cell">
        <BaseInput id="cg-name" v-model="f.name.value" placeholder="İsim" :invalid="!!errors.name" @blur="onBlur('name')" />
      </FormField>
      <FormField label="Soyisim" for="cg-surname" :error="errors.surname" required class="corp-form__cell">
        <BaseInput id="cg-surname" v-model="f.surname.value" placeholder="Soyisim" :invalid="!!errors.surname" @blur="onBlur('surname')" />
      </FormField>
    </div>
    <FormField label="Telefon" for="cg-phone" :error="errors.phone" required>
      <div class="corp-form__phone">
        <span class="corp-form__country">
          <svg width="24" height="16" viewBox="0 0 24 16" aria-hidden="true"><rect width="24" height="16" rx="2" fill="#e30a17" /><circle cx="9.5" cy="8" r="4" fill="#fff" /><circle cx="10.6" cy="8" r="3.2" fill="#e30a17" /></svg>
          +90
        </span>
        <BaseInput id="cg-phone" v-model="f.phone.value" type="tel" inputmode="tel" placeholder="(5__) ___ __ __" :maxlength="14" :invalid="!!errors.phone" @blur="onBlur('phone')" />
      </div>
    </FormField>
    <FormField label="E-mail" for="cg-email" :error="errors.email" required>
      <BaseInput id="cg-email" v-model="f.email.value" type="email" placeholder="E-mail" :invalid="!!errors.email" @blur="onBlur('email')" />
    </FormField>
    <FormField label="Firma İsmi" for="cg-company">
      <BaseInput id="cg-company" v-model="f.company.value" placeholder="Firma İsmi" />
    </FormField>
    <BaseCheckbox v-model="customBox">Özel kutu tasarımı istiyorum</BaseCheckbox>
    <FormField label="Mesajınız" for="cg-message" :error="errors.message" required>
      <BaseTextarea id="cg-message" v-model="f.message.value" :invalid="!!errors.message" @blur="onBlur('message')" />
    </FormField>
    <FormField label="" :error="errors.consent">
      <BaseCheckbox v-model="consent" :invalid="!!errors.consent">Kişisel verilerimin talebime dönüş yapılması amacıyla işlenmesini kabul ediyorum.</BaseCheckbox>
    </FormField>
    <BaseButton type="submit" block :disabled="!ready" :loading="sending" class="corp-form__submit">Gönder</BaseButton>
  </form>
</template>

<style scoped>
.corp-form__submit:disabled {
  font-weight: 700;
}
.corp-form {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: 20px;
  width: 100%;
  height: max-content;
  padding: 30px 10px;
  border: 1px solid var(--neutral-100);
  border-radius: 15px;
  background-color: var(--white);
}
.corp-form__username {
  display: flex;
  gap: 20px;
}
.corp-form__cell {
  flex: 1;
  min-width: 0;
}
.corp-form__country {
  display: flex;
  align-items: center;
  gap: 10px;
  color: var(--black);
  font-size: 14px;
  font-weight: 500;
  white-space: nowrap;
}
.err {
  display: block;
  padding: 6px 0 0;
  color: var(--error-700);
  font-size: 12px;
}
.corp-form--sent {
  align-items: center;
  padding: 50px 40px;
  text-align: center;
  color: var(--primary-700);
}
.corp-form--sent p {
  color: var(--neutral-400);
}
@media screen and (min-width: 768px) {
  .corp-form__country {
    font-size: 18px;
  }
}
@media screen and (min-width: 1024px) {
  .corp-form {
    max-width: 500px;
    padding: 50px 40px;
  }
}
.corp-form__phone { display: flex; align-items: center; gap: 12px; }
</style>
