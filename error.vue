<script setup lang="ts">
/*
 * Hata sayfası: 404 (sayfa bulunamadı) ve genel hata (500 vb.) için iki farklı görünüm.
 * Nuxt, yakalanmayan hatalarda ve createError({ fatal: true }) çağrılarında bu sayfayı gösterir.
 */
import type { NuxtError } from '#app'
const props = defineProps<{ error: NuxtError }>()
const is404 = computed(() => props.error.statusCode === 404)
useSeoMeta({ title: () => (is404.value ? 'Sayfa Bulunamadı' : 'Bir Hata Oluştu'), robots: 'noindex' })
const handleError = (to = '/') => clearError({ redirect: to })
</script>

<template>
  <NuxtLayout name="default">
    <div class="container error-page">
      <p class="error-page__code">{{ error.statusCode }}</p>
      <template v-if="is404">
        <BaseHeading :level="1" size="xl">Aradığınız sayfa bulunamadı</BaseHeading>
        <p class="error-page__text">{{ error.message && !error.message.startsWith('Page not found') ? `${error.message}.` : '' }} Sayfa taşınmış, silinmiş ya da adres yanlış yazılmış olabilir.</p>
      </template>
      <template v-else>
        <BaseHeading :level="1" size="xl">Bir şeyler ters gitti</BaseHeading>
        <p class="error-page__text">Beklenmeyen bir hata oluştu. Lütfen biraz sonra tekrar deneyin. Sorun devam ederse katalog API'sinin çalıştığından emin olun.</p>
      </template>
      <div class="error-page__buttons">
        <BaseButton @click="handleError('/')">Ana Sayfaya Dön</BaseButton>
        <BaseButton variant="outline" @click="handleError('/arama')">Ürünlere Göz At</BaseButton>
      </div>
    </div>
  </NuxtLayout>
</template>

<style scoped>
.error-page { display: flex; flex-direction: column; align-items: center; gap: 16px; padding: 80px 0; text-align: center; }
.error-page__code { font-family: var(--font-display); font-size: 120px; line-height: 1; color: var(--secondary-700); opacity: 0.85; }
.error-page__text { max-width: 520px; font-size: 15px; line-height: 24px; color: var(--neutral-600); }
.error-page__buttons { display: flex; gap: 12px; flex-wrap: wrap; justify-content: center; margin-top: 8px; }
</style>
