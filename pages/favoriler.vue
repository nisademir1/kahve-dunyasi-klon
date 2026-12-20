<script setup lang="ts">
// PAGE: Favoriler (CSR) — giriş yapmadan da kullanılabilen favori listesi; girişliyse hesaba yönlendirir
const auth = useAuthStore()
if (auth.isLoggedIn) await navigateTo('/hesabim/favorilerim', { replace: true })
useSeoMeta({ title: 'Favorilerim', robots: 'noindex' })
</script>

<template>
  <div class="container favorites-page">
    <BreadcrumbNav :items="[{ label: 'Favorilerim' }]" />
    <BaseHeading :level="1" size="xl" class="favorites-page__title">Favorilerim</BaseHeading>
    <FavoritesList />
  </div>
</template>

<style scoped>
.favorites-page { padding-top: 24px; }
.favorites-page__title { margin: 16px 0 24px; }
</style>
