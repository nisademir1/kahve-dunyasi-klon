<script setup lang="ts">
// MOLECULE: EmptyState — "Sonuç bulunamadı", "Sepetiniz boş" gibi boş durum ekranı
import type { IconName } from '~/components/atoms/BaseIcon.vue'
withDefaults(defineProps<{ title: string; description?: string; icon?: IconName; buttonText?: string; to?: string }>(), {
  description: '', icon: 'search', buttonText: '', to: '/'
})
</script>

<template>
  <div class="empty">
    <span class="empty__icon"><BaseIcon :name="icon" :size="56" :stroke-width="1.2" /></span>
    <h2 class="empty__title">{{ title }}</h2>
    <p v-if="description" class="empty__desc">{{ description }}</p>
    <slot />
    <BaseButton v-if="buttonText" :to="to" variant="secondary" class="empty__btn">{{ buttonText }}</BaseButton>
  </div>
</template>

<style scoped>
.empty { display: flex; flex-direction: column; align-items: center; gap: 16px; padding: 64px 0; text-align: center; }
.empty__icon { display: grid; place-items: center; width: 112px; height: 112px; border-radius: 50%; background: var(--secondary-100); color: var(--secondary-700); }
.empty__title { font-size: 24px; font-weight: 500; color: var(--secondary-700); }
.empty__desc { font-size: 15px; color: var(--neutral-600); max-width: 420px; }
.empty__btn { min-width: 260px; }
</style>
