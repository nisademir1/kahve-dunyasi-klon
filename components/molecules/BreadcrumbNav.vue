<script setup lang="ts">
// MOLECULE: BreadcrumbNav — sayfa yolu (Anasayfa / Kahve / Türk Kahvesi); `light` ile koyu görsel üzerinde beyaz
import type { BreadcrumbItem } from '~/types'
withDefaults(defineProps<{ items: BreadcrumbItem[]; light?: boolean }>(), { light: false })
</script>

<template>
  <nav class="breadcrumb" :class="{ 'breadcrumb--light': light }" aria-label="Sayfa yolu">
    <ol>
      <li><NuxtLink to="/">Anasayfa</NuxtLink></li>
      <li v-for="(item, i) in items" :key="item.label">
        <span aria-hidden="true">/</span>
        <NuxtLink v-if="item.to && i < items.length - 1" :to="item.to">{{ item.label }}</NuxtLink>
        <strong v-else aria-current="page">{{ item.label }}</strong>
      </li>
    </ol>
  </nav>
</template>

<style scoped>
.breadcrumb { width: 100%; overflow-x: auto; scrollbar-width: none; }
.breadcrumb ol { display: flex; gap: 6px; width: max-content; font-size: 14px; color: var(--black); }
.breadcrumb li { display: flex; align-items: center; gap: 6px; }
.breadcrumb a:hover { text-decoration: underline; }
.breadcrumb strong { font-weight: 500; }
.breadcrumb--light ol { color: var(--white); }
</style>
