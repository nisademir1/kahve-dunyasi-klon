<script setup lang="ts">
/*
 * PAGE: Blog yazısı (SSR) — /blog/[slug]
 * Hedef sitedeki düzen: sayfa yolu, kategori etiketi + tarih, başlık; solda görsel, paylaş butonları ve metin,
 * sağda "Benzer Bloglar".
 */
import type { BlogPost } from '~/types'
const route = useRoute()
const toast = useToast()
const { siteUrl } = useRuntimeConfig().public
const slug = computed(() => String(route.params.slug))
const { data: post, error } = await useApiData<BlogPost>(() => `post:${slug.value}`, () => `/blog/${slug.value}`)
if (error.value || !post.value) throw createError({ statusCode: 404, message: 'Yazı bulunamadı', fatal: true })
const { data: others } = await useApiData<BlogPost[]>('blog:', '/blog', undefined, { default: () => [] })
const similar = computed(() => {
  const list = (others.value ?? []).filter((p) => p.slug !== slug.value)
  return [...list.filter((p) => p.category === post.value?.category), ...list.filter((p) => p.category !== post.value?.category)].slice(0, 3)
})
usePageSeo(() => ({ title: post.value?.title ?? 'Blog', description: post.value?.paragraphs[0] ?? '', image: post.value?.image, type: 'article' }))
const tones: Record<string, string> = { Haberler: '#01a49f', Kahve: '#6c0733', Çikolata: '#363636', Tarif: '#005e5b' }
const tone = computed(() => tones[post.value?.category ?? ''])
const pageUrl = computed(() => `${siteUrl}${route.path}`)
const share = computed(() => [
  { name: 'Facebook', href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(pageUrl.value)}`, icon: 'M14 8h3V4h-3c-2.8 0-4 1.7-4 4v2H8v4h2v8h4v-8h3l1-4h-4V8.5c0-.3.2-.5.5-.5Z' },
  { name: 'X', href: `https://x.com/intent/tweet?url=${encodeURIComponent(pageUrl.value)}`, icon: 'M4 4l16 16M20 4 4 20' },
  { name: 'WhatsApp', href: `https://wa.me/?text=${encodeURIComponent(pageUrl.value)}`, icon: 'M5 19l1.3-3.8A8 8 0 1 1 9 18.2L5 19Z' }
])
async function copyLink() {
  try {
    await navigator.clipboard.writeText(window.location.href)
    toast.success('Bağlantı kopyalandı.')
  } catch {
    toast.error('Bağlantı kopyalanamadı.')
  }
}
</script>

<template>
  <div v-if="post" class="post">
    <div class="container">
      <BreadcrumbNav :items="[{ label: 'Blog', to: '/blog' }, { label: post.title }]" class="post__breadcrumb" />
      <div class="post__category-date">
        <NuxtLink :to="{ path: '/blog', query: { kategori: post.category } }" class="post__category" :style="tone ? { color: tone, borderColor: tone } : undefined">{{ post.category }}</NuxtLink>
        <time class="post__date" :datetime="post.date">{{ formatDate(post.date) }}</time>
      </div>
      <h1 class="post__title">{{ post.title }}</h1>
    </div>
    <div class="container post__body">
      <div class="post__content">
        <img class="post__image" :src="post.image" :alt="post.title">
        <div class="post__wrapper">
          <div>
            <span class="post__share-title">Paylaş</span>
            <div class="post__share">
              <a v-for="s in share" :key="s.name" :href="s.href" target="_blank" rel="noopener noreferrer" class="post__share-item" :aria-label="`${s.name} ile paylaş`">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path :d="s.icon" /></svg>
              </a>
              <button type="button" class="post__share-item" aria-label="Bağlantıyı kopyala" @click="copyLink">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" /></svg>
              </button>
            </div>
          </div>
          <div class="post__text"><p v-for="(p, i) in post.paragraphs" :key="i">{{ p }}</p></div>
        </div>
      </div>
      <aside class="post__similar">
        <span class="post__similar-title">Benzer Bloglar</span>
        <div class="post__similar-list"><BlogCard v-for="p in similar" :key="p.id" :post="p" variant="small" /></div>
      </aside>
    </div>
  </div>
</template>

<style scoped>
.post__breadcrumb {
  padding-top: 20px;
}
.post__category-date {
  display: flex;
  justify-content: space-between;
  gap: 40px;
  width: 100%;
  padding: 30px 0 20px;
}
.post__category {
  padding: 8px 14px 6px;
  border: 1px solid var(--primary-700);
  border-radius: 8px;
  color: var(--primary-700);
  font-size: 14px;
  line-height: normal;
}
.post__date {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  color: var(--neutral-400);
  font-size: 14px;
}
.post__title {
  max-width: 900px;
  color: var(--neutral-800);
  font-size: 18px;
  font-weight: 700;
  line-height: 150%;
}
.post__body {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 40px;
  padding-top: 30px;
}
.post__content {
  width: 100%;
  max-width: 900px;
}
.post__image {
  display: block;
  width: 100%;
  height: auto;
  max-height: 600px;
  margin-bottom: 60px;
  border-radius: 30px;
  object-fit: cover;
}
.post__wrapper {
  display: flex;
  flex-flow: column-reverse wrap;
  gap: 30px;
}
.post__share-title {
  display: flex;
  width: 100%;
  padding-bottom: 15px;
  color: var(--neutral-800);
  font-size: 18px;
  font-weight: 500;
}
.post__share {
  display: flex;
  align-items: center;
  gap: 15px;
}
.post__share-item {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 10px 12px;
  border: 1px solid var(--neutral-100);
  border-radius: 50%;
  color: var(--neutral-800);
  cursor: pointer;
}
.post__text p {
  color: rgb(19, 19, 19);
  font-size: 16px;
  line-height: 160%;
}
.post__text p + p {
  margin-top: 20px;
}
.post__similar {
  width: 100%;
}
.post__similar-title {
  display: flex;
  width: 100%;
  padding: 30px 0 20px;
  border-top: 1px solid var(--neutral-100);
  color: var(--neutral-800);
  font-size: 24px;
  line-height: 160%;
}
.post__similar-list {
  display: flex;
  flex-direction: column;
  gap: 30px;
  padding-bottom: 100px;
}
.post__missing {
  display: grid;
  justify-items: start;
  gap: 20px;
  padding: 80px 0;
}
@media screen and (min-width: 768px) {
  .post__category-date {
    padding: 60px 0 40px;
  }
  .post__category {
    padding: 12px 14px 10px;
    font-size: 20px;
  }
  .post__date {
    font-size: 20px;
  }
  .post__title {
    font-size: 36px;
  }
  .post__body {
    flex-wrap: nowrap;
  }
  .post__wrapper {
    flex-flow: row;
    gap: 66px;
  }
  .post__share-title {
    display: none;
  }
  .post__share {
    flex-direction: column;
    width: 44px;
  }
  .post__similar {
    max-width: 315px;
  }
  .post__text p {
    font-size: 18px;
  }
}
</style>
