<script setup lang="ts">
// ORGANISM: BlogSection — ana sayfadaki "Blog" kaydırıcısı
import type { BlogPost } from '~/types'
defineProps<{ posts: BlogPost[] }>()
</script>

<template>
  <SliderSection title="Blog" link="/blog" :item-width="420" :mobile-width="260">
    <BlogCard v-for="p in posts" :key="p.id" :post="p" variant="home" />
  </SliderSection>
</template>
