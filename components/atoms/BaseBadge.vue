<script setup lang="ts">
// ATOM: BaseBadge — ürün kartındaki "Yeni", "İndirim" gibi etiketler ve sayaç rozetleri
withDefaults(defineProps<{ color?: string; variant?: 'label' | 'count' }>(), { color: 'var(--secondary-700)', variant: 'label' })
</script>

<template>
  <span class="badge" :class="`badge--${variant}`" :style="{ backgroundColor: color }"><slot /></span>
</template>

<style scoped>
.badge { display: inline-flex; align-items: center; justify-content: center; color: var(--white); font-weight: 700; }
.badge--label { height: 24px; padding: 0 10px; border-radius: 6px; font-size: 12px; }
.badge--count { min-width: 18px; height: 18px; padding: 0 5px; border-radius: 9px; font-size: 11px; }
</style>
