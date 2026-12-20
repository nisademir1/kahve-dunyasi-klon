<script setup lang="ts">
/*
 * ORGANISM: SearchPanel — sağdan açılan arama paneli (hedef sitedeki tasarım): üstte arama kutusu,
 * yazdıkça (300 ms gecikmeli) API'den gelen sonuç sayısı + ilk 5 ürün kartı + "Tüm Sonuçları Göster".
 */
import type { PaginatedResponse, Product } from '~/types'
const ui = useUiStore()
const router = useRouter()
const api = useApi()
const query = ref('')
const debounced = useDebounce(query, 300)
const result = ref<PaginatedResponse<Product> | null>(null)
const loading = ref(false)
const bar = ref<{ focus: () => void } | null>(null)
const open = computed(() => ui.drawer === 'search')

watch(open, (o) => o && nextTick(() => bar.value?.focus()))
watch(debounced, async (q) => {
  if (q.trim().length < 2) {
    result.value = null
    return
  }
  loading.value = true
  try {
    result.value = await api.getPaginated<Product>('/search', { q: q.trim(), limit: 5 })
  } catch {
    result.value = null
  } finally {
    loading.value = false
  }
})
function close() {
  ui.closeDrawer()
}
function submit() {
  const q = query.value.trim()
  if (!q) return
  close()
  void router.push({ path: '/arama', query: { q } })
}
function onKey(e: KeyboardEvent) {
  if (e.key === 'Escape' && open.value) close()
}
onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => window.removeEventListener('keydown', onKey))
</script>

<template>
  <Teleport to="body">
    <Transition name="fade"><div v-if="open" class="backdrop" @click="close" /></Transition>
    <Transition name="slide-right">
      <aside v-if="open" class="search-panel" role="dialog" aria-label="Ürün arama">
        <div class="search-panel__bar">
          <SearchBar ref="bar" v-model="query" placeholder="Aradığınız ürünü yazınız" @submit="submit" />
          <button type="button" class="search-panel__close" aria-label="Aramayı kapat" @click="close"><BaseIcon name="close" :size="24" /></button>
        </div>
        <div v-if="loading" class="search-panel__loading"><BaseSpinner :size="24" /></div>
        <div v-else-if="query.trim().length >= 2 && result && result.pagination.total" class="search-panel__body">
          <div class="search-panel__list">
            <p class="search-panel__count"><span>({{ result.pagination.total }} Adet Sonuç Bulundu)</span></p>
            <NuxtLink v-for="p in result.data" :key="p.id" :to="`/urun/${p.slug}`" class="search-panel__link" @click="close">
              <div class="search-card">
                <div class="search-card__image"><BaseImage :src="p.images[0] ?? ''" :alt="p.name" /></div>
                <div class="search-card__content">
                  <div class="search-card__title">{{ p.name }}</div>
                  <div class="search-card__price">{{ formatPrice(p.price) }}</div>
                </div>
              </div>
            </NuxtLink>
          </div>
          <div class="search-panel__display"><BaseButton block @click="submit">Tüm Sonuçları Göster</BaseButton></div>
        </div>
        <p v-else-if="query.trim().length >= 2 && result" class="search-panel__none">Sonuç bulunamadı.</p>
      </aside>
    </Transition>
  </Teleport>
</template>

<style scoped>
.search-panel {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  width: 100%;
  max-width: 485px; /* ZgjDvG_drawer */
  background: #fff;
  z-index: calc(var(--z-drawer) + 1);
  display: flex;
  flex-direction: column;
}
.search-panel__bar {
  padding: 18px 30px 9px;
  border-bottom: 1px solid var(--neutral-100);
  box-shadow: 0 2px 4px #0000001a;
}
.search-panel__bar {
  padding: 30px 30px 26px;
}
.search-panel__bar :deep(.search-bar__input),
.search-panel__bar :deep(.search-bar__input:focus) {
  border: 0;
  background: transparent;
  box-shadow: none;
  outline: none;
  font-size: 18px;
}
.search-panel__bar :deep(.search-bar__input::placeholder) {
  color: var(--neutral-400);
}
.search-panel__bar :deep(.field__input::placeholder) {
  color: var(--neutral-400);
}
.search-panel__body {
  display: flex;
  flex: 1;
  flex-direction: column;
  min-height: 0;
}
.search-panel__list {
  flex: 1;
  overflow-y: auto;
  padding: 31px 30px 0;
}
.search-panel__count {
  display: flex;
  justify-content: center;
  margin-bottom: 22px;
  font-size: 16px;
  font-weight: 500;
  white-space: pre;
}
.search-panel__link {
  display: block;
  padding-bottom: 16px;
  margin-bottom: 21px;
  border-bottom: 1px solid var(--neutral-100);
}
/* QBEnxq_card_container */
.search-card {
  display: flex;
  gap: 15px;
  height: 70px;
}
.search-card__image {
  display: flex;
  flex-shrink: 0;
  justify-content: center;
  align-items: center;
  width: 70px;
  height: 70px;
}
.search-card__image :deep(.product-visual),
.search-card__image :deep(img),
.search-card__image :deep(svg) {
  width: 50px;
  height: 50px;
}
.search-card__content {
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-width: 0;
}
.search-card__title {
  overflow: hidden;
  color: #000;
  font-size: 16px;
  font-weight: 500;
  line-height: 22px;
  white-space: nowrap;
  text-overflow: ellipsis;
}
.search-card__price {
  color: var(--primary-700);
  font-size: 18px;
  font-weight: 700;
  line-height: 22px;
}
/* jx_oyW_display_button */
.search-panel__display {
  padding: 31px 30px 30px;
}
.search-panel__bar { display: flex; align-items: center; gap: 12px; }
.search-panel__close { display: inline-flex; flex-shrink: 0; }
.search-panel__loading { display: flex; justify-content: center; padding: 30px; color: var(--primary-700); }
.search-panel__none { padding: 30px 20px; color: var(--neutral-400); font-size: 14px; text-align: center; }
</style>
