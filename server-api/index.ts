/*
 * Katalog API'si — Express + yerel JSON dosyaları.
 * Herkese açık katalog verisini (ürün, kategori, marka, kampanya, banner, blog, mağaza, SSS) sunar.
 * Kullanıcıya özel veri (sepet, sipariş, adres, favori, yorum) burada DEĞİL, Firebase'dedir.
 *
 * Çalıştırma: npm run api   →  http://localhost:3001/api
 */
import express, { type NextFunction, type Request, type Response } from 'express'
import cors from 'cors'
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import type {
  ApiError, ApiResponse, Banner, BlogPost, Brand, Campaign, Category, CategoryTree, Faq, HomeData,
  PaginatedResponse, Product, ProductQuery, SearchSuggestion, Shop, ShippingMethod, SortOption, Workshop
} from '../types'

const dataDir = join(dirname(fileURLToPath(import.meta.url)), 'data')
function load<T>(file: string): T {
  return JSON.parse(readFileSync(join(dataDir, file), 'utf-8')) as T
}

const products = load<Product[]>('products.json')
const categories = load<Category[]>('categories.json')
const brands = load<Brand[]>('brands.json')
const campaigns = load<Campaign[]>('campaigns.json')
const banners = load<Banner[]>('banners.json')
const blog = load<BlogPost[]>('blog.json')
const shops = load<Shop[]>('shops.json')
const faqs = load<Faq[]>('faqs.json')
const shippingMethods = load<ShippingMethod[]>('shipping-methods.json')
const workshops = load<Workshop[]>('workshops.json')

const app = express()
const PORT = Number(process.env.API_PORT ?? 3001)

app.use(cors({ origin: process.env.CORS_ORIGIN?.split(',') ?? true }))
app.use(express.json())

// ---------- Yardımcılar ----------

class HttpError extends Error {
  constructor(public status: number, message: string) {
    super(message)
  }
}

function ok<T>(res: Response, data: T): void {
  const body: ApiResponse<T> = { success: true, data }
  res.json(body)
}

const trLower = (s: string): string => s.toLocaleLowerCase('tr-TR')

function str(value: unknown): string | undefined {
  return typeof value === 'string' && value.trim() !== '' ? value.trim() : undefined
}

function num(value: unknown, fallback?: number): number | undefined {
  const s = str(value)
  if (s === undefined) return fallback
  const n = Number(s)
  if (Number.isNaN(n)) throw new HttpError(400, `Geçersiz sayı: ${s}`)
  return n
}

const SORTS: SortOption[] = ['recommended', 'price-asc', 'price-desc', 'name-asc', 'name-desc', 'newest', 'best-seller']

function parseQuery(q: Request['query']): ProductQuery {
  const sort = str(q.sort) as SortOption | undefined
  if (sort && !SORTS.includes(sort)) throw new HttpError(400, `Geçersiz sıralama: ${sort}`)
  const limit = num(q.limit, 24) ?? 24
  if (limit < 1 || limit > 100) throw new HttpError(400, 'limit 1 ile 100 arasında olmalıdır')
  return {
    ids: str(q.ids),
    category: str(q.category),
    subcategory: str(q.subcategory),
    brand: str(q.brand),
    campaign: str(q.campaign),
    q: str(q.q),
    minPrice: num(q.minPrice),
    maxPrice: num(q.maxPrice),
    inStock: str(q.inStock) === 'true',
    sort: sort ?? 'recommended',
    page: Math.max(1, num(q.page, 1) ?? 1),
    limit
  }
}

function matchesText(p: Product, text: string): boolean {
  const t = trLower(text)
  return trLower(p.name).includes(t) || p.tags.some((tag) => tag.includes(t))
}

function filterProducts(query: ProductQuery): Product[] {
  // Bir kategori slug'ı ana kategori ya da alt kategori olabilir
  const ids = query.ids ? query.ids.split(',').map(Number) : null
  return products.filter((p) =>
    (!ids || ids.includes(p.id)) &&
    (!query.category || p.categorySlug === query.category || p.subcategorySlug === query.category) &&
    (!query.subcategory || p.subcategorySlug === query.subcategory) &&
    (!query.brand || query.brand.split(',').includes(p.brandSlug)) &&
    (!query.campaign || p.campaignSlugs.includes(query.campaign)) &&
    (!query.q || matchesText(p, query.q)) &&
    (query.minPrice === undefined || p.price >= query.minPrice) &&
    (query.maxPrice === undefined || p.price <= query.maxPrice) &&
    (!query.inStock || p.stock > 0)
  )
}

