<script setup lang="ts">
/*
 * PAGE: Mağazalar (SSR) — /magazalar
 * Hedef sitedeki düzen: solda "Mağazalar" başlığı, Şehir ve İlçe seçimi, "Filtrele" (konsept) menüsü
 * ve mağaza kartları; sağda harita. Mağazalar kurgusaldır (Express API: /api/shops).
 */
import type { Shop, ShopConcept } from '~/types'
usePageSeo({ title: 'Mağazalarımız', description: 'Size en yakın mağazamızı bulun.' })

const { data: allShops, error, refresh } = await useApiData<Shop[]>('shops-all', '/shops', undefined, { default: () => [] })
const city = ref('')
const district = ref('')
const cities = computed(() => [...new Set((allShops.value ?? []).map((s) => s.city))].sort((a, b) => a.localeCompare(b, 'tr')).map((c) => ({ value: c, label: c })))
const districts = computed(() => [...new Set((allShops.value ?? []).filter((s) => s.city === city.value).map((s) => s.district))].map((d) => ({ value: d, label: d })))
watch(city, () => (district.value = ''))

const conceptNames: Record<ShopConcept, string> = { magaza: 'Mağaza', atolye: 'Atölye', paket: 'Paket Servis', fabrika: 'Fabrika Satış' }
const services = Object.keys(conceptNames) as ShopConcept[]
const chosen = ref<ShopConcept[]>([])
const filterOpen = ref(false)
const filterRoot = ref<HTMLElement | null>(null)
function toggleService(s: ShopConcept) {
  chosen.value = chosen.value.includes(s) ? chosen.value.filter((x) => x !== s) : [...chosen.value, s]
}
const onDoc = (e: MouseEvent) => {
  if (filterRoot.value && !filterRoot.value.contains(e.target as Node)) filterOpen.value = false
}
onMounted(() => document.addEventListener('click', onDoc))
onBeforeUnmount(() => document.removeEventListener('click', onDoc))

const result = computed(() => (allShops.value ?? []).filter((s) =>
  (!city.value || s.city === city.value) && (!district.value || s.district === district.value) && (!chosen.value.length || chosen.value.includes(s.concept))
))
const mapQuery = computed(() => `${district.value || ''} ${city.value || 'Türkiye'}`.trim())
const mapSrc = computed(() => `https://maps.google.com/maps?q=${encodeURIComponent(mapQuery.value)}&z=${district.value ? 12 : city.value ? 10 : 6}&output=embed`)
</script>

<template>
  <div class="stores container">
    <BreadcrumbNav :items="[{ label: 'Mağazalar' }]" />
    <div class="stores__page">
      <div class="stores__form-wrapper">
        <h1 class="stores__title">Mağazalar</h1>
        <ErrorState v-if="error" @retry="refresh()" />
        <form v-else class="stores__form" @submit.prevent>
          <BaseSelect v-model="city" :options="cities" placeholder="Şehir" />
          <BaseSelect v-model="district" :options="districts" placeholder="İlçe" />
          <div class="stores__divider" />
          <div class="list">
            <div ref="filterRoot" class="list__filter">
              <button type="button" class="list__filter-button" :aria-expanded="filterOpen" @click="filterOpen = !filterOpen">
                Filtrele
                <svg width="12" height="7" viewBox="0 0 12 7" fill="none" aria-hidden="true" :style="{ transform: filterOpen ? 'rotate(180deg)' : '' }"><path d="M11 1L6 6L1 1" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" /></svg>
              </button>
              <div v-if="filterOpen" class="list__filter-options">
                <BaseCheckbox v-for="s in services" :key="s" :model-value="chosen.includes(s)" class="list__checkbox" @update:model-value="toggleService(s)">{{ conceptNames[s] }}</BaseCheckbox>
              </div>
            </div>
            <div class="list__wrapper">
              <div v-for="s in result" :key="s.id" class="store-card">
                <div class="store-card__image"><img src="/img/patterns/store.svg" alt="" width="80" height="80"></div>
                <div class="store-card__text">
                  <h2 class="store-card__title">{{ s.name }}</h2>
                  <span>{{ s.address }}</span>
                  <span class="store-card__meta">{{ conceptNames[s.concept] }} · {{ s.hours }}</span>
                </div>
              </div>
              <div v-if="!result.length" class="list__empty">Mağaza Bulunamadı</div>
            </div>
            <div class="list__end-effect" />
          </div>
        </form>
      </div>
      <div class="stores__map"><ClientOnly><iframe :src="mapSrc" title="Mağazalar haritası" loading="lazy" /></ClientOnly></div>
    </div>
  </div>
