<script setup lang="ts">
/*
 * PAGE: Blog listesi (SSR) — /blog?kategori=Tarif&sayfa=2
 * Hedef sitedeki düzen: gri desenli üst alanda sayfa yolu, "Bloglar" başlığı ve alt çizgili kategori
 * sekmeleri; altında 3 sütunlu blog kartları ve sayfalama. Yazılar Express API'den (/api/blog) gelir.
 */
import type { BlogPost } from '~/types'
usePageSeo({ title: 'Blog', description: 'Kahve ve çikolata üzerine tarifler, rehberler ve haberler.' })
const PAGE_SIZE = 12
const route = useRoute()
const router = useRouter()
const tabs = ['Tüm Bloglar', 'Kahve', 'Çikolata', 'Tarif', 'Haberler']
const active = computed(() => (typeof route.query.kategori === 'string' && tabs.includes(route.query.kategori) ? route.query.kategori : 'Tüm Bloglar'))
const page = computed(() => Math.max(1, Number(route.query.sayfa) || 1))
const { data: posts, status, error, refresh } = await useApiData<BlogPost[]>(
  () => `blog:${active.value}`, '/blog', () => ({ category: active.value === 'Tüm Bloglar' ? undefined : active.value }), { default: () => [], watch: [active] }
)
const pageCount = computed(() => Math.max(1, Math.ceil((posts.value?.length ?? 0) / PAGE_SIZE)))
const visible = computed(() => (posts.value ?? []).slice((page.value - 1) * PAGE_SIZE, page.value * PAGE_SIZE))
const tabLink = (t: string) => ({ path: '/blog', query: t === 'Tüm Bloglar' ? {} : { kategori: t } })
function goTo(n: number) {
  void router.push({ query: { ...route.query, sayfa: n > 1 ? String(n) : undefined } })
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
const pattern = 'url(/img/patterns/blog-bg.svg)'
</script>

<template>
  <div class="blog">
    <div class="blog__top" :style="{ backgroundImage: pattern }">
      <div class="container">
        <BreadcrumbNav :items="[{ label: 'Blog' }]" class="blog__breadcrumb" />
        <div class="blog__title-box"><h1 class="blog__title">Bloglar</h1></div>
        <div class="blog__filter-box">
          <div class="blog__filters hide-scroll">
            <NuxtLink v-for="t in tabs" :key="t" :to="tabLink(t)" class="blog__filter" :class="{ 'is-active': active === t }">{{ t }}</NuxtLink>
          </div>
        </div>
      </div>
    </div>
    <div class="container">
      <ErrorState v-if="error" @retry="refresh()" />
      <div v-else-if="status === 'pending'" class="blog__list"><BaseSkeleton v-for="n in 6" :key="n" height="260px" radius="20px" /></div>
      <div v-else-if="visible.length" class="blog__list"><BlogCard v-for="post in visible" :key="post.id" :post="post" /></div>
      <EmptyState v-else title="Sonuç Bulunamadı!" description="Bu kategoride henüz yazı yok." button-text="Tekrar Dene" to="/blog" />
      <nav v-if="pageCount > 1" class="blog__pages" aria-label="Sayfalar">
        <button type="button" class="blog__arrow" aria-label="Önceki sayfa" :disabled="page === 1" @click="goTo(page - 1)"><BaseIcon name="chevron-left" :size="24" /></button>
        <button v-for="n in pageCount" :key="n" type="button" :class="{ 'is-active': n === page }" :aria-current="n === page ? 'page' : undefined" @click="goTo(n)">{{ n }}</button>
        <button type="button" class="blog__arrow" aria-label="Sonraki sayfa" :disabled="page === pageCount" @click="goTo(page + 1)"><BaseIcon name="chevron-right" :size="24" /></button>
      </nav>
    </div>
  </div>
</template>

<style scoped>
.blog__top {
  width: 100%;
  background-color: var(--neutral-100);
  background-position: 100%;
  background-repeat: no-repeat;
}
.blog__title-box {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  padding-top: 30px;
}
.blog__title {
  width: 100%;
  color: var(--neutral-800);
  font-size: 22px;
  font-weight: 700;
  line-height: 150%;
}
.blog__filter-box {
  padding-top: 30px;
}
.blog__filters {
  display: flex;
  gap: 30px;
  width: 100%;
  overflow: auto;
}
.blog__filter {
  padding-bottom: 20px;
  color: var(--neutral-400);
  text-align: center;
  white-space: nowrap;
  font-size: 16px;
  font-weight: 500;
  line-height: 24px;
}
.blog__filter.is-active {
  border-bottom: 2px solid var(--primary-700);
  color: var(--primary-700);
  font-weight: 400;
}
.blog__list {
  display: grid;
  grid-template-columns: 1fr;
  gap: 20px;
  padding: 25px 0;
}
.blog__empty {
  padding: 60px 0;
  color: var(--neutral-400);
  text-align: center;
}
.blog__pages {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 15px;
  padding: 100px 0;
}
.blog__pages button {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 44px;
  height: 44px;
  border: 0.8px solid #e7e7e7;
  border-radius: 10px;
  color: #888;
  font-size: 16px;
  font-weight: 500;
}
.blog__pages button.is-active {
  border-color: var(--primary-700);
  color: var(--primary-700);
}
.blog__pages .blog__arrow {
  border: 0;
}
@media screen and (min-width: 768px) {
  .blog__pages button {
    font-size: 18px;
  }
}
@media screen and (min-width: 768px) {
  .blog__title-box {
    flex-wrap: nowrap;
    padding-top: 40px;
  }
  .blog__title {
    width: auto;
    font-size: 36px;
  }
  .blog__filter-box {
    padding-top: 75px;
  }
  .blog__list {
    grid-template-columns: 1fr 1fr;
    padding: 30px 0;
  }
}
@media screen and (min-width: 1024px) {
  .blog__list {
    grid-template-columns: 1fr 1fr 1fr;
    padding: 100px 0;
  }
}
</style>
