# Kahve Dünyası Ön Yüz Klonu — Nuxt 3

Web Programlama dersi dönem projesi: bir kahve ve çikolata e-ticaret sitesinin ön yüzünün
**Nuxt 3 · Vue 3 · TypeScript · Pinia · SSR/SSG · Express · Firebase · Atomic Design** ile yeniden geliştirilmesi.

> Proje yalnızca eğitim amaçlıdır; yayımlanmaz ve ticari kullanılmaz. Öğretim üyesinin 21.12.2026
> tarihli açıklaması üzerine **görseller hedef siteden alınmıştır** (logo, ürün fotoğrafları, kategori,
> ana sayfa, blog ve Hakkımızda görselleri). Görseller Kahve Dünyası'nın sunucusundan yüklenir, bu yüzden
> projeyi çalıştırırken internet bağlantısı gerekir; bir görsel açılmazsa yerine gri kutu gösterilir.
> Ürün adları ve fiyatları görsellerle eşleşmesi için sitedeki katalogdan derlenmiştir; ürün açıklamaları,
> blog yazıları, SSS ve bilgilendirme metinleri proje için yazılmış özgün metinlerdir.

## Hedef site

- **Site:** kahvedunyasi.com
- **Seçim gerekçesi:** Kahve Dünyası; kategori ve alt kategori listeleri, ürün detayı, sepet ve çok adımlı ödeme akışının yanında Hikayemiz, Atölye, Mağazalar, Blog, SSS ve kurumsal sayfalar gibi 15'ten fazla farklı sayfa içerdiği için seçildi. Mini sepet, mobil menü, arama paneli gibi pencereleri ve mobil uyumlu tasarımı da projede istenen bileşen çeşitliliğini karşılıyor.

## Kurulum ve çalıştırma

Gereksinim: Node.js 20+

```bash
npm install
cp .env.example .env        # Windows: copy .env.example .env
npm run api                 # 1. terminal: Express katalog API'si → http://localhost:3001/api
npm run dev                 # 2. terminal: Nuxt → http://localhost:3000
```

Diğer komutlar:

| Komut | Açıklama |
|---|---|
| `npm run build` | Üretim derlemesi (SSR + SSG + CSR karma) |
| `npm run preview` | Derlemeyi yerelde çalıştırır |
| `npm run generate` | Statik çıktı (API açıkken çalıştırın) |
| `npm run typecheck` | TypeScript kontrolü (vue-tsc) |
| `npm run data` | `server-api/data/*.json` dosyalarını `server-api/scripts/real-catalog.json` katalog listesinden yeniden üretir |

### Firebase

1. Firebase konsolunda proje oluşturun, **Authentication > E-posta/Şifre** yöntemini açın, **Firestore Database** oluşturun.
2. Proje ayarlarındaki web uygulaması bilgilerini `.env` dosyasına yazın.
3. `firestore.rules` içeriğini Firestore > Kurallar sekmesine yapıştırın.

`.env` boş bırakılırsa proje **demo modunda** çalışır: üyelik, sepet, sipariş, adres ve yorumlar tarayıcının
localStorage'ında tutulur. Böylece proje Firebase ayarı olmadan da `npm install` sonrası çalışır.

Test kullanıcısı: Firebase'de `test@ornek.com / sifre123` hesabını oluşturup bir sipariş verin _(oluşturduktan sonra bu satırı güncelleyin)_.

## Proje geçmişi

Proje önce Vue 3 + Vite ile hedef sitenin tasarımı birebir örnek alınarak geliştirildi. Gereksinim belgesi
yayımlandıktan sonra bu sürümün bileşen tasarımları (header, menüler, ürün kartı, kategori ve ürün sayfaları,
sepet, Hikayemiz, Atölye, SSS, Mağazalar, Blog, giriş ekranı, footer) Nuxt 3 + TypeScript yapısına taşındı;
gerçek site görselleri, logo, ürün verisi ve metinleri kaldırılıp özgün içerik ve yer tutucularla değiştirildi.
Öğretim üyesi 21.12.2026'da sitedeki görsellerin kullanılması gerektiğini açıkladı; bunun üzerine logo, ürün,
kategori, ana sayfa, blog, atölye ve Hakkımızda görselleri hedef sitedeki görsellerle değiştirildi ve ürün listesi
sitedeki katalogdan derlenen 149 ürünle yenilendi.

