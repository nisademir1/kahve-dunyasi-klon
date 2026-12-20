<script setup lang="ts">
// ATOM: BaseTextarea — çok satırlı metin alanı
const model = defineModel<string>({ default: '' })
withDefaults(defineProps<{ id?: string; placeholder?: string; rows?: number; invalid?: boolean; maxlength?: number }>(), {
  id: undefined, placeholder: '', rows: 4, invalid: false, maxlength: 1000
})
defineEmits<{ blur: [] }>()
</script>

<template>
  <div class="textarea-wrap">
    <textarea :id="id" v-model="model" class="textarea" :class="{ 'is-invalid': invalid }" :rows="rows" :placeholder="placeholder" :maxlength="maxlength" @blur="$emit('blur')" />
    <span class="textarea__count">{{ model.length }}/{{ maxlength }}</span>
  </div>
</template>

<style scoped>
.textarea-wrap { position: relative; }
.textarea {
  width: 100%;
  padding: 14px 16px 26px;
  border: 1px solid var(--neutral-200);
  border-radius: var(--radius-md);
  font-size: 14px;
  resize: vertical;
  outline: none;
}
.textarea:focus { border-color: var(--primary-700); }
.textarea.is-invalid { border-color: var(--error-700); }
.textarea__count { position: absolute; right: 14px; bottom: 10px; font-size: 12px; color: var(--neutral-400); }
</style>
