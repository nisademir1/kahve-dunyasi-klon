// Sayfa meta verisine projeye özgü alanlar eklenir (definePageMeta içinde tip güvenliği için).
declare module '#app' {
  interface PageMeta {
    checkoutStep?: 'adres' | 'kargo' | 'odeme'
  }
}
export {}
