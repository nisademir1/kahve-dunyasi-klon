<script setup lang="ts">
/*
 * ATOM: BaseInput — tek satırlık metin kutusu. v-model ile kullanılır.
 * Hata durumu `invalid` prop'u ile verilir; mesajı FormField molekülü gösterir.
 */
const model = defineModel<string>({ default: '' })
withDefaults(
  defineProps<{
    id?: string
    type?: 'text' | 'email' | 'password' | 'tel' | 'search' | 'number'
    placeholder?: string
    autocomplete?: string
    invalid?: boolean
    disabled?: boolean
    maxlength?: number
    inputmode?: 'text' | 'numeric' | 'tel' | 'email' | 'search'
  }>(),
  { id: undefined, type: 'text', placeholder: '', autocomplete: 'off', invalid: false, disabled: false, maxlength: undefined, inputmode: undefined }
)
defineEmits<{ blur: [] }>()
</script>

<template>
  <input
    :id="id"
    v-model="model"
    class="input"
    :class="{ 'is-invalid': invalid }"
    :type="type"
    :placeholder="placeholder"
    :autocomplete="autocomplete"
    :disabled="disabled"
    :maxlength="maxlength"
    :inputmode="inputmode"
    :aria-invalid="invalid"
    @blur="$emit('blur')"
  >
</template>

<style scoped>
.input {
  width: 100%;
  height: 48px;
  padding: 0 16px;
  border: 1px solid var(--neutral-200);
  border-radius: var(--radius-md);
  background: var(--white);
  font-size: 14px;
  font-weight: 500;
  outline: none;
  transition: border-color var(--transition);
}
.input::placeholder { color: var(--neutral-400); font-weight: 400; }
.input:focus { border-color: var(--primary-700); }
.input.is-invalid { border-color: var(--error-700); }
.input:disabled { background: var(--neutral-50); }
</style>
