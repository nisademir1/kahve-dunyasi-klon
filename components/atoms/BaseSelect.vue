<script setup lang="ts">
// ATOM: BaseSelect — açılır seçim kutusu
const model = defineModel<string>({ default: '' })
withDefaults(
  defineProps<{ id?: string; options: Array<{ value: string; label: string }>; placeholder?: string; invalid?: boolean }>(),
  { id: undefined, placeholder: 'Seçiniz', invalid: false }
)
defineEmits<{ blur: [] }>()
</script>

<template>
  <div class="select">
    <select :id="id" v-model="model" class="select__field" :class="{ 'is-invalid': invalid }" @blur="$emit('blur')">
      <option value="" disabled>{{ placeholder }}</option>
      <option v-for="o in options" :key="o.value" :value="o.value">{{ o.label }}</option>
    </select>
    <svg class="select__caret" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
  </div>
</template>

<style scoped>
.select { position: relative; }
.select__field {
  width: 100%;
  height: 48px;
  padding: 0 40px 0 16px;
  border: 1px solid var(--neutral-200);
  border-radius: var(--radius-md);
  background: var(--white);
  font-size: 14px;
  font-weight: 500;
  appearance: none;
  outline: none;
}
.select__field:focus { border-color: var(--primary-700); }
.select__field.is-invalid { border-color: var(--error-700); }
.select__caret { position: absolute; right: 14px; top: 50%; transform: translateY(-50%); pointer-events: none; }
</style>
