<script setup lang="ts">
// MOLECULE: NavigationItem — ana menüdeki kategori bağlantısı (hedef sitedeki gibi açılır liste yok; üzerine gelince ad etiketi gösterilir)
defineProps<{ label: string; to: string }>()
</script>

<template>
  <li class="nav-item">
    <NuxtLink :to="to" class="nav-item__link" active-class="is-active" :title="label.toLocaleUpperCase('tr-TR')">{{ label }}</NuxtLink>
  </li>
</template>

<style scoped>
.nav-item { display: flex; }
.nav-item__link { display: flex; align-items: center; gap: 5px; padding: 10px; font-size: 16px; font-weight: 500; color: var(--black); text-transform: uppercase; }
.nav-item__link.is-active { color: var(--primary-700); font-weight: 700; }
</style>
