<script setup lang="ts">
// MOLECULE: BlogCard — blog yazısı kartı: görsel, kategori etiketi + tarih, başlık (hedef sitedeki blog kartı)
import type { BlogPost } from '~/types'
withDefaults(defineProps<{ post: BlogPost; variant?: 'default' | 'home' | 'small' }>(), { variant: 'default' })
const tones: Record<string, string> = { Haberler: '#01a49f', Kahve: '#6c0733', Çikolata: '#363636', Tarif: '#005e5b' }
</script>

<template>
  <article class="blog-card" :class="`blog-card--${variant}`">
    <NuxtLink :to="`/blog/${post.slug}`" class="blog-card__media"><img :src="post.image" :alt="post.title" loading="lazy"></NuxtLink>
    <div class="blog-card__meta">
      <span class="blog-card__cat" :style="{ color: tones[post.category] ?? '#005e5b', borderColor: tones[post.category] ?? '#005e5b' }">{{ post.category }}</span>
      <time :datetime="post.date">{{ formatDate(post.date) }}</time>
    </div>
    <NuxtLink :to="`/blog/${post.slug}`" class="blog-card__title">{{ post.title }}</NuxtLink>
  </article>
</template>

<style scoped>
.blog-card { display: flex; flex-wrap: wrap; }
.blog-card__media { display: block; width: 100%; aspect-ratio: 900 / 415; border-radius: 20px; overflow: hidden; background: var(--neutral-50); }
.blog-card__media img { width: 100%; height: 100%; object-fit: cover; }
.blog-card__meta { display: flex; justify-content: space-between; align-items: center; width: 100%; padding-top: 30px; }
.blog-card__cat { padding: 9px 14px 6px; border: 1px solid; border-radius: 8px; white-space: nowrap; font-size: 14px; }
.blog-card__meta time { margin-left: auto; color: var(--neutral-400); font-size: 14px; }
.blog-card__title { display: -webkit-box; width: 100%; height: 80px; padding-top: 20px; overflow: hidden; color: var(--neutral-800); font-size: 16px; line-height: 150%; -webkit-line-clamp: 2; -webkit-box-orient: vertical; }
.blog-card__title:hover { text-decoration: underline; }
@media screen and (max-width: 767px) {
  .blog-card--home .blog-card__media { aspect-ratio: 260 / 300; }
}
@media screen and (min-width: 768px) {
  .blog-card--home .blog-card__media { aspect-ratio: 420 / 420; }
}
.blog-card--small .blog-card__title { height: 65px; padding-top: 15px; font-weight: 500; }
@media screen and (min-width: 1024px) {
  .blog-card__cat, .blog-card__meta time { font-size: 16px; }
  .blog-card__title { height: 90px; padding-top: 30px; font-size: 20px; }
  .blog-card--small .blog-card__title { font-size: 18px; }
}
</style>
