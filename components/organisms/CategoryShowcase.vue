<script setup lang="ts">
// ORGANISM: CategoryShowcase — ana sayfadaki "Kategoriler" kaydırıcısı (yalnızca ana kategoriler)
import type { CategoryTree } from '~/types'
const props = defineProps<{ categories: CategoryTree[] }>()
const items = computed(() => props.categories.map((c) => ({ key: c.slug, name: c.name, image: c.children[0]?.image ?? c.image, to: `/kategori/${c.slug}` })))
</script>

<template>
  <SliderSection title="Kategoriler">
    <CategoryCard v-for="i in items" :key="i.key" :name="i.name" :image="i.image" :to="i.to" />
  </SliderSection>
</template>
