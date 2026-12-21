/*
 * Projedeki tüm ortak tipler (TypeScript strict).
 * Hem Nuxt ön yüzü hem Express API (server-api) bu dosyayı kullanır.
 */

// ---------- Katalog (Express + JSON) ----------

export interface Badge {
  text: string
  /** CSS renk değeri (ör. #6c0733) */
  color: string
}

export interface ProductVariant {
  id: string
  label: string
  /** Varsayılan fiyata eklenecek fark (TL) */
  priceDiff: number
  stock: number
}

export interface Product {
  id: number
  slug: string
  name: string
  shortDescription: string
  description: string
  categorySlug: string
  subcategorySlug: string | null
  brandSlug: string
  price: number
  oldPrice: number | null
  images: string[]
  badges: Badge[]
  variants: ProductVariant[]
  rating: number
  reviewCount: number
  stock: number
  tags: string[]
  campaignSlugs: string[]
  details: ProductDetail[]
  createdAt: string
  salesCount: number
}

export interface ProductDetail {
  label: string
  value: string
}

export interface Category {
  id: number
  slug: string
  name: string
  description: string
  image: string
  /** Kategori sayfasının üstündeki geniş görsel (yalnızca ana kategorilerde) */
  bannerImage?: string
  parentSlug: string | null
  order: number
}

/** Alt kategorileriyle birlikte kategori (menü ve kategori sayfası için) */
export interface CategoryTree extends Category {
  children: Category[]
}

export interface Brand {
  id: number
  slug: string
  name: string
  description: string
  logoText: string
  color: string
}

export interface Campaign {
  id: number
  slug: string
  title: string
  description: string
  image: string
  discountText: string
  startsAt: string
  endsAt: string
  productIds: number[]
}

export interface Banner {
  id: number
  title: string
  subtitle: string
  buttonText: string
  link: string
  image: string
  mobileImage: string
  placement: 'hero' | 'news' | 'promo'
}

export interface BlogPost {
  id: number
  slug: string
  title: string
  category: string
  date: string
  image: string
  paragraphs: string[]
}

export type ShopConcept = 'magaza' | 'atolye' | 'paket' | 'fabrika'

export interface Shop {
  id: number
  name: string
  city: string
  district: string
  address: string
  hours: string
  phone: string
  concept: ShopConcept
}

export interface Workshop {
  id: number
  title: string
  place: string
  district: string
  image: string
  duration: string
  dates: string[]
  price: number
  capacity: number
}

export interface Faq {
  id: number
  topic: string
  question: string
  answer: string
}

export interface ShippingMethod {
  id: string
  name: string
  description: string
  price: number
  freeOver: number | null
  estimatedDays: string
}

export type SortOption = 'recommended' | 'price-asc' | 'price-desc' | 'name-asc' | 'name-desc' | 'newest' | 'best-seller'

/** /api/products sorgu parametreleri */
export interface ProductQuery {
  /** Virgülle ayrılmış ürün id'leri (favoriler için): ids=3,8,15 */
  ids?: string
  category?: string
  subcategory?: string
  brand?: string
  campaign?: string
  q?: string
  minPrice?: number
  maxPrice?: number
  inStock?: boolean
  sort?: SortOption
  page?: number
  limit?: number
}

export interface Pagination {
  page: number
  limit: number
  total: number
  totalPages: number
}

/** API'nin tüm yanıtları bu zarfla döner */
export interface ApiResponse<T> {
  success: boolean
  data: T
  message?: string
}

export interface ApiError {
  success: false
  status: number
  message: string
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  pagination: Pagination
}

export interface SearchSuggestion {
  type: 'product' | 'category' | 'brand'
  label: string
  link: string
}

export interface HomeData {
  heroBanners: Banner[]
  newsBanners: Banner[]
  categories: CategoryTree[]
  newProducts: Product[]
  bestSellers: Product[]
  giftProducts: Product[]
  blogPosts: BlogPost[]
}

// ---------- Kullanıcıya özel veri (Firebase) ----------

export interface User {
  uid: string
  email: string
  firstName: string
  lastName: string
  phone: string
  birthDate: string | null
  createdAt: string
}

export interface CartItem {
  productId: number
  variantId: string | null
  slug: string
  name: string
  image: string
  unitPrice: number
  quantity: number
}

export interface Address {
  id: string
  title: string
  fullName: string
  phone: string
  city: string
  district: string
  line: string
  postalCode: string
  isDefault: boolean
}

export type OrderStatus = 'hazirlaniyor' | 'kargoda' | 'teslim-edildi' | 'iptal'

export interface PaymentSummary {
  method: 'kart' | 'kapida'
  /** Kart numarasının yalnızca son 4 hanesi saklanır (simülasyon) */
  cardLast4: string | null
}

export interface Order {
  id: string
  uid: string
  items: CartItem[]
  address: Address
  shipping: ShippingMethod
  payment: PaymentSummary
  subtotal: number
  shippingFee: number
  total: number
  status: OrderStatus
  createdAt: string
}

export interface Review {
  id: string
  uid: string
  userName: string
  productId: number
  productName: string
  rating: number
  comment: string
  createdAt: string
}

// ---------- Arayüz ----------

export type ToastType = 'success' | 'error' | 'info'

export interface Toast {
  id: number
  type: ToastType
  message: string
}

export type ModalName = 'login' | 'address' | 'quick-view' | null

export type DrawerName = 'cart' | 'menu' | 'filter' | 'search' | null

export interface CheckoutStep {
  key: 'adres' | 'kargo' | 'odeme'
  label: string
  path: string
}

export interface BreadcrumbItem {
  label: string
  to?: string
}
