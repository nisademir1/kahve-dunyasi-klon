<script setup lang="ts">
// MOLECULE: ProductPrice — güncel fiyat + varsa eski (üstü çizili) fiyat ve indirim yüzdesi
const props = withDefaults(defineProps<{ price: number; oldPrice?: number | null; size?: 'sm' | 'md' | 'lg' }>(), { oldPrice: null, size: 'md' })
const discount = computed(() => (props.oldPrice && props.oldPrice > props.price ? Math.round((1 - props.price / props.oldPrice) * 100) : 0))
</script>

<template>
  <div class="product-price" :class="`product-price--${size}`">
    <BasePrice :value="price" />
    <template v-if="discount > 0 && oldPrice">
      <BasePrice :value="oldPrice" old />
      <span class="product-price__discount">%{{ discount }}</span>
    </template>
  </div>
</template>

<style scoped>
.product-price { display: flex; align-items: baseline; flex-wrap: wrap; gap: 8px; }
.product-price--sm { font-size: 14px; }
.product-price--md { font-size: 20px; }
.product-price--lg { font-size: 28px; }
.product-price__discount { font-size: 12px; font-weight: 700; color: var(--error-700); }
</style>
