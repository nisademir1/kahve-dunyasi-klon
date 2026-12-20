<script setup lang="ts">
// ORGANISM: AddressForm — adres ekleme / düzenleme formu (doğrulamalı). Kaydedilince `saved` olayı yayılır.
import type { Address } from '~/types'

const props = withDefaults(defineProps<{ address?: Address | null }>(), { address: null })
const emit = defineEmits<{ saved: [address: Address]; cancel: [] }>()
const { save } = useAddresses()
const auth = useAuthStore()
const toast = useToast()
const saving = ref(false)

const { values, errors, validate, onBlur } = useFormValidation(
  {
    title: props.address?.title ?? 'Ev',
    fullName: props.address?.fullName ?? auth.fullName,
    phone: props.address?.phone ?? auth.user?.phone ?? '',
    city: props.address?.city ?? '',
    district: props.address?.district ?? '',
    line: props.address?.line ?? '',
    postalCode: props.address?.postalCode ?? '',
    isDefault: props.address?.isDefault ?? false
  },
  {
    title: [required('Adres başlığı girin')],
    fullName: [required('Ad soyad girin'), minLength(3)],
    phone: [required('Telefon numarası girin'), phone()],
    city: [required('İl seçin')],
    district: [required('İlçe girin')],
    line: [required('Açık adres girin'), minLength(10, 'Açık adres en az 10 karakter olmalıdır')],
    postalCode: [postalCode()]
  }
)

// Şablondaki v-model'ler için tipli erişim
function field(key: 'title' | 'fullName' | 'phone' | 'city' | 'district' | 'line' | 'postalCode') {
  return computed({ get: () => String(values[key] ?? ''), set: (v: string) => (values[key] = v) })
}
const f = {
  title: field('title'), fullName: field('fullName'), phone: field('phone'), city: field('city'),
  district: field('district'), line: field('line'), postalCode: field('postalCode')
}
const isDefault = computed({ get: () => values.isDefault === true, set: (v: boolean) => (values.isDefault = v) })
const cityOptions = CITIES.map((c) => ({ value: c, label: c }))

async function submit() {
  if (!validate()) return
  saving.value = true
  try {
    const address: Address = {
      id: props.address?.id ?? randomId(),
      title: f.title.value.trim(), fullName: f.fullName.value.trim(), phone: f.phone.value.replace(/\D/g, ''),
      city: f.city.value, district: f.district.value.trim(), line: f.line.value.trim(),
      postalCode: f.postalCode.value.trim(), isDefault: isDefault.value
    }
    await save(address)
    toast.success('Adres kaydedildi.')
    emit('saved', address)
  } catch {
    toast.error('Adres kaydedilemedi.')
  } finally {
    saving.value = false
  }
}
const id = useId()
</script>

<template>
  <form class="address-form" novalidate @submit.prevent="submit">
    <FormField label="Adres Başlığı" :for="`${id}-title`" :error="errors.title" required>
      <BaseInput :id="`${id}-title`" v-model="f.title.value" placeholder="Ev, İş..." :invalid="!!errors.title" @blur="onBlur('title')" />
    </FormField>
    <div class="address-form__row">
      <FormField label="Ad Soyad" :for="`${id}-name`" :error="errors.fullName" required>
        <BaseInput :id="`${id}-name`" v-model="f.fullName.value" autocomplete="name" :invalid="!!errors.fullName" @blur="onBlur('fullName')" />
      </FormField>
      <FormField label="Telefon" :for="`${id}-phone`" :error="errors.phone" required>
        <BaseInput :id="`${id}-phone`" v-model="f.phone.value" type="tel" inputmode="tel" placeholder="5xx xxx xx xx" autocomplete="tel" :maxlength="14" :invalid="!!errors.phone" @blur="onBlur('phone')" />
      </FormField>
    </div>
    <div class="address-form__row">
      <FormField label="İl" :for="`${id}-city`" :error="errors.city" required>
        <BaseSelect :id="`${id}-city`" v-model="f.city.value" :options="cityOptions" placeholder="İl seçin" :invalid="!!errors.city" @blur="onBlur('city')" />
      </FormField>
      <FormField label="İlçe" :for="`${id}-district`" :error="errors.district" required>
        <BaseInput :id="`${id}-district`" v-model="f.district.value" :invalid="!!errors.district" @blur="onBlur('district')" />
      </FormField>
    </div>
    <FormField label="Açık Adres" :for="`${id}-line`" :error="errors.line" required>
      <BaseTextarea :id="`${id}-line`" v-model="f.line.value" :rows="3" :maxlength="250" placeholder="Mahalle, cadde, sokak, bina ve daire no" :invalid="!!errors.line" @blur="onBlur('line')" />
    </FormField>
    <FormField label="Posta Kodu" :for="`${id}-zip`" :error="errors.postalCode">
      <BaseInput :id="`${id}-zip`" v-model="f.postalCode.value" inputmode="numeric" :maxlength="5" :invalid="!!errors.postalCode" @blur="onBlur('postalCode')" />
    </FormField>
    <BaseCheckbox v-model="isDefault">Varsayılan adresim olarak kaydet</BaseCheckbox>
    <div class="address-form__buttons">
      <BaseButton variant="outline" @click="emit('cancel')">Vazgeç</BaseButton>
      <BaseButton type="submit" :loading="saving">Kaydet</BaseButton>
    </div>
  </form>
</template>

<style scoped>
.address-form { display: flex; flex-direction: column; gap: 16px; }
.address-form__row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
.address-form__buttons { display: flex; justify-content: flex-end; gap: 12px; }
@media (max-width: 600px) {
  .address-form__row { grid-template-columns: 1fr; }
}
</style>
