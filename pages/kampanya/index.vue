<script setup lang="ts">
// PAGE: Kampanyalar (SSR) — aktif kampanyaların listesi
import type { Campaign } from '~/types'
usePageSeo({ title: 'Kampanyalar', description: 'Güncel kampanya ve indirimler.' })
const { data: campaigns, status, error, refresh } = await useApiData<Campaign[]>('campaigns', '/campaigns', undefined, { default: () => [] })
</script>

<template>
  <div class="container campaigns">
    <BreadcrumbNav :items="[{ label: 'Kampanyalar' }]" />
    <BaseHeading :level="1" size="xl" class="campaigns__title">Kampanyalar</BaseHeading>
    <ErrorState v-if="error" @retry="refresh()" />
    <div v-else-if="status === 'pending'" class="campaigns__grid"><BaseSkeleton v-for="n in 4" :key="n" height="220px" radius="20px" /></div>
    <EmptyState v-else-if="!campaigns?.length" title="Şu an aktif kampanya yok" icon="tag" />
    <div v-else class="campaigns__grid">
      <NuxtLink v-for="c in campaigns" :key="c.slug" :to="`/kampanya/${c.slug}`" class="campaigns__card">
        <img :src="c.image" alt="" loading="lazy" class="campaigns__img">
        <span class="campaigns__text">
          <span class="campaigns__badge">{{ c.discountText }}</span>
          <strong>{{ c.title }}</strong>
          <small>Son gün: {{ formatDate(c.endsAt) }}</small>
        </span>
      </NuxtLink>
    </div>
  </div>
</template>

<style scoped>
.campaigns { padding-top: 24px; }
.campaigns__title { margin: 16px 0 24px; }
.campaigns__grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
.campaigns__card { position: relative; height: 220px; border-radius: var(--radius-xl); overflow: hidden; color: var(--white); }
.campaigns__img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.campaigns__text { position: relative; display: flex; flex-direction: column; justify-content: flex-end; align-items: flex-start; gap: 8px; height: 100%; padding: 28px; }
.campaigns__text strong { font-size: 26px; }
.campaigns__badge { padding: 6px 12px; border-radius: var(--radius-pill); background: var(--tertiary-700); color: var(--black); font-size: 12px; font-weight: 700; }
@media (max-width: 767px) {
  .campaigns__grid { grid-template-columns: 1fr; }
}
</style>
