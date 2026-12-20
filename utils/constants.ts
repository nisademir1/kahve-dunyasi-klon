import type { CheckoutStep, SortOption } from '~/types'

export const FREE_SHIPPING_LIMIT = 1250

export const SORT_OPTIONS: Array<{ value: SortOption; label: string }> = [
  { value: 'recommended', label: 'Önerilen' },
  { value: 'price-asc', label: 'En Düşük Fiyat' },
  { value: 'price-desc', label: 'En Yüksek Fiyat' },
  { value: 'name-asc', label: "A-Z'ye Sırala" },
  { value: 'name-desc', label: "Z-A'ya Sırala" },
  { value: 'newest', label: 'En Yeniler' },
  { value: 'best-seller', label: 'Çok Satanlar' }
]

export const CHECKOUT_STEPS: CheckoutStep[] = [
  { key: 'adres', label: 'Adres', path: '/odeme/adres' },
  { key: 'kargo', label: 'Kargo', path: '/odeme/kargo' },
  { key: 'odeme', label: 'Ödeme', path: '/odeme/odeme-bilgileri' }
]

export const ORDER_STATUS_LABELS: Record<string, string> = {
  hazirlaniyor: 'Hazırlanıyor',
  kargoda: 'Kargoda',
  'teslim-edildi': 'Teslim Edildi',
  iptal: 'İptal Edildi'
}

export const CITIES = ['Adana', 'Ankara', 'Antalya', 'Bursa', 'Eskişehir', 'İstanbul', 'İzmir', 'Kocaeli', 'Konya', 'Trabzon', 'Yalova']
