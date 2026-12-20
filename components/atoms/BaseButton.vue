<script setup lang="ts">
/*
 * ATOM: BaseButton — tüm butonlar ve buton görünümlü bağlantılar.
 * `to` verilirse NuxtLink, verilmezse <button> olarak çizilir.
 */
import type { RouteLocationRaw } from 'vue-router'

const props = withDefaults(
  defineProps<{
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger'
    size?: 'sm' | 'md' | 'lg'
    to?: RouteLocationRaw
    type?: 'button' | 'submit' | 'reset'
    block?: boolean
    loading?: boolean
    disabled?: boolean
  }>(),
  { variant: 'primary', size: 'md', to: undefined, type: 'button', block: false, loading: false, disabled: false }
)

const classes = computed(() => ['btn', `btn--${props.variant}`, `btn--${props.size}`, { 'btn--block': props.block, 'is-loading': props.loading }])
</script>

<template>
  <NuxtLink v-if="props.to" :to="props.to" :class="classes"><slot /></NuxtLink>
  <button v-else :type="props.type" :class="classes" :disabled="props.disabled || props.loading" :aria-busy="props.loading">
    <span v-if="props.loading" class="btn__spinner" aria-hidden="true" />
    <span class="btn__label"><slot /></span>
  </button>
</template>

<style scoped>
/* Hedef sitedeki buton ölçüleri: 12px köşe, 52px yükseklik, 13px 28px iç boşluk, 16px/700 */
.btn {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  height: 52px;
  padding: 13px 28px;
  border: 2px solid transparent;
  border-radius: 12px;
  font-size: 16px;
  font-weight: 700;
  line-height: normal;
  text-align: center;
  white-space: nowrap;
  transition: background-color var(--transition), color var(--transition), border-color var(--transition), transform var(--transition);
}
.btn:active:not(:disabled) { transform: scale(0.98); }
.btn--sm { height: auto; padding: 9px 18px; font-size: 14px; font-weight: 500; }
.btn--lg { height: 58px; padding: 14px 32px; font-size: 16px; }
.btn--block { display: flex; width: 100%; }
.btn--primary { background: var(--primary-700); color: var(--white); }
.btn--primary:hover:not(:disabled) { background: var(--primary-900); }
.btn--secondary { background: var(--secondary-700); color: var(--white); }
.btn--secondary:hover:not(:disabled) { background: var(--secondary-900); }
.btn--outline { border-color: var(--primary-700); color: var(--primary-700); background: var(--white); }
.btn--outline:hover:not(:disabled) { background: var(--primary-700); color: var(--white); }
.btn--ghost { height: auto; padding: 0; border: 0; color: var(--primary-700); background: transparent; }
.btn--ghost:hover:not(:disabled) { text-decoration: underline; }
.btn--danger { background: var(--error-700); color: var(--white); }
.btn:disabled { background: var(--neutral-100); border-color: var(--neutral-100); color: var(--black); font-weight: 400; cursor: not-allowed; }
.is-loading .btn__label { visibility: hidden; }
.btn__spinner { position: absolute; width: 18px; height: 18px; border: 2px solid currentColor; border-right-color: transparent; border-radius: 50%; animation: btn-spin 0.7s linear infinite; }
@keyframes btn-spin { to { transform: rotate(360deg); } }
</style>
