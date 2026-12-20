<script setup lang="ts">
/*
 * ORGANISM: StaticPage — bilgilendirme sayfalarının ortak gövdesi: sayfa yolu, başlık, solda diğer
 * bilgilendirme sayfalarının menüsü, sağda içerik (slot).
 */
defineProps<{ title: string; updated?: string }>()
const links = [
  { to: '/hikayemiz', label: 'Hikayemiz' },
  { to: '/sss', label: 'Sıkça Sorulan Sorular' },
  { to: '/iletisim', label: 'İletişim' },
  { to: '/iade-ve-degisim', label: 'İade ve Değişim' },
  { to: '/gizlilik-politikasi', label: 'Gizlilik Politikası' },
  { to: '/kullanim-kosullari', label: 'Kullanım Koşulları' }
]
</script>

<template>
  <div class="container static-page">
    <div class="page-head">
      <BreadcrumbNav :items="[{ label: title }]" />
      <BaseHeading :level="1" size="xl">{{ title }}</BaseHeading>
      <p v-if="updated" class="static-page__updated">Son güncelleme: {{ updated }}</p>
    </div>
    <div class="static-page__layout">
      <nav class="static-page__nav" aria-label="Bilgilendirme sayfaları">
        <NuxtLink v-for="l in links" :key="l.to" :to="l.to">{{ l.label }}</NuxtLink>
      </nav>
      <div class="static-page__content"><slot /></div>
    </div>
  </div>
</template>

<style scoped>
.static-page__updated { font-size: 13px; color: var(--neutral-500); }
.static-page__layout { display: grid; grid-template-columns: 240px 1fr; gap: 48px; margin-top: 24px; }
.static-page__nav { display: flex; flex-direction: column; gap: 4px; align-self: start; position: sticky; top: 150px; }
.static-page__nav a { padding: 10px 14px; border-radius: var(--radius-md); font-size: 14px; font-weight: 500; }
.static-page__nav a:hover { background: var(--neutral-50); }
.static-page__nav a.router-link-exact-active { background: var(--primary-100); color: var(--primary-700); font-weight: 700; }
@media (max-width: 1023px) {
  .static-page__layout { grid-template-columns: 1fr; gap: 24px; }
  .static-page__nav { position: static; flex-direction: row; overflow-x: auto; scrollbar-width: none; }
  .static-page__nav a { white-space: nowrap; }
}
</style>
