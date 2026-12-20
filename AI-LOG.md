# AI-LOG.md — Yapay zeka kullanım günlüğü

> Bu dosya projede yapay zekanın nasıl kullanıldığını kaydeder. Aşağıdaki kayıtlar taslaktır:
> her kaydı **kendi deneyimine göre gözden geçir, düzelt ve eksikleri tamamla** (özellikle
> "Elle yapılan düzeltmeler" ve "Değerlendirme" kısımları senin gözlemlerin olmalı).
> Yeni çalışma yaptıkça kayıt eklemeye devam et.

**Kullanılan araç:** Claude (Anthropic) — sohbet ve kodlama ajanı

---

### 1. Hedef site incelemesi ve ilk Vue sürümü
- **Tarih:** Kasım 2026
- **İstem (özet):** "kahvedunyasi.com'un Vue 3 + Vite ile Atomic Design kullanan klonunu yap."
- **Çıktı:** Vue 3 + Vite + Vue Router ile ilk sürüm; atom/molecule/organism bileşenleri.
- **Değerlendirme:** Görünüm hedef siteye benziyordu ancak sonradan gelen proje gereksinimlerine (Nuxt, TypeScript, Firebase) uymuyordu.
- **Elle yapılan düzeltmeler:** _(doldur)_

### 2. Gereksinim belgesinin analizi
- **Tarih:** 18 Aralık 2026
- **İstem:** Proje gereksinim PDF'i yüklenip mevcut projeyle karşılaştırılması istendi.
- **Çıktı:** Eksik listesi: Nuxt/TS/Pinia/Express/Firebase yok, gerçek site görselleri ve verisi kullanılmış (etik kurala aykırı), eksik sayfalar, sayısal gereksinimler.
- **Değerlendirme:** En kritik bulgu, gerçek site içeriğinin kullanılmasının kurala aykırı olmasıydı; projeyi baştan kurma kararı bu yüzden alındı.

### 3. Plan önce, kod sonra
- **İstem:** "Bunları yapmak ne kadar sürer?" → iş kalemlerine bölünmüş plan.
- **Çıktı:** Puan ağırlığına göre sıralanmış plan: iskelet → API → store/middleware → bileşenler → sayfalar → doğrulama.
- **Değerlendirme:** Her aşama sonunda çalışır proje kalması hedeflendi.

### 4. Nuxt 3 + TypeScript iskeleti ve routeRules
- **İstem:** "Projeyi yapmaya başla."
- **Çıktı:** `nuxt.config.ts` (routeRules ile SSR/SSG/CSR dağılımı, runtimeConfig), `tsconfig.json` (strict), klasör yapısı.
- **Kontrol:** `nuxt prepare` ve `vue-tsc` çalıştırıldı.
- **Elle yapılan düzeltmeler:** _(doldur)_

### 5. Örnek veri üreticisi
- **Çıktı:** `server-api/scripts/generate-data.ts` — 120 kurgusal ürün, 26 kategori, 8 kurgusal marka, kampanya, mağaza, SSS; ürün görselleri SVG yer tutucu olarak çiziliyor.
- **Değerlendirme:** Hedef sitenin verisi kullanılmadığı için etik kurala uygun. Tohumlu rastgele sayı üreteciyle her çalıştırmada aynı veri üretiliyor.

### 6. Express API
- **Çıktı:** 18 GET ucu; `/api/products` ve `/api/search` filtre + sıralama + sayfalama destekliyor; tutarlı 400/404/500 yanıtları, CORS.
- **Kontrol:** Uçlar `curl` ile test edildi (geçersiz sıralama → 400, olmayan ürün → 404).
- **Elle yapılan düzeltmeler:** Favoriler için çok sayıda istek atan ilk çözüm yerine `ids` parametresi eklendi.

### 7. Pinia store'ları ve Firebase katmanı
- **Çıktı:** auth, cart, favorites, catalog, ui, checkout store'ları; `useRepository` ile Firestore / localStorage (demo modu) soyutlaması.
- **Değerlendirme:** Firebase ayarı olmadan da proje `npm install` sonrası çalışıyor (değerlendirme notu sınırı riskine karşı).

### 8. Form doğrulama
- **Çıktı:** `useFormValidation` composable'ı ve `utils/validators.ts` (e-posta, telefon, Luhn kart kontrolü, son kullanma tarihi…).
- **Elle yapılan düzeltmeler:** TypeScript `false` değerini literal tip olarak çıkardığı için `terms: false as boolean` düzeltmesi yapıldı (vue-tsc hatası).

### 9. Hidrasyon ve konsol temizliği
- **Sorun:** Sepet adedi ve favori kalbi sunucuda bilinmediği için hidrasyon uyuşmazlığı riski.
- **Çözüm:** Kullanıcıya özel parçalar `<ClientOnly>` içine alındı. Tarayıcı testiyle (Playwright) 24 sayfa masaüstü + mobilde gezildi; konsolda hidrasyon uyarısı yok.

### 10. Uçtan uca akış testi
- **Test:** Kayıt → ürün sayfası → sepete ekle → adres ekle → kargo seç → kart bilgisi (hatalı/boş form kontrolü) → sipariş onayı → siparişlerim → çıkış sonrası korumalı sayfa yönlendirmesi.
- **Sonuç:** Akış hatasız tamamlandı. _(Kendi bilgisayarında tekrar dene ve sonucu yaz.)_

### 11. Eski Vue sürümünün tasarımlarının Nuxt'a taşınması
- **Tarih:** 19-20 Aralık 2026
- **İstem (özet):** "Gereksinimlerden önceki son projeyi temel alarak gereksinimlere göre değiştir."
- **Çıktı:** Eski projedeki header, mobil menü, sepet çekmecesi/sayfası, Hikayemiz, Atölye, Kurumsal Hediyeler, Sipariş Sorgula, SSS, Mağazalar, Blog ve giriş ekranı tasarımları TypeScript bileşenlerine taşındı; gerçek site metinleri ve görselleri özgün içerik ve yer tutucularla değiştirildi.
- **Değerlendirme:** _(doldur — tasarım benzerliğini kendin kontrol et)_
- **Elle yapılan düzeltmeler:** _(doldur)_

---

### Şablon (yeni kayıtlar için)
- **Tarih:**
- **Araç:**
- **İstem:**
- **Çıktı:**
- **Değerlendirme (doğru/yanlış/eksik):**
- **Elle yapılan düzeltmeler:**
