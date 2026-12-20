<script setup lang="ts">
/*
 * PAGE (üst rota): Hesabım (CSR) — çocuk rotalar profil, siparişler, adresler, favoriler, yorumlar.
 * Yan menülü "account" düzenini ve giriş zorunluluğunu (auth middleware) tüm çocuklara uygular.
 */
definePageMeta({ layout: 'account', middleware: 'auth' })
useSeoMeta({ title: 'Hesabım', robots: 'noindex' })
</script>

<template>
  <NuxtPage />
</template>
