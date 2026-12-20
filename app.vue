<script setup lang="ts">
// Uygulamanın kök bileşeni: layout + sayfa, ayrıca her sayfada bulunan toast alanı.
useHead({
  titleTemplate: (title?: string) => (title ? `${title} | Kahve Dünyası Klon` : 'Kahve Dünyası Klon')
})
</script>

<template>
  <NuxtLoadingIndicator color="#005e5b" />
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
  <ToastStack />
</template>
