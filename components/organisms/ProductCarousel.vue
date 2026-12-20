<script setup lang="ts">
// ORGANISM: ProductCarousel — başlıklı, oklu ürün kaydırıcısı (Yeni Çıkanlar, Çok Satanlar, Benzer Ürünler)
import type { Product } from '~/types'
defineProps<{ title: string; products: Product[]; to?: string }>()
</script>

<template>
  <SliderSection :title="title" :link="to" :item-width="307.5" :mobile-width="200">
    <ProductCard v-for="p in products" :key="p.id" :product="p" variant="carousel" />
  </SliderSection>
</template>
