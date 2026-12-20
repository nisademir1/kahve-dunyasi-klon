/*
 * Listeleme sayfalarındaki (kategori, arama, marka, kampanya) filtre / sıralama / sayfa durumunu
 * adres çubuğundaki sorgu parametreleriyle eşler ve ürünleri API'den SSR uyumlu şekilde çeker.
 * Kullanım: const list = await useProductList(() => ({ category: 'kahve' }))
 *   /kategori/kahve?sort=price-asc&page=2&brand=demlik&minPrice=100
 */
import type { PaginatedResponse, Product, ProductQuery, SortOption } from '~/types'

export async function useProductList(base: () => Partial<ProductQuery>, path: () => string = () => '/products') {
  const route = useRoute()
  const router = useRouter()
  const api = useApi()

  const read = (key: string): string | undefined => {
    const v = route.query[key]
    return typeof v === 'string' && v !== '' ? v : undefined
  }

  const filters = computed<ProductQuery>(() => ({
    ...base(),
    sort: (read('sort') as SortOption | undefined) ?? 'recommended',
    page: Number(read('page') ?? 1),
    brand: read('brand'),
    minPrice: read('minPrice') ? Number(read('minPrice')) : undefined,
    maxPrice: read('maxPrice') ? Number(read('maxPrice')) : undefined,
    inStock: read('inStock') === 'true' ? true : undefined,
    limit: 24
  }))

  const key = computed(() => `list:${path()}:${JSON.stringify(filters.value)}`)

  // await: SSR'da ürünler HTML'e yazılmadan sayfa çizilmez (SEO)
  const { data, status, error, refresh } = await useAsyncData<PaginatedResponse<Product>>(
    key.value,
    () => api.getPaginated<Product>(path(), { ...filters.value }),
    { watch: [filters] }
  )

  const products = computed(() => data.value?.data ?? [])
  const pagination = computed(() => data.value?.pagination ?? { page: 1, limit: 24, total: 0, totalPages: 1 })
  const pending = computed(() => status.value === 'pending')

  /** Sorgu parametresini günceller; filtre değişince 1. sayfaya döner */
  function update(changes: Record<string, string | number | boolean | undefined>) {
    const query: Record<string, string> = {}
    for (const [k, v] of Object.entries({ ...route.query, page: undefined, ...changes })) {
      if (v !== undefined && v !== null && v !== '' && v !== false) query[k] = String(v)
    }
    if (query.sort === 'recommended') delete query.sort
    if (query.page === '1') delete query.page
    void router.push({ query })
  }

  function reset() {
    const keep: Record<string, string> = {}
    if (typeof route.query.q === 'string') keep.q = route.query.q
    void router.push({ query: keep })
  }

  const activeFilterCount = computed(() =>
    ['brand', 'minPrice', 'maxPrice', 'inStock'].filter((k) => read(k) !== undefined).length
  )

  return { filters, products, pagination, pending, error, refresh, update, reset, activeFilterCount }
}
