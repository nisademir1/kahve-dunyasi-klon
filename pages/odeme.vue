<script setup lang="ts">
/*
 * PAGE (üst rota): Ödeme (CSR) — çocuk rotalar: /odeme/adres → /odeme/kargo → /odeme/odeme-bilgileri
 * Giriş zorunludur ve sepet boş olmamalıdır (middleware).
 */
definePageMeta({ layout: 'checkout', middleware: ['auth', 'cart-not-empty'] })
useSeoMeta({ title: 'Ödeme', robots: 'noindex' })
</script>

<template>
  <NuxtPage />
</template>
