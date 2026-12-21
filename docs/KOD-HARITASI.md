# Kod Haritası

Bu dosya videoda ve savunmada kodu gösterirken kullanılmak üzere hazırlandı: her Pinia store’u, composable’ı, middleware’i ve bileşeni ne işe yarıyor ve **hangi sayfa, layout ya da bileşende kullanılıyor**. (Kullanım yerleri kaynak koddan otomatik çıkarıldı.)

## Pinia store’ları (`stores/`)

| Store | Ne tutar | Kullanıldığı yerler |
|---|---|---|
| `useAuthStore` (`stores/auth.ts`) | Kimlik doğrulama durumu. | `organisms/AccountSidebar`, `organisms/AddressForm`, `organisms/AppHeader`, `organisms/LoginForm`, `organisms/MobileMenu`, `organisms/ProductReviews`, `composables/useAddresses`, `composables/useOrders`, `composables/useReviews`, `middleware/auth`, `middleware/cart-not-empty`, `middleware/guest`, `pages/favoriler`, `pages/hesabim/index`, `pages/kayit`, `pages/sifremi-unuttum`, `pages/siparis-sorgula`, `plugins/session.client`, `stores/checkout` |
| `useCartStore` (`stores/cart.ts`) | Sepet durumu. | `organisms/AppHeader`, `organisms/CartSummary`, `organisms/CheckoutSummary`, `organisms/MiniCart`, `organisms/MobileMenu`, `organisms/ProductCard`, `composables/useCart`, `middleware/cart-not-empty`, `pages/odeme/kargo`, `pages/sepet`, `plugins/session.client`, `stores/checkout` |
| `useCatalogStore` (`stores/catalog.ts`) | Katalog durumu: kategori ağacı ve markalar (Express API'den bir kez çekilip saklanır). | `organisms/AppFooter`, `organisms/AppHeader`, `organisms/FilterPanel`, `organisms/MobileMenu`, `layouts/default`, `pages/kategori/[slug]/[sub]`, `pages/kategori/[slug]/index`, `pages/urun/[slug]` |
| `useCheckoutStore` (`stores/checkout.ts`) | Ödeme akışı durumu: seçilen adres, kargo yöntemi ve ödeme yöntemi. | `middleware/checkout-step`, `pages/odeme/adres`, `pages/odeme/kargo`, `pages/odeme/odeme-bilgileri` |
| `useFavoritesStore` (`stores/favorites.ts`) | Favoriler: ürün id listesi. Misafirde localStorage, girişte Firestore favorites/{uid}. | `organisms/FavoritesList`, `organisms/ProductCard`, `organisms/ProductGallery`, `plugins/session.client` |
| `useUiStore` (`stores/ui.ts`) | Arayüz durumu: açık çekmece (drawer), açık modal, hızlı önizleme ürünü ve toast bildirimleri. | `organisms/AddressFormModal`, `organisms/AppHeader`, `organisms/LoginModal`, `organisms/MiniCart`, `organisms/MobileMenu`, `organisms/ProductCard`, `organisms/ProductListing`, `organisms/ProductReviews`, `organisms/QuickViewModal`, `organisms/SearchPanel`, `organisms/ToastStack`, `composables/useCart`, `composables/useToast`, `pages/hesabim/adreslerim`, `pages/odeme/adres`, `pages/siparis-sorgula` |

## Composable’lar (`composables/`)

| Composable | Kullanıldığı yerler |
|---|---|
| `useAddresses` (`composables/useAddresses.ts`) | `organisms/AddressForm`, `organisms/AddressFormModal`, `pages/hesabim/adreslerim`, `pages/odeme/adres` |
| `useApi` (`composables/useApi.ts`) | `organisms/FavoritesList`, `organisms/QuickViewModal`, `organisms/SearchPanel`, `composables/useProductList`, `pages/kategori/[slug]/index`, `stores/catalog` |
| `useApiData` (`composables/useApi.ts`) | `pages/atolye`, `pages/blog/[slug]`, `pages/blog/index`, `pages/index`, `pages/kampanya/[slug]`, `pages/kampanya/index`, `pages/kategori/[slug]/[sub]`, `pages/kategori/[slug]/index`, `pages/magazalar`, `pages/marka/[slug]`, `pages/marka/index`, `pages/odeme/kargo`, `pages/sss`, `pages/urun/[slug]` |
| `useCart` (`composables/useCart.ts`) | `organisms/ProductCard`, `organisms/ProductInfo` |
| `useDebounce` (`composables/useDebounce.ts`) | `organisms/SearchPanel` |
| `useFirebase` (`composables/useFirebase.ts`) | `composables/useRepository`, `stores/auth` |
| `useFormValidation` (`composables/useFormValidation.ts`) | `organisms/AddressForm`, `organisms/CorporateGiftForm`, `organisms/LoginForm`, `organisms/ProductReviews`, `pages/hesabim/index`, `pages/iletisim`, `pages/kayit`, `pages/odeme/odeme-bilgileri`, `pages/sifremi-unuttum` |
| `useOrders` (`composables/useOrders.ts`) | `pages/hesabim/siparislerim/[id]`, `pages/hesabim/siparislerim/index`, `pages/siparis-onay/[id]`, `pages/siparis-sorgula` |
| `usePageSeo` (`composables/usePageSeo.ts`) | `pages/arama`, `pages/atolye`, `pages/blog/[slug]`, `pages/blog/index`, `pages/franchise`, `pages/gizlilik-politikasi`, `pages/hikayemiz`, `pages/iade-ve-degisim`, `pages/iletisim`, `pages/index`, `pages/kampanya/[slug]`, `pages/kampanya/index`, `pages/kariyer`, `pages/kategori/[slug]/[sub]`, `pages/kategori/[slug]/index`, `pages/kullanim-kosullari`, `pages/kurumsal-cozumler`, `pages/kurumsal-hediyeler`, `pages/magazalar`, `pages/marka/[slug]`, `pages/marka/index`, `pages/sss`, `pages/uretim`, `pages/urun/[slug]` |
| `useProductList` (`composables/useProductList.ts`) | `pages/arama`, `pages/kampanya/[slug]`, `pages/kategori/[slug]/[sub]`, `pages/kategori/[slug]/index`, `pages/marka/[slug]` |
| `useRepository` (`composables/useRepository.ts`) | `composables/useAddresses`, `composables/useOrders`, `composables/useReviews`, `stores/auth`, `stores/cart`, `stores/checkout`, `stores/favorites` |
| `useReviews` (`composables/useReviews.ts`) | `organisms/ProductReviews`, `pages/hesabim/yorumlarim` |
| `useToast` (`composables/useToast.ts`) | `organisms/AccountSidebar`, `organisms/AddressForm`, `organisms/AppHeader`, `organisms/CorporateGiftForm`, `organisms/LoginForm`, `organisms/MobileMenu`, `organisms/ProductCard`, `organisms/ProductGallery`, `organisms/ProductReviews`, `composables/useCart`, `middleware/cart-not-empty`, `pages/atolye`, `pages/blog/[slug]`, `pages/hesabim/adreslerim`, `pages/hesabim/index`, `pages/hesabim/yorumlarim`, `pages/iletisim`, `pages/kayit`, `pages/odeme/odeme-bilgileri`, `pages/sepet` |

## Route middleware (`middleware/`)

| Middleware | Ne yapar | Kullanıldığı sayfalar |
|---|---|---|
| `auth` | Giriş zorunlu sayfalar: oturum yoksa giriş sayfasına yönlendirir, dönüş adresini saklar. | `pages/hesabim`, `pages/odeme`, `pages/siparis-onay/[id]` |
| `cart-not-empty` | Ödeme adımları sepet boşken açılamaz. | `pages/odeme` |
| `checkout-step` | Ödeme adımları sırayla ilerler: adres seçilmeden kargoya, kargo seçilmeden ödemeye geçilemez. | `pages/odeme/adres`, `pages/odeme/kargo`, `pages/odeme/odeme-bilgileri` |
| `guest` | Yalnızca misafirlerin göreceği sayfalar (giriş, kayıt, şifre sıfırlama): girişliyse yönlendirir. | `pages/giris`, `pages/kayit`, `pages/sifremi-unuttum` |

## Layout’lar / template’ler (`layouts/`)

| Layout | Kullanan sayfalar |
|---|---|
| `account` | `pages/hesabim` |
| `auth` | `pages/giris`, `pages/kayit`, `pages/sifremi-unuttum`, `pages/siparis-sorgula` |
| `checkout` | `pages/odeme` |
| `default` | Diğer tüm sayfalar (layout belirtilmeyen) |

## Atom bileşenleri (`components/atoms/`)

| Bileşen | Ne işe yarar | Kullanıldığı yerler |
|---|---|---|
| `BaseBadge` | ürün kartındaki "Yeni", "İndirim" gibi etiketler ve sayaç rozetleri | `molecules/AddressCard` |
| `BaseButton` | tüm butonlar ve buton görünümlü bağlantılar. | `molecules/EmptyState`, `molecules/ErrorState`, `molecules/PriceRange`, `organisms/AddressForm`, `organisms/CartSummary`, `organisms/CheckoutSummary`, `organisms/CookieBanner`, `organisms/CorporateGiftForm`, `organisms/FilterPanel`, `organisms/LoginForm`, `organisms/LoginModal`, `organisms/MiniCart`, `organisms/ProductCard`, `organisms/ProductInfo`, `organisms/ProductListing`, `organisms/ProductReviews`, `organisms/SearchPanel`, `error`, `pages/hesabim/adreslerim`, `pages/hesabim/index`, `pages/iletisim`, `pages/kayit`, `pages/odeme/adres`, `pages/sepet`, `pages/sifremi-unuttum`, `pages/siparis-onay/[id]`, `pages/siparis-sorgula` |
| `BaseCheckbox` | onay kutusu (etiket içeriği slot ile verilir) | `organisms/AddressForm`, `organisms/CorporateGiftForm`, `organisms/FilterPanel`, `pages/kayit`, `pages/magazalar`, `pages/odeme/odeme-bilgileri` |
| `BaseDivider` | yatay ayırıcı çizgi; ortasına metin konabilir ("veya") | `organisms/LoginModal` |
| `BaseHeading` | sayfa ve bölüm başlıkları (seviye ve görünüm ayrı ayrı seçilir) | `organisms/StaticPage`, `error`, `pages/favoriler`, `pages/hesabim/adreslerim`, `pages/hesabim/favorilerim`, `pages/hesabim/index`, `pages/hesabim/siparislerim/[id]`, `pages/hesabim/siparislerim/index`, `pages/hesabim/yorumlarim`, `pages/kampanya/[slug]`, `pages/kampanya/index`, `pages/marka/[slug]`, `pages/marka/index`, `pages/odeme/adres`, `pages/odeme/kargo`, `pages/odeme/odeme-bilgileri`, `pages/siparis-onay/[id]` |
| `BaseIcon` | projedeki tüm ikonlar tek bileşenden adla çağrılır: <BaseIcon name="search" /> | `molecules/AccordionItem`, `molecules/AddressCard`, `molecules/CartItemRow`, `molecules/CategoryChips`, `molecules/DrawerShell`, `molecules/EmptyState`, `molecules/ErrorState`, `molecules/ModalShell`, `molecules/OrderCard`, `molecules/PaginationNav`, `molecules/PaymentIcons`, `molecules/QuantitySelector`, `molecules/SearchBar`, `molecules/SortDropdown`, `molecules/StepIndicator`, `organisms/AccountSidebar`, `organisms/AnnouncementBar`, `organisms/AppFooter`, `organisms/AppHeader`, `organisms/AppPromo`, `organisms/CartSummary`, `organisms/ContentSections`, `organisms/CookieBanner`, `organisms/CorporateGiftForm`, `organisms/HeroCarousel`, `organisms/InstagramFeed`, `organisms/LoginForm`, `organisms/MiniCart`, `organisms/MobileMenu`, `organisms/ProductCard`, `organisms/ProductGallery`, `organisms/ProductInfo`, `organisms/ProductListing`, `organisms/SearchPanel`, `organisms/SliderSection`, `organisms/ToastStack`, `layouts/checkout`, `pages/atolye`, `pages/blog/index`, `pages/giris`, `pages/hesabim/adreslerim`, `pages/hikayemiz`, `pages/iletisim`, `pages/kayit`, `pages/odeme/adres`, `pages/odeme/kargo`, `pages/odeme/odeme-bilgileri`, `pages/sepet`, `pages/sifremi-unuttum`, `pages/siparis-onay/[id]`, `pages/siparis-sorgula` |
| `BaseImage` | tembel yüklenen görsel; yüklenemezse gri yer tutucu gösterir | `molecules/CartItemRow`, `molecules/OrderCard`, `organisms/ProductCard`, `organisms/ProductGallery`, `organisms/SearchPanel` |
| `BaseInput` | tek satırlık metin kutusu. v-model ile kullanılır. | `molecules/PriceRange`, `organisms/AddressForm`, `organisms/CorporateGiftForm`, `organisms/LoginForm`, `pages/hesabim/index`, `pages/iletisim`, `pages/kayit`, `pages/odeme/odeme-bilgileri`, `pages/sifremi-unuttum`, `pages/siparis-sorgula` |
| `BaseLogo` | hedef sitenin logosu (hocanın 21.12.2026 açıklaması üzerine sitedeki görseller kullanılır) | `organisms/AppHeader`, `organisms/MobileMenu`, `layouts/auth`, `layouts/checkout`, `pages/atolye` |
| `BasePrice` | tek bir fiyatı "1.250,00 TL" biçiminde gösterir | `molecules/OrderCard`, `organisms/CheckoutSummary`, `organisms/ProductCard`, `pages/hesabim/siparislerim/[id]`, `pages/odeme/kargo`, `pages/siparis-onay/[id]` |
| `BaseRadio` | tek seçimli seçenek (kargo, ödeme yöntemi) | `pages/odeme/kargo`, `pages/odeme/odeme-bilgileri` |
| `BaseRating` | 5 yıldızlı puan gösterimi. `interactive` ise tıklanarak puan seçilir (v-model). | `molecules/ReviewItem`, `organisms/ProductReviews` |
| `BaseSelect` | açılır seçim kutusu | `organisms/AddressForm`, `pages/iletisim`, `pages/magazalar`, `pages/sss` |
| `BaseSkeleton` | veri yüklenirken içeriğin yerini tutan gri, yanıp sönen kutu | `organisms/ProductGrid`, `organisms/ProductReviews`, `pages/blog/index`, `pages/hesabim/adreslerim`, `pages/hesabim/siparislerim/[id]`, `pages/hesabim/siparislerim/index`, `pages/hesabim/yorumlarim`, `pages/index`, `pages/kampanya/index`, `pages/marka/index`, `pages/odeme/adres`, `pages/odeme/kargo` |
| `BaseSpinner` | yükleniyor göstergesi | `organisms/QuickViewModal`, `organisms/SearchPanel`, `pages/sepet`, `pages/siparis-onay/[id]` |
| `BaseTextarea` | çok satırlı metin alanı | `organisms/AddressForm`, `organisms/CorporateGiftForm`, `organisms/ProductReviews`, `pages/iletisim` |

## Molecule bileşenleri (`components/molecules/`)

| Bileşen | Ne işe yarar | Kullanıldığı yerler |
|---|---|---|
| `AccordionItem` | başlığa tıklanınca açılan/kapanan içerik (SSS, ürün sekmeleri, mobil footer) | `pages/hikayemiz` |
| `AddressCard` | kayıtlı adres kartı; seçilebilir (ödeme) veya düzenlenebilir (hesabım) | `pages/hesabim/adreslerim`, `pages/odeme/adres` |
| `BlogCard` | blog yazısı kartı: görsel, kategori etiketi + tarih, başlık (hedef sitedeki blog kartı) | `organisms/BlogSection`, `pages/blog/[slug]`, `pages/blog/index` |
| `BreadcrumbNav` | sayfa yolu (Anasayfa / Kahve / Türk Kahvesi); `light` ile koyu görsel üzerinde beyaz | `organisms/InfoHero`, `organisms/StaticPage`, `pages/atolye`, `pages/blog/[slug]`, `pages/blog/index`, `pages/favoriler`, `pages/hikayemiz`, `pages/kampanya/[slug]`, `pages/kampanya/index`, `pages/kategori/[slug]/[sub]`, `pages/kategori/[slug]/index`, `pages/kurumsal-hediyeler`, `pages/magazalar`, `pages/marka/[slug]`, `pages/marka/index`, `pages/sepet`, `pages/sss`, `pages/urun/[slug]` |
| `CartItemRow` | sepet satırı (hedef sitedeki tasarım): çerçeveli görsel, ürün adı, fiyat | `organisms/MiniCart`, `pages/hesabim/siparislerim/[id]`, `pages/sepet` |
| `CategoryCard` | ana sayfadaki çerçeveli kategori kartı: başlık, "İncele" butonu ve sağ altta görsel | `organisms/CategoryShowcase` |
| `CategoryChips` | alt kategori butonları (masaüstü) ve "Kategoriler" açılır listesi (mobil) | `organisms/ProductListing` |
| `DrawerShell` | yandan açılan çekmece kabuğu (mini sepet, mobil menü, mobil filtre) | `organisms/ProductListing` |
| `EmptyState` | "Sonuç bulunamadı", "Sepetiniz boş" gibi boş durum ekranı | `organisms/FavoritesList`, `organisms/ProductListing`, `pages/blog/index`, `pages/hesabim/adreslerim`, `pages/hesabim/siparislerim/[id]`, `pages/hesabim/siparislerim/index`, `pages/hesabim/yorumlarim`, `pages/kampanya/index`, `pages/odeme/adres`, `pages/siparis-onay/[id]` |
| `ErrorState` | veri çekilemediğinde gösterilen hata kutusu + "Tekrar Dene" | `organisms/FavoritesList`, `organisms/ProductListing`, `organisms/QuickViewModal`, `pages/atolye`, `pages/blog/index`, `pages/hesabim/siparislerim/index`, `pages/index`, `pages/kampanya/index`, `pages/magazalar`, `pages/marka/index`, `pages/odeme/kargo`, `pages/sss` |
| `FormField` | etiket + giriş alanı (slot) + hata mesajı | `organisms/AddressForm`, `organisms/CorporateGiftForm`, `organisms/LoginForm`, `organisms/ProductReviews`, `pages/hesabim/index`, `pages/iletisim`, `pages/kayit`, `pages/odeme/odeme-bilgileri`, `pages/sifremi-unuttum`, `pages/siparis-sorgula` |
| `ModalShell` | tüm modal pencerelerin ortak kabuğu: karartma, başlık, kapat butonu | `organisms/AddressFormModal`, `organisms/LoginModal`, `organisms/QuickViewModal` |
| `NavigationItem` | ana menüdeki kategori bağlantısı (hedef sitedeki gibi açılır liste yok; üzerine gelince ad etiketi gösterilir) | `organisms/AppHeader` |
| `OrderCard` | siparişlerim listesindeki tek sipariş özeti | `pages/hesabim/siparislerim/index` |
| `PaginationNav` | sayfa numaraları (‹ 1 … 4 5 6 … 12 ›) | `organisms/ProductListing` |
| `PaymentIcons` | kabul edilen ödeme yöntemleri (temsili; kart markası logosu kullanılmaz) | `organisms/AppFooter`, `organisms/CheckoutSummary` |
| `PriceRange` | en düşük / en yüksek fiyat girişi (filtre paneli) | `organisms/FilterPanel` |
| `QuantitySelector` | adet seçici. boxed: gri kutulu (ürün sayfası, sepet) · inline: tek satır "− | 1 Adet | +" (ürün kartı) | `molecules/CartItemRow`, `organisms/ProductCard`, `organisms/ProductInfo` |
| `ReviewItem` | tek bir ürün yorumu | `organisms/ProductReviews`, `pages/hesabim/yorumlarim` |
| `SearchBar` | arama kutusu + ikon. Yazılan metni v-model ile, Enter'ı submit olayıyla bildirir. | `organisms/SearchPanel` |
| `SortDropdown` | "Sırala" butonu ve yuvarlak işaretli seçenek listesi | `organisms/ProductListing` |
| `StepIndicator` | ödeme adımları göstergesi (1 Adres → 2 Kargo → 3 Ödeme) | `layouts/checkout` |

## Organism bileşenleri (`components/organisms/`)

| Bileşen | Ne işe yarar | Kullanıldığı yerler |
|---|---|---|
| `AccountSidebar` | hesap alanının yan menüsü (mobilde yatay kaydırılabilir) | `layouts/account` |
| `AddressForm` | adres ekleme / düzenleme formu (doğrulamalı). Kaydedilince `saved` olayı yayılır. | `organisms/AddressFormModal` |
| `AddressFormModal` | adres ekle/düzenle penceresi (hesabım ve ödeme adımı kullanır) | `layouts/checkout`, `layouts/default` |
| `AnnouncementBar` | sayfanın en üstündeki kapatılabilir duyuru alanı. | `organisms/AppHeader` |
| `AppFooter` | hedef sitedeki footer yerleşimi | `layouts/default` |
| `AppHeader` | hedef sitedeki header düzeni | `layouts/default` |
| `AppPromo` | kenardan kenara "Uygulamayı İndir" alanı (beyazdan açık sarıya geçiş, hedef sitedeki telefon görseli) | `pages/index` |
| `BlogSection` | ana sayfadaki "Blog" kaydırıcısı | `pages/index` |
| `CartSummary` | sepet sayfasındaki sipariş özeti (hedef sitedeki tasarım): toplam, kargo, ürünler | `pages/sepet` |
| `CategoryShowcase` | ana sayfadaki "Kategoriler" kaydırıcısı (yalnızca ana kategoriler) | `pages/index` |
| `CheckoutSummary` | sepet ve ödeme sayfalarındaki sipariş özeti kutusu | `pages/odeme/adres`, `pages/odeme/kargo`, `pages/odeme/odeme-bilgileri` |
| `ContentSections` | kurumsal bilgi sayfalarının bölümleri: görsel + metin (sağlı/sollu) | `pages/franchise`, `pages/kariyer`, `pages/kurumsal-cozumler`, `pages/uretim` |
| `CookieBanner` | çerez bilgilendirmesi (tercih tarayıcıda saklanır) | `layouts/default` |
| `CorporateGiftForm` | kurumsal hediye teklif formu (hedef sitedeki form düzeni). | `pages/kurumsal-hediyeler` |
| `FavoritesList` | favori ürün id'lerinden ürünleri API'den çekip ızgarada gösterir | `pages/favoriler`, `pages/hesabim/favorilerim` |
| `FilterPanel` | marka, fiyat aralığı ve stok filtresi. | `organisms/ProductListing` |
| `HeroCarousel` | ana sayfa üst banner'ı: 20px köşeli görsel, kenarlarda yuvarlak oklar, solda noktalar | `pages/index` |
| `InfoHero` | bilgi sayfalarının üst alanı (Hikayemiz sayfasındaki banner düzeni): sayfa yolu, başlık, metin, görsel | `pages/franchise`, `pages/kariyer`, `pages/kurumsal-cozumler`, `pages/uretim` |
| `InstagramFeed` | "Instagram" bölümü: kare gönderi ızgarası (hedef sitedeki Instagram görselleri) | `pages/index` |
| `LoginForm` | e-posta/şifre ile giriş formu (doğrulama + Firebase Auth). | `organisms/LoginModal`, `pages/giris` |
| `LoginModal` | sayfadan ayrılmadan giriş yapmayı sağlayan pencere | `layouts/default`, `pages/siparis-sorgula` |
| `MiniCart` | sağdan açılan sepet çekmecesi (hedef sitedeki tasarım) | `layouts/default` |
| `MobileMenu` | telefonda soldan açılan tam ekran menü (hedef sitedeki tasarım) | `layouts/default` |
| `NewsBanners` | "Haberler ve Fırsatlar": yan yana iki geniş kampanya görseli (kaydırılabilir) | `pages/index` |
| `ProductCard` | hedef sitedeki ürün kartı yerleşimi | `organisms/ProductCarousel`, `organisms/ProductGrid`, `pages/index` |
| `ProductCarousel` | başlıklı, oklu ürün kaydırıcısı (Yeni Çıkanlar, Çok Satanlar, Benzer Ürünler) | `pages/index`, `pages/kategori/[slug]/index`, `pages/urun/[slug]` |
| `ProductGallery` | hedef sitedeki ürün görseli alanı: 20px köşeli çerçeve içinde ortalanmış görsel | `organisms/QuickViewModal`, `pages/urun/[slug]` |
| `ProductGrid` | ürün kartı ızgarası (2 / 3 / 4 sütun); yüklenirken iskelet kartlar | `organisms/FavoritesList`, `organisms/ProductListing`, `pages/index` |
| `ProductInfo` | hedef sitedeki ürün özeti: puan satırı, ürün adı, fiyat, ayırıcı çizgi | `organisms/QuickViewModal`, `pages/urun/[slug]` |
| `ProductListing` | listeleme sayfalarının ortak gövdesi (hedef sitedeki kategori düzeni) | `pages/arama`, `pages/kampanya/[slug]`, `pages/kategori/[slug]/[sub]`, `pages/kategori/[slug]/index`, `pages/marka/[slug]` |
| `ProductReviews` | ürün yorumları (Firestore reviews koleksiyonu) ve yorum formu. | `organisms/ProductTabs` |
| `ProductTabs` | hedef sitedeki ürün sekmeleri: Ürün Açıklaması / Teslimat Bilgileri / Değerlendirmeler. | `pages/urun/[slug]` |
| `QuickViewModal` | ürün kartından açılan hızlı önizleme penceresi | `layouts/default` |
| `SearchPanel` | sağdan açılan arama paneli (hedef sitedeki tasarım): üstte arama kutusu | `layouts/default` |
| `SliderSection` | başlık + "Tümünü Gör" + ok butonlarıyla yatay kaydırılan bölüm (hedef sitedeki kaydırıcılar). | `organisms/BlogSection`, `organisms/CategoryShowcase`, `organisms/NewsBanners`, `organisms/ProductCarousel` |
| `StaticPage` | bilgilendirme sayfalarının ortak gövdesi: sayfa yolu, başlık, solda diğer | `pages/gizlilik-politikasi`, `pages/iade-ve-degisim`, `pages/iletisim`, `pages/kullanim-kosullari` |
| `ToastStack` | ekranın alt köşesindeki bildirimler (ui store'undan okunur) | `app` |

## Sayfalar (`pages/`) ve render modu

Render modları `nuxt.config.ts` içindeki `routeRules` ile tanımlıdır (README’deki tabloya bakın).