## Klasör yapısı

```
.
├── components/
│   ├── atoms/        (16) BaseButton, BaseInput, BaseIcon, BaseRating, BasePrice, BaseSpinner…
│   ├── molecules/    (22) FormField, SearchBar, QuantitySelector, CartItemRow, BreadcrumbNav, ModalShell…
│   └── organisms/    (37) AppHeader, AppFooter, MiniCart, FilterPanel, ProductListing, CheckoutSummary…
├── layouts/          (4)  default, auth, checkout, account   ← Template katmanı
├── pages/            (43) rotalar                             ← Page katmanı
├── stores/           (6)  auth, cart, favorites, catalog, ui, checkout
├── composables/      (12) useApi, useProductList, useCart, useFormValidation, useDebounce, useToast…
├── middleware/       (4)  auth, guest, cart-not-empty, checkout-step
├── types/            ortak tipler (API ve ön yüz aynı tipleri kullanır)
├── utils/            biçimlendirme, sabitler, doğrulama kuralları
├── plugins/          firebase.client.ts, session.client.ts
├── server-api/       Express uygulaması + data/*.json + scripts/generate-data.ts
├── public/img/       logo ve görseli olmayan alanlar için SVG çizimler
├── docs/KOD-HARITASI.md  store, composable, bileşen → kullanıldığı sayfa/layout eşlemesi
├── firestore.rules   Firestore güvenlik kuralları
├── nuxt.config.ts    routeRules, runtimeConfig
├── AGENTS.md         yapay zeka ajanı kuralları
└── AI-LOG.md         yapay zeka kullanım günlüğü
```

## Sayfa – render modu tablosu