function sortProducts(list: Product[], sort: SortOption = 'recommended'): Product[] {
  const copy = [...list]
  const cmp: Record<SortOption, (a: Product, b: Product) => number> = {
    recommended: (a, b) => a.id - b.id,
    'price-asc': (a, b) => a.price - b.price,
    'price-desc': (a, b) => b.price - a.price,
    'name-asc': (a, b) => a.name.localeCompare(b.name, 'tr'),
    'name-desc': (a, b) => b.name.localeCompare(a.name, 'tr'),
    newest: (a, b) => b.createdAt.localeCompare(a.createdAt),
    'best-seller': (a, b) => b.salesCount - a.salesCount
  }
  return copy.sort(cmp[sort])
}

function paginate(res: Response, list: Product[], query: ProductQuery): void {
  const page = query.page ?? 1
  const limit = query.limit ?? 24
  const total = list.length
  const body: PaginatedResponse<Product> = {
    success: true,
    data: list.slice((page - 1) * limit, page * limit),
    pagination: { page, limit, total, totalPages: Math.max(1, Math.ceil(total / limit)) }
  }
  res.json(body)
}

function categoryTree(): CategoryTree[] {
  return categories
    .filter((c) => c.parentSlug === null)
    .sort((a, b) => a.order - b.order)
    .map((c) => ({ ...c, children: categories.filter((s) => s.parentSlug === c.slug).sort((a, b) => a.order - b.order) }))
}

function findOr404<T>(item: T | undefined, what: string): T {
  if (!item) throw new HttpError(404, `${what} bulunamadı`)
  return item
}

// ---------- Uç noktalar ----------
const api = express.Router()

// 1) Ürün listesi — filtre, sıralama, sayfalama
api.get('/products', (req, res) => {
  const query = parseQuery(req.query)
  paginate(res, sortProducts(filterProducts(query), query.sort), query)
})

// 2) Ürün detay (slug)
api.get('/products/:slug', (req, res) => {
  ok(res, findOr404(products.find((p) => p.slug === req.params.slug), 'Ürün'))
})

// 3) Benzer ürünler
api.get('/products/:slug/related', (req, res) => {
  const product = findOr404(products.find((p) => p.slug === req.params.slug), 'Ürün')
  const related = products
    .filter((p) => p.id !== product.id && p.subcategorySlug === product.subcategorySlug)
    .concat(products.filter((p) => p.id !== product.id && p.categorySlug === product.categorySlug && p.subcategorySlug !== product.subcategorySlug))
    .slice(0, 8)
  ok(res, related)
})

// 4) Kategori ağacı
api.get('/categories', (_req, res) => ok(res, categoryTree()))

// 5) Kategori detay (alt kategorileriyle)
api.get('/categories/:slug', (req, res) => {
  const category = findOr404(categories.find((c) => c.slug === req.params.slug), 'Kategori')
  const tree: CategoryTree = { ...category, children: categories.filter((c) => c.parentSlug === category.slug) }
  ok(res, tree)
})

// 6) Markalar
api.get('/brands', (_req, res) => ok(res, brands))

// 7) Marka detay
api.get('/brands/:slug', (req, res) => {
  ok(res, findOr404(brands.find((b) => b.slug === req.params.slug), 'Marka'))
})

// 8) Kampanyalar
api.get('/campaigns', (_req, res) => ok(res, campaigns))

// 9) Kampanya detay
api.get('/campaigns/:slug', (req, res) => {
  ok(res, findOr404(campaigns.find((c) => c.slug === req.params.slug), 'Kampanya'))
})

// 10) Bannerlar (?placement=hero|news|promo)
api.get('/banners', (req, res) => {
  const placement = str(req.query.placement)
  ok(res, placement ? banners.filter((b) => b.placement === placement) : banners)
})

