<script setup lang="ts">
// MOLECULE: QuantitySelector — adet seçici. boxed: gri kutulu (ürün sayfası, sepet) · inline: tek satır "− | 1 Adet | +" (ürün kartı)
const model = defineModel<number>({ default: 1 })
const props = withDefaults(defineProps<{ min?: number; max?: number; size?: 'sm' | 'md' | 'lg'; variant?: 'boxed' | 'inline' }>(), { min: 1, max: 99, size: 'md', variant: 'boxed' })
const set = (n: number) => {
  model.value = Math.min(props.max, Math.max(props.min, n))
}
</script>

<template>
  <div class="qty" :class="[`qty--${size}`, `qty--${variant}`]">
    <button type="button" class="qty__icon" :disabled="model <= min" :aria-label="model <= 1 && min === 0 ? 'Sepetten çıkar' : 'Azalt'" @click="set(model - 1)">
      <BaseIcon :name="model <= 1 && min === 0 && variant === 'boxed' ? 'trash' : 'minus'" :size="20" />
    </button>
    <span class="qty__value" aria-live="polite"><strong>{{ model }}</strong> <span>Adet</span></span>
    <button type="button" class="qty__icon" :disabled="model >= max" aria-label="Artır" @click="set(model + 1)">
      <BaseIcon name="plus" :size="20" />
    </button>
  </div>
</template>

<style scoped>
.qty { display: grid; grid-template-columns: 3fr 4fr 3fr; width: 100%; min-width: 120px; min-height: 52px; border: 1px solid var(--neutral-50); border-radius: 15px; overflow: hidden; background: var(--white); }
.qty__icon { display: flex; justify-content: center; align-items: center; background-color: var(--neutral-50); color: var(--black); }
.qty__icon:disabled { opacity: 0.4; cursor: not-allowed; }
.qty__value { display: flex; flex-direction: column; justify-content: center; align-items: center; gap: 4px; }
.qty__value strong { color: var(--neutral-800); font-size: 12px; font-weight: 500; }
.qty__value span { color: var(--neutral-400); font-size: 10px; font-weight: 500; }
.qty--lg { min-height: 60px; }
.qty--lg .qty__value strong { font-size: 14px; font-weight: 700; }
.qty--lg .qty__value span { font-size: 12px; }
.qty--sm { min-height: 36px; border-radius: 12px; }
.qty--inline { grid-template-columns: 1fr 2fr 1fr; align-items: center; min-height: 52px; border-color: var(--neutral-100); border-radius: 12px; }
.qty--inline .qty__icon { position: relative; height: 100%; background: transparent; }
.qty--inline .qty__icon:first-child::after, .qty--inline .qty__icon:last-child::before { content: ''; position: absolute; top: 25%; bottom: 25%; width: 1px; background: var(--neutral-100); }
.qty--inline .qty__icon:first-child::after { right: 0; }
.qty--inline .qty__icon:last-child::before { left: 0; }
.qty--inline .qty__icon:disabled { opacity: 1; }
.qty--inline .qty__value { flex-direction: row; gap: 5px; }
.qty--inline .qty__value strong, .qty--inline .qty__value span { color: var(--neutral-800); font-size: 18px; font-weight: 500; }
@media (max-width: 767px) {
  .qty--inline { min-height: 44px; }
  .qty--inline .qty__value strong, .qty--inline .qty__value span { font-size: 14px; }
}
</style>
