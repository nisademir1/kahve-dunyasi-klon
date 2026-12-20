<script setup lang="ts">
// MOLECULE: FormField — etiket + giriş alanı (slot) + hata mesajı
defineProps<{ label: string; for?: string; error?: string; required?: boolean; hint?: string }>()
</script>

<template>
  <div class="field" :class="{ 'has-error': !!error }">
    <label v-if="label" class="field__label" :for="$props.for">{{ label }}<span v-if="required" class="field__req" aria-hidden="true"> *</span></label>
    <slot />
    <p v-if="error" class="field__error" role="alert">{{ error }}</p>
    <p v-else-if="hint" class="field__hint">{{ hint }}</p>
  </div>
</template>

<style scoped>
.field { display: flex; flex-direction: column; gap: 6px; }
.field__label { font-size: 14px; font-weight: 700; }
.field__req { color: var(--error-700); }
.field__error { font-size: 12px; color: var(--error-700); }
.field__hint { font-size: 12px; color: var(--neutral-500); }
</style>
