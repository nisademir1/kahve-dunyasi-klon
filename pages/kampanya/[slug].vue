<script setup lang="ts">
// PAGE: Kampanya / indirim sayfası (SSR) — kampanya bandı + kampanyadaki ürünler
import type { Campaign } from '~/types'

const route = useRoute()
const slug = computed(() => String(route.params.slug))
const { data: campaign, error } = await useApiData<Campaign>(() => `campaign:${slug.value}`, () => `/campaigns/${slug.value}`)
if (error.value || !campaign.value) throw createError({ statusCode: 404, message: 'Kampanya bulunamadı', fatal: true })

const { products, pagination, filters, pending, error: listError, activeFilterCount, update, reset, refresh } = await useProductList(() => ({ campaign: slug.value }))
usePageSeo(() => ({ title: campaign.value?.title ?? 'Kampanya', description: campaign.value?.description ?? '', image: campaign.value?.image }))
</script>

<template>
  <div v-if="campaign" class="container campaign">
    <BreadcrumbNav :items="[{ label: 'Kampanyalar', to: '/kampanya' }, { label: campaign.title }]" />
    <header class="campaign__hero">
      <img :src="campaign.image" alt="" class="campaign__img">
      <div class="campaign__text">
        <span class="campaign__badge">{{ campaign.discountText }}</span>
        <BaseHeading :level="1" size="xl" class="campaign__title">{{ campaign.title }}</BaseHeading>
        <p>{{ campaign.description }}</p>
        <small>{{ formatDate(campaign.startsAt) }} – {{ formatDate(campaign.endsAt) }}</small>
      </div>
    </header>
    <ProductListing
      :products="products"
      :pagination="pagination"
      :filters="filters"
      :pending="pending"
      :error="listError"
      :active-filter-count="activeFilterCount"
      empty-text="Bu kampanyaya ait ürün bulunamadı."
      @change="update"
      @reset="reset"
      @retry="refresh()"
    />
  </div>
</template>

<style scoped>
.campaign { padding-top: 24px; }
.campaign__hero { position: relative; margin-top: 16px; min-height: 240px; border-radius: var(--radius-xl); overflow: hidden; color: var(--white); }
.campaign__img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.campaign__text { position: relative; display: flex; flex-direction: column; align-items: flex-start; gap: 10px; padding: 40px; max-width: 640px; font-size: 14px; line-height: 22px; }
.campaign__title { color: var(--white); }
.campaign__badge { padding: 6px 12px; border-radius: var(--radius-pill); background: var(--tertiary-700); color: var(--black); font-size: 12px; font-weight: 700; }
@media (max-width: 767px) {
  .campaign__text { padding: 24px; }
}
</style>
