/*
 * Katalog durumu: kategori ağacı ve markalar (Express API'den bir kez çekilip saklanır).
 * Ürün listeleri sayfalarda useAsyncData ile çekilir; burada yalnızca menü/filtre verisi tutulur.
 */
import { defineStore } from 'pinia'
import type { Brand, Category, CategoryTree } from '~/types'

export const useCatalogStore = defineStore('catalog', () => {
  const categories = ref<CategoryTree[]>([])
  const brands = ref<Brand[]>([])
  const loaded = ref(false)

  async function load() {
    if (loaded.value) return
    const api = useApi()
    const [cats, brandList] = await Promise.all([
      api.get<CategoryTree[]>('/categories'),
      api.get<Brand[]>('/brands')
    ])
    categories.value = cats
    brands.value = brandList
    loaded.value = true
  }

  function findCategory(slug: string): Category | undefined {
    for (const cat of categories.value) {
      if (cat.slug === slug) return cat
      const child = cat.children.find((c) => c.slug === slug)
      if (child) return child
    }
    return undefined
  }

  function findBrand(slug: string): Brand | undefined {
    return brands.value.find((b) => b.slug === slug)
  }

  /** Alt kategori adresi: /kategori/kahve/turk-kahvesi */
  function categoryPath(cat: Category): string {
    return cat.parentSlug ? `/kategori/${cat.parentSlug}/${cat.slug}` : `/kategori/${cat.slug}`
  }

  return { categories, brands, loaded, load, findCategory, findBrand, categoryPath }
})