</template>

<style scoped>
/* vzllyW_page_container */
.stores__page {
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 20px 0 100px;
}
.stores__form-wrapper {
  width: 100%;
}
.stores__title {
  margin-bottom: 30px;
  color: var(--neutral-800);
  font-size: 20px;
  font-weight: 700;
}
.stores__divider {
  width: 100%;
  height: 1px;
  margin: 10px 0 20px;
  background-color: var(--neutral-100);
}
.stores__map {
  width: 100%;
  height: 400px;
}
.stores__map iframe {
  width: 100%;
  height: 100%;
  border: 0;
  border-radius: 20px;
}

/* Byg8Fq_* */
.list {
  position: relative;
  display: inline-block;
  width: 100%;
  padding: 20px 0;
  border-bottom: 1px solid var(--neutral-100);
}
.list__filter {
  position: relative;
  padding: 0 20px;
}
.list__filter-button {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  margin-bottom: 25px;
  padding: 17px 25px;
  border: 1px solid var(--neutral-100);
  border-radius: 15px;
  font-size: 16px;
  cursor: pointer;
}
.list__filter-options {
  position: absolute;
  top: 70px;
  left: 0;
  z-index: 10;
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: 100%;
  padding: 20px;
  border: 1px solid var(--neutral-100);
  border-radius: 15px;
  background-color: var(--white);
  box-shadow: 0 0 20px #0000000d;
}
.list__checkbox {
  font-size: 18px;
  font-weight: 500;
}
.list__wrapper {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-height: 50px;
  max-height: 365px;
  padding: 0 20px 60px;
  overflow: hidden scroll;
}
.store-card {
  display: flex;
  align-items: center;
  min-height: 110px;
  gap: 20px;
  padding: 15px;
  border-radius: 15px;
  background-color: var(--neutral-50);
}
.store-card__image {
  flex-shrink: 0;
  width: 80px;
  height: 80px;
}
.store-card__image img {
  display: block;
  width: 80px;
  height: 80px;
  object-fit: cover;
}
.store-card__text {
  width: 100%;
}
.store-card__title {
  margin-bottom: 4px;
  color: var(--black);
  font-size: 16px;
  font-weight: 700;
}
.store-card__text span {
  display: block;
  color: var(--black);
  font-size: 12px;
  font-weight: 500;
}
.list__empty {
  width: 100%;
  text-align: center;
  font-weight: 500;
}
.list__end-effect {
  position: absolute;
  bottom: 10px;
  z-index: 2;
  width: 100%;
  height: 85px;
  background: linear-gradient(#fff0 0%, #fff 100%);
  pointer-events: none;
}
@media screen and (min-width: 768px) {
  .stores__page {
    flex-direction: row;
    justify-content: space-between;
    padding: 50px 0 200px;
  }
  .stores__form-wrapper {
    max-width: 410px;
    padding: 30px 0;
  }
  .stores__title {
    font-size: 36px;
  }
  .stores__map {
    max-width: 740px;
    height: 800px;
  }
  .list {
    border: 1px solid var(--neutral-100);
    border-radius: 15px;
  }
  .list__filter-button {
    font-size: 18px;
    font-weight: 500;
  }
}
.stores__title { font-weight: 700; }
.store-card__title { font-size: 16px; font-weight: 700; }
.store-card__meta { color: var(--primary-700); font-size: 12px; font-weight: 500; }
</style>
