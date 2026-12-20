<script setup lang="ts">
// PAGE: İletişim (SSG) — iletişim bilgileri ve doğrulamalı iletişim formu (gönderim simülasyonu)
usePageSeo({ title: 'İletişim', description: 'Bize ulaşın: müşteri hizmetleri ve iletişim formu.' })
const toast = useToast()
const sending = ref(false)
const topics = ['Sipariş', 'İade', 'Ürün', 'Öneri', 'Diğer'].map((t) => ({ value: t, label: t }))
const { values, errors, validate, onBlur, reset } = useFormValidation(
  { name: '', email: '', topic: '', message: '' },
  {
    name: [required('Adınızı girin')],
    email: [required('E-posta adresinizi girin'), email()],
    topic: [required('Konu seçin')],
    message: [required('Mesajınızı yazın'), minLength(20, 'Mesaj en az 20 karakter olmalıdır')]
  }
)
type Key = 'name' | 'email' | 'topic' | 'message'
const text = (k: Key) => computed({ get: () => String(values[k]), set: (v: string) => (values[k] = v) })
const f = { name: text('name'), email: text('email'), topic: text('topic'), message: text('message') }
async function submit() {
  if (!validate()) return
  sending.value = true
  await new Promise((r) => setTimeout(r, 600))
  sending.value = false
  reset()
  toast.success('Mesajınız alındı. En kısa sürede dönüş yapacağız.')
}
</script>

<template>
  <StaticPage title="İletişim">
    <div class="contact">
      <div class="contact__info">
        <div><BaseIcon name="headset" :size="28" /><p><strong>Müşteri Hizmetleri</strong><br>0 (850) 000 00 00<br>Hafta içi 09:00 - 18:00</p></div>
        <div><BaseIcon name="mail" :size="28" /><p><strong>E-posta</strong><br>destek@ornek-kahve.test</p></div>
        <div><BaseIcon name="map-pin" :size="28" /><p><strong>Adres</strong><br>Örnek Mah. Kahve Sok. No:1, Yalova</p></div>
      </div>
      <form class="contact__form" novalidate @submit.prevent="submit">
        <h2>Bize Yazın</h2>
        <div class="contact__row">
          <FormField label="Ad Soyad" for="c-name" :error="errors.name" required>
            <BaseInput id="c-name" v-model="f.name.value" :invalid="!!errors.name" @blur="onBlur('name')" />
          </FormField>
          <FormField label="E-posta" for="c-email" :error="errors.email" required>
            <BaseInput id="c-email" v-model="f.email.value" type="email" :invalid="!!errors.email" @blur="onBlur('email')" />
          </FormField>
        </div>
        <FormField label="Konu" for="c-topic" :error="errors.topic" required>
          <BaseSelect id="c-topic" v-model="f.topic.value" :options="topics" :invalid="!!errors.topic" @blur="onBlur('topic')" />
        </FormField>
        <FormField label="Mesajınız" for="c-msg" :error="errors.message" required>
          <BaseTextarea id="c-msg" v-model="f.message.value" :rows="5" :invalid="!!errors.message" @blur="onBlur('message')" />
        </FormField>
        <BaseButton type="submit" :loading="sending">Gönder</BaseButton>
      </form>
    </div>
  </StaticPage>
</template>

<style scoped>
.contact { display: grid; grid-template-columns: 1fr 1.4fr; gap: 32px; }
.contact__info { display: flex; flex-direction: column; gap: 16px; }
.contact__info > div { display: flex; gap: 16px; padding: 20px; border-radius: var(--radius-lg); background: var(--neutral-50); color: var(--primary-700); }
.contact__info p { font-size: 14px; line-height: 22px; color: var(--black); }
.contact__form { display: flex; flex-direction: column; gap: 16px; }
.contact__form h2 { font-size: 20px; }
.contact__row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
.contact__form .btn { align-self: flex-start; }
@media (max-width: 1023px) {
  .contact { grid-template-columns: 1fr; }
}
@media (max-width: 600px) {
  .contact__row { grid-template-columns: 1fr; }
}
</style>
