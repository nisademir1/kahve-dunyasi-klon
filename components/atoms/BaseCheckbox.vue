<script setup lang="ts">
// ATOM: BaseCheckbox — onay kutusu (etiket içeriği slot ile verilir)
const model = defineModel<boolean>({ default: false })
withDefaults(defineProps<{ id?: string; invalid?: boolean }>(), { id: undefined, invalid: false })
</script>

<template>
  <label class="checkbox" :class="{ 'is-invalid': invalid }">
    <input :id="id" v-model="model" type="checkbox" class="checkbox__input">
    <span class="checkbox__box"><svg v-if="model" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" aria-hidden="true"><path d="m5 12 5 5 9-10" /></svg></span>
    <span class="checkbox__label"><slot /></span>
  </label>
</template>

<style scoped>
.checkbox { display: inline-flex; align-items: flex-start; gap: 10px; cursor: pointer; font-size: 14px; line-height: 20px; }
.checkbox__input { position: absolute; opacity: 0; width: 1px; height: 1px; }
.checkbox__box {
  flex: 0 0 20px;
  height: 20px;
  display: grid;
  place-items: center;
  border: 1px solid var(--neutral-300);
  border-radius: 5px;
  color: var(--white);
  background: var(--white);
}
.checkbox__input:checked + .checkbox__box { background: var(--primary-700); border-color: var(--primary-700); }
.checkbox__input:focus-visible + .checkbox__box { outline: 2px solid var(--primary-700); outline-offset: 2px; }
.is-invalid .checkbox__box { border-color: var(--error-700); }
</style>
