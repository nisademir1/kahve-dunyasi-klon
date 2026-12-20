// Fiyat ve tarih biçimlendirme yardımcıları (auto-import ile her yerde kullanılabilir)

const priceFormatter = new Intl.NumberFormat('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

/** 1250 → "1.250,00 TL" */
export function formatPrice(value: number): string {
  return `${priceFormatter.format(value)} TL`
}

/** ISO tarih → "19 Aralık 2026" */
export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' })
}

export function slugToTitle(slug: string): string {
  return slug.split('-').map((w) => w.charAt(0).toLocaleUpperCase('tr-TR') + w.slice(1)).join(' ')
}

/** Sipariş numarası üretir: KD-20261219-4821 */
export function createOrderId(): string {
  const d = new Date()
  const date = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`
  return `KD-${date}-${Math.floor(1000 + Math.random() * 9000)}`
}

export function randomId(): string {
  return Math.random().toString(36).slice(2, 10)
}