// 11) Arama — ürünlerde metin araması, sayfalı ve sıralanabilir
api.get('/search', (req, res) => {
  const query = parseQuery(req.query)
  if (!query.q) throw new HttpError(400, 'q (arama metni) zorunludur')
  paginate(res, sortProducts(filterProducts(query), query.sort), query)
})

// 12) Arama önerileri (otomatik tamamlama)
api.get('/search/suggestions', (req, res) => {
  const q = str(req.query.q)
  if (!q || q.length < 2) return ok<SearchSuggestion[]>(res, [])
  const t = trLower(q)
  const suggestions: SearchSuggestion[] = [
    ...categories.filter((c) => trLower(c.name).includes(t)).slice(0, 3).map((c): SearchSuggestion => ({
      type: 'category', label: c.name,
      link: c.parentSlug ? `/kategori/${c.parentSlug}/${c.slug}` : `/kategori/${c.slug}`
    })),
    ...brands.filter((b) => trLower(b.name).includes(t)).slice(0, 2).map((b): SearchSuggestion => ({ type: 'brand', label: b.name, link: `/marka/${b.slug}` })),
    ...products.filter((p) => matchesText(p, q)).slice(0, 5).map((p): SearchSuggestion => ({ type: 'product', label: p.name, link: `/urun/${p.slug}` }))
  ]
  ok(res, suggestions)
})

// 13) Ana sayfa verisi (tek istekte)
api.get('/home', (_req, res) => {
  const data: HomeData = {
    heroBanners: banners.filter((b) => b.placement === 'hero'),
    newsBanners: banners.filter((b) => b.placement === 'news'),
    categories: categoryTree(),
    newProducts: sortProducts(products, 'newest').slice(0, 10),
    bestSellers: sortProducts(products, 'best-seller').slice(0, 10),
    giftProducts: products.filter((p) => p.categorySlug === 'hediye-gonder').slice(0, 10),
    blogPosts: [...blog].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5)
  }
  ok(res, data)
})

// 14) Blog listesi (?category=)
api.get('/blog', (req, res) => {
  const category = str(req.query.category)
  const list = [...blog].sort((a, b) => b.date.localeCompare(a.date))
  ok(res, category ? list.filter((p) => p.category === category) : list)
})

// 15) Blog yazısı
api.get('/blog/:slug', (req, res) => {
  ok(res, findOr404(blog.find((p) => p.slug === req.params.slug), 'Blog yazısı'))
})

// 16) Mağazalar (?city=&district=&concept=&q=)
api.get('/shops', (req, res) => {
  const city = str(req.query.city)
  const district = str(req.query.district)
  const concepts = str(req.query.concept)?.split(',')
  const q = str(req.query.q)
  ok(res, shops.filter((s) =>
    (!city || s.city === city) &&
    (!district || s.district === district) &&
    (!concepts || concepts.includes(s.concept)) &&
    (!q || trLower(`${s.name} ${s.district} ${s.address}`).includes(trLower(q)))
  ))
})

// 17) SSS
api.get('/faqs', (_req, res) => ok(res, faqs))

// 18) Kargo seçenekleri
api.get('/shipping-methods', (_req, res) => ok(res, shippingMethods))

// 19) Atölyeler (?district=)
api.get('/workshops', (req, res) => {
  const district = str(req.query.district)
  ok(res, district ? workshops.filter((w) => w.district === district) : workshops)
})

app.use('/api', api)

// Bilinmeyen adresler: tutarlı 404 yanıtı
app.use((req, res) => {
  const body: ApiError = { success: false, status: 404, message: `Uç nokta bulunamadı: ${req.method} ${req.path}` }
  res.status(404).json(body)
})

// Merkezi hata yakalayıcı
app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
  const status = err instanceof HttpError ? err.status : 500
  const message = err instanceof Error ? err.message : 'Sunucu hatası'
  const body: ApiError = { success: false, status, message: status === 500 ? 'Sunucu hatası' : message }
  if (status === 500) console.error(err)
  res.status(status).json(body)
})

app.listen(PORT, () => {
  console.log(`Katalog API çalışıyor: http://localhost:${PORT}/api`)
})
