# AGENTS.md — Yapay zeka ajanı kural dosyası

Bu dosya, projede çalışan kodlama ajanlarının (Claude, Cursor, Copilot vb.) uyması gereken kuralları tanımlar.
Ajan bir değişiklik yapmadan önce bu dosyayı okumalıdır.

## Proje

Kahve ve çikolata mağazası e-ticaret ön yüz klonu (Web Programlama dersi dönem projesi).
Hedef sitenin yerleşimi, renkleri ve akışları örnek alınır; **içeriği kopyalanmaz**.

## Teknoloji yığını

| Katman | Teknoloji |
|---|---|
| Çatı | Nuxt 3 (dosya tabanlı rotalar, layout'lar, auto-import, `routeRules`) |
| Bileşen | Vue 3 Composition API — yalnızca `<script setup lang="ts">` |
| Dil | TypeScript `strict: true`, `noUncheckedIndexedAccess: true` |
| Durum | Pinia (setup store biçimi) — `stores/` |
| Katalog verisi | Express + yerel JSON — `server-api/` (port 3001) |
| Kullanıcı verisi | Firebase Authentication + Cloud Firestore (ayar yoksa localStorage demo modu) |

## Klasör yapısı

```
components/atoms | molecules | organisms   → Atomic Design katmanları
layouts/                                   → Template katmanı (default, auth, checkout, account)
pages/                                     → Page katmanı (rotalar)
stores/  composables/  middleware/  utils/  types/  plugins/
server-api/index.ts                        → Express API
server-api/data/*.json                     → Örnek veri (npm run data ile üretilir)
```

## Atomic Design kuralları (zorunlu)

- **Atom**: Tek sorumluluk. Başka bileşen içe aktarmaz, store/API çağırmaz. (BaseButton, BaseInput, BaseIcon…)
- **Molecule**: Atomlardan oluşur. Yalnızca prop/emit ile çalışır, **store'a erişmez**. (FormField, CartItemRow…)
- **Organism**: Bağımsız arayüz bölümü. Store ve composable kullanabilir. (AppHeader, MiniCart, ProductListing…)
- **Template (layout)**: Veri çekmez; yerleşim ve slot sağlar. (Tek istisna: default layout menü verisini bir kez yükler.)
- **Page**: Veriyi `useApiData` / `useProductList` (useAsyncData) ile çeker, organism'leri birleştirir.
- Bağımlılık yönü yalnızca yukarı doğrudur: atom → molecule → organism → layout → page.

## İsimlendirme

- Bileşenler PascalCase; atomlar `Base` önekiyle başlar (`BaseButton.vue`).
- Bileşenler klasör öneki olmadan auto-import edilir (`<BaseButton>`, `<ProductCard>`).
- Store dosyaları `stores/<ad>.ts`, export adı `use<Ad>Store`.
- Composable'lar `composables/use<Ad>.ts`.
- Rotalar ve görünen metinler Türkçedir (`/kategori/kahve`, `/hesabim/siparislerim`).
- CSS sınıfları BEM benzeri: `.product-card__name`, `.is-active`.

## TypeScript kuralları

- Açık `any` **yasaktır**. Bilinmeyen veri için `unknown` + daraltma kullan.
- Ortak tipler yalnızca `types/index.ts` içinde tanımlanır; API ve ön yüz aynı tipleri kullanır.
- Props `defineProps<{...}>()` ile, olaylar `defineEmits<{...}>()` ile tiplenir.
- API yanıtları `ApiResponse<T>` / `PaginatedResponse<T>` zarfıyla döner.

## Render kuralları

- Render modu `nuxt.config.ts > routeRules` içinde sayfa bazında tanımlanır (SSR / prerender / `ssr: false`).
- SSR sayfalarında kullanıcıya özel durum (sepet adedi, favori kalbi) `<ClientOnly>` içinde çizilir — hidrasyon uyuşmazlığı olmamalı.
- Herkese açık her sayfada `usePageSeo()` (useSeoMeta) çağrılır.
- Veri çeken her sayfada yükleniyor, hata (`ErrorState`) ve boş (`EmptyState`) durumu bulunur.

## Yapılmaması gerekenler

- Hedef sitenin gerçek API'sine istek atma (scraping yasak). Görseller hedef siteden kullanılabilir (öğretim üyesinin 21.12.2026 açıklaması); ürün açıklamaları, blog ve bilgilendirme metinleri özgün yazılır.
- API anahtarlarını, Firebase ayarlarını veya kişisel veriyi koda, commit'e ya da ajan bağlamına koyma — yalnızca `.env`.
- Options API, `json-server`, hazır UI kütüphanesi veya şablon kullanma.
- Kart numarası saklama; ödeme yalnızca simülasyondur (son 4 hane hariç hiçbir kart bilgisi kaydedilmez).
- Test etmeden commit atma; tek seferde devasa commit atma.
- Var olmayan paket/API uydurma — emin değilsen dokümantasyonu kontrol et.

## Doğrulama komutları

```bash
npm run typecheck   # vue-tsc, hata olmamalı
npm run api         # ayrı terminalde
npm run build       # hatasız tamamlanmalı
npm run generate    # hatasız tamamlanmalı (API açıkken)
```