| Sayfa | Rota | Mod | Gerekçe |
|---|---|---|---|
| Ana sayfa | `/` | SSR | SEO ve ilk yükleme hızı; kampanya/ürün içeriği sık değişir |
| Kategori | `/kategori/[slug]` | SSR | Ürün listesi arama motorlarında görünmeli |
| Alt kategori | `/kategori/[slug]/[sub]` | SSR | 〃 |
| Ürün detay | `/urun/[slug]` | SSR | Ürün SEO'su, Open Graph ve schema.org verisi |
| Arama | `/arama?q=` | SSR | Paylaşılabilir arama sonuçları |
| Markalar / Marka | `/marka`, `/marka/[slug]` | SSR | 〃 |
| Kampanyalar / Kampanya | `/kampanya`, `/kampanya/[slug]` | SSR | Kampanya içeriği sık değişir |
| Blog / Yazı | `/blog`, `/blog/[slug]` | SSR | İçerik SEO'su |
| Mağazalar | `/magazalar` | SSR | Yerel arama için |
| Hikayemiz (Hakkımızda) | `/hikayemiz` | SSG | İçerik nadiren değişir; build sırasında HTML üretilir |
| Atölye | `/atolye` | SSG | Atölye listesi build sırasında API'den alınır |
| Kurumsal Hediyeler | `/kurumsal-hediyeler` | SSG | Tanıtım + teklif formu |
| Franchise / Kariyer / Üretim / Kurumsal Çözümler | `/franchise`, `/kariyer`, `/uretim`, `/kurumsal-cozumler` | SSG | Kurumsal bilgi sayfaları |
| SSS | `/sss` | SSG | 〃 (sorular build sırasında API'den alınır) |
| İletişim | `/iletisim` | SSG | 〃 |
| Gizlilik Politikası | `/gizlilik-politikasi` | SSG | 〃 |
| İade ve Değişim | `/iade-ve-degisim` | SSG | 〃 |
| Kullanım Koşulları | `/kullanim-kosullari` | SSG | 〃 |
| Sepet | `/sepet` | CSR | Kullanıcıya özel, SEO gerekmez |
| Siparişini Sorgula | `/siparis-sorgula` | CSR | Sipariş numarasıyla Firestore sorgusu |
| Ödeme (3 adım) | `/odeme/adres`, `/odeme/kargo`, `/odeme/odeme-bilgileri` | CSR | Giriş gerektirir |
| Sipariş onayı | `/siparis-onay/[id]` | CSR | 〃 |
| Hesabım (profil, siparişler, sipariş detayı, adresler, favoriler, yorumlar) | `/hesabim/**` | CSR | 〃 |
| Favoriler (misafir) | `/favoriler` | CSR | Kullanıcıya özel |
| Giriş / Kayıt / Şifre sıfırlama | `/giris`, `/kayit`, `/sifremi-unuttum` | CSR | Oturuma bağlı yönlendirme |
| 404 / Genel hata | `error.vue` | — | Nuxt hata sayfası (iki görünüm) |

Dağılım: **SSR 14 · SSG 13 · CSR 16+**. Kullanıcıya özel parçalar (sepet adedi, favori kalbi) SSR sayfalarında
`<ClientOnly>` içinde çizilir; böylece hidrasyon uyuşmazlığı oluşmaz.

## Pencereler (modal / çekmece)

Mini sepet çekmecesi · Mobil menü · Arama paneli (öneriler, son aramalar) · Filtre paneli (mobil) ·
Adres ekle/düzenle penceresi · Giriş modalı · Hızlı ürün önizleme · Toast bildirimleri · Çerez bildirimi

## Veri katmanı

**Express API** (`server-api/index.ts`, port 3001) — 19 GET ucu:

| Uç | Açıklama |
|---|---|
| `GET /api/products` | Liste — `category, subcategory, brand, campaign, q, minPrice, maxPrice, inStock, ids, sort, page, limit` |
| `GET /api/products/:slug` | Ürün detay |
| `GET /api/products/:slug/related` | Benzer ürünler |
| `GET /api/categories` · `/:slug` | Kategori ağacı / detay |
| `GET /api/brands` · `/:slug` | Markalar / detay |
| `GET /api/campaigns` · `/:slug` | Kampanyalar / detay |
| `GET /api/banners?placement=` | Bannerlar |
| `GET /api/search` | Arama (filtre + sıralama + sayfalama) |
| `GET /api/search/suggestions?q=` | Otomatik tamamlama önerileri |
| `GET /api/home` | Ana sayfa verisi |
| `GET /api/blog` · `/:slug` | Blog |
| `GET /api/shops?city=&district=&concept=&q=` | Mağazalar |
| `GET /api/workshops` | Atölyeler |
| `GET /api/faqs` | SSS |
| `GET /api/shipping-methods` | Kargo seçenekleri |

Hatalar tutarlı biçimde döner: `{ "success": false, "status": 404, "message": "Ürün bulunamadı" }`.

**Firebase** — Authentication (e-posta/şifre) ve Firestore koleksiyonları:
`users`, `carts`, `favorites`, `addresses`, `orders`, `reviews` (kurallar: `firestore.rules`).

## Bilinen eksikler

- Ödeme, kargo ve stok gerçek değildir (simülasyon). Kart bilgisi saklanmaz.
- Demo modunda şifre sıfırlama e-postası gönderilmez.
- `npm run generate` çıktısında SSR sayfaları statik HTML olarak üretilmez (yalnızca SSG sayfaları); bu sayfalar `200.html` üzerinden tarayıcıda çizilir. Karma render için `npm run build` kullanılmalıdır.
- Google ile giriş eklenmedi.
- Gerçek site SMS ile giriş yapıyor; bu projede Firebase e-posta/şifre girişi kullanıldı (giriş sayfasının görünümü hedef siteye benzetildi).
- Görseller hedef sitenin sunucusundan yüklendiği için internet bağlantısı gerekir; site görsel adreslerini değiştirirse o görseller gri kutu olarak görünür.
- "Filtrele" butonu hedef sitede yok; gereksinimdeki mobil filtre paneli için yalnızca mobilde gösteriliyor.
- İngilizce dil seçeneği ve mobil uygulama indirme bağlantıları çalışmıyor (yalnızca görünüm).
- Mağazalar sayfasındaki harita için internet bağlantısı gerekir.
