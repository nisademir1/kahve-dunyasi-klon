<script setup lang="ts">
// MOLECULE: ErrorState — veri çekilemediğinde gösterilen hata kutusu + "Tekrar Dene"
withDefaults(defineProps<{ message?: string }>(), { message: 'İçerik yüklenirken bir sorun oluştu.' })
const emit = defineEmits<{ retry: [] }>()
</script>

<template>
  <div class="error-state" role="alert">
    <BaseIcon name="alert" :size="40" />
    <p class="error-state__text">{{ message }}</p>
    <p class="error-state__hint">Katalog API'sinin çalıştığından emin olun (npm run api).</p>
    <BaseButton variant="outline" @click="emit('retry')">Tekrar Dene</BaseButton>
  </div>
</template>

<style scoped>
.error-state { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 48px 16px; text-align: center; color: var(--error-700); }
.error-state__text { font-size: 16px; font-weight: 500; color: var(--black); }
.error-state__hint { font-size: 13px; color: var(--neutral-500); }
</style>
