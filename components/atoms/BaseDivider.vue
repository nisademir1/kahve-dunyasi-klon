<script setup lang="ts">
// ATOM: BaseDivider — yatay ayırıcı çizgi; ortasına metin konabilir ("veya")
</script>

<template>
  <div class="divider" role="separator">
    <span v-if="$slots.default" class="divider__text"><slot /></span>
  </div>
</template>

<style scoped>
.divider { display: flex; align-items: center; gap: 12px; color: var(--neutral-400); font-size: 13px; }
.divider::before, .divider::after { content: ''; flex: 1; height: 1px; background: var(--neutral-100); }
</style>
