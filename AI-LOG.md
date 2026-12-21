# AI-LOG.md — Yapay zeka kullanım günlüğü

> Bu dosya projede yapay zekanın nasıl kullanıldığını kaydeder. Kodun büyük kısmı yapay zeka ile
> üretildi; hedef siteyle karşılaştırma, hataların tespiti, kurulum ve testler benim tarafımdan yapıldı.
> Yeni çalışma yaptıkça kayıt eklemeye devam ediyorum.

**Kullanılan araç:** Claude (Anthropic) — sohbet ve kodlama ajanı

---

### 1. Hedef site incelemesi ve ilk Vue sürümü
- **Tarih:** Kasım 2026
- **İstem (özet):** "kahvedunyasi.com'un Vue 3 + Vite ile Atomic Design kullanan klonunu yap."
- **Çıktı:** Vue 3 + Vite + Vue Router ile ilk sürüm; atom/molecule/organism bileşenleri.
- **Değerlendirme:** Görünüm hedef siteye benziyordu ancak sonradan gelen proje gereksinimlerine (Nuxt, TypeScript, Firebase) uymuyordu. Ayrıca gerçek sitenin görsel ve metinleri kullanılmıştı.
- **Elle yapılan düzeltmeler:** Projeyi kendi bilgisayarımda çalıştırıp gerçek siteyle ekran görüntüleri üzerinden karşılaştırdım; blog sayfası, Hikayemiz sayfası, boş kategori ekranı ve ürün kartı farklarını tespit edip düzelttirdim.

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
- **Elle yapılan düzeltmeler:** `titleTemplate` ilk olarak `nuxt.config.ts` içine fonksiyon olarak yazılmıştı; fonksiyon config içinde serileştirilemediği için `app.vue` içindeki `useHead`'e taşındı. İlk `npm run dev` çalıştırmasında çıkan Nuxt telemetri sorusuna "No" cevabı verildi.

### 5. Örnek veri üreticisi
- **Çıktı:** `server-api/scripts/generate-data.ts` — 120 kurgusal ürün, 24 kategori (5 ana + 19 alt), 8 kurgusal marka (15. kayıtta gerçek katalogla değiştirildi), kampanya, mağaza, SSS; ürün görselleri SVG yer tutucu olarak çiziliyor.
- **Değerlendirme:** Hedef sitenin verisi kullanılmadığı için etik kurala uygun. Tohumlu rastgele sayı üreteciyle her çalıştırmada aynı veri üretiliyor.

### 6. Express API
- **Çıktı:** 19 GET ucu (sonradan `/api/workshops` eklendi); `/api/products` ve `/api/search` filtre + sıralama + sayfalama destekliyor; tutarlı 400/404/500 yanıtları, CORS.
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
- **Sonuç:** Akış hatasız tamamlandı. Firebase'i bağladıktan sonra kendi bilgisayarımda test hesabıyla tekrar denedim; kullanıcı Authentication'da, sipariş Firestore'daki `orders` koleksiyonunda göründü.

### 11. Eski Vue sürümünün tasarımlarının Nuxt'a taşınması
- **Tarih:** 19-20 Aralık 2026
- **İstem (özet):** "Gereksinimlerden önceki son projeyi temel alarak gereksinimlere göre değiştir."
- **Çıktı:** Eski projedeki header, mobil menü, sepet çekmecesi/sayfası, Hikayemiz, Atölye, Kurumsal Hediyeler, Sipariş Sorgula, SSS, Mağazalar, Blog ve giriş ekranı tasarımları TypeScript bileşenlerine taşındı; gerçek site metinleri ve görselleri özgün içerik ve yer tutucularla değiştirildi.
- **Değerlendirme:** İlk Nuxt sürümü hedef siteden çok farklı görünüyordu; eski sürümün tasarımları taşınınca benzerlik belirgin şekilde arttı.
- **Elle yapılan düzeltmeler:** İlk çizilen logo gerçek logoya (bordo-sarı yuvarlak, kavisli yazı) fazla benziyordu; etik kural gereği özgün bir fincan amblemiyle değiştirildi. Gerçek footer telif satırı ve gerçek blog metinleri de kullanılmadı, yerine özgün metinler yazıldı.

### 12. Hedef siteyle ikinci karşılaştırma ve düzeltmeler
- **Tarih:** 20 Aralık 2026
- **İstem (özet):** Gerçek site ile projenin aynı sayfalarının ekran görüntüleri yan yana verilip farkların düzeltilmesi istendi.
- **Tespit ettiğim farklar:** Üst menüde açılır listenin kapanmayıp sayfa üstünde silik kalması (hata), kategori sayfasında "Tüm Ürünler" butonunun olmaması, Sırala ikonunun farklı olması, Kahve sayfasında "Çok Satanlar" şeridinin eksikliği, ürün kartlarında gerçekte olmayan etiketler, sepetteki üründe adet seçicinin farklı tasarımı, ana sayfada alt kategorilerin de listelenmesi, arama paneli ve giriş ekranının farklı açılması.
- **Çıktı:** Hepsi düzeltildi. Filtrele butonu masaüstünde gizlendi ama gereksinimdeki "Filtre paneli (mobil)" için mobilde bırakıldı; giriş modalı da gereksinim gereği yorum yazma ve sipariş sorgulamada kullanılmaya devam ediyor.
- **Değerlendirme:** Yapay zeka sayfaları tek tek ekran görüntüsüyle kontrol etse de gerçek siteyle karşılaştırmayı ancak ben görüntü verince yapabildi; benzerlik kontrolü bende kaldı.

### 13. Firebase kurulumu
- **Tarih:** 20 Aralık 2026
- **İstem:** Firebase projesinin adım adım kurulması.
- **Yapılan:** Firebase projesi oluşturuldu, Email/Password girişi ve Firestore (Standard edition) açıldı, `firestore.rules` yayınlandı, web uygulaması eklenip yapılandırma değerleri `.env` dosyasına yazıldı.
- **Karşılaşılan sorun:** Firestore oluştururken konum (location) listesi Opera tarayıcısında açılmadı; Chrome'a geçince sorun çözüldü.
- **Not:** Yapılandırma değerleri yalnızca `.env` içinde, repoya eklenmedi.

### 14. Git geçmişi
- **Tarih:** 20 Aralık 2026
- **Yapılan:** Proje 58 anlamlı parçaya bölünerek commit edildi (iskelet, tipler, API, store'lar, bileşen katmanları, sayfalar, dokümanlar) ve GitHub'a yüklendi. `.env` dosyasının repoya gitmediği kontrol edildi.
- **Karşılaşılan sorun:** GitHub'da depo oluşturulmadan `git push` yapıldığı için "Repository not found" hatası alındı; depo açıldıktan sonra yükleme başarılı oldu.

### 15. Öğretim üyesinin açıklamasına göre güncelleme
- **Tarih:** 21 Aralık 2026
- **Durum:** Hoca ders grubunda gereksinimdeki "siteden resim almayın" ifadesini kastetmediğini, sitedeki görsellerin veya benzerlerinin kullanılması gerektiğini yazdı. Ayrıca videoda arayüzle birlikte kodun da gösterilmesini (store'lar, molecule bileşenleri ve kullanıldıkları sayfa/template'ler) istedi.
- **İstem (özet):** "Hoca şimdi de bunları diyor, projeyi bunlara göre tekrar düzenle."
- **Çıktı:** Logo, ürün fotoğrafları, kategori kart ve banner görselleri, ana sayfa slider ve "Haberler Ve Fırsatlar" görselleri, blog kapakları, atölye ve Hakkımızda görselleri hedef sitedekilerle değiştirildi. Ürün listesi görsellerle eşleşmesi için ilk Vue sürümünde derlenen 149 ürünlük katalogla yenilendi (`server-api/scripts/real-catalog.json`); markalar sitedeki ürün serileri oldu (Frutibon, Gofrik, Lavi…). Kullanılmayan 4 bileşen (BaseTag, LinkGroup, ProductPrice, SectionHeader) silindi. Videoda kodu göstermek için `docs/KOD-HARITASI.md` hazırlandı: her store, composable, middleware, layout ve bileşenin kullanıldığı yerler kaynak koddan otomatik çıkarıldı.
- **Kontrol:** TypeScript kontrolü, build ve uçtan uca akış testi tekrar çalıştırıldı. Görseller hedef sitenin sunucusundan yüklendiği için kendi bilgisayarımda tarayıcıda kontrol ettim.
- **Değerlendirme:** Yapay zeka kullanılmayan bileşenleri kod haritasını çıkarırken fark etti; bunlar savunmada "bu bileşen nerede kullanılıyor?" sorusuna cevapsız kalacağı için silindi.

---

### Şablon (yeni kayıtlar için)
- **Tarih:**
- **Araç:**
- **İstem:**
- **Çıktı:**
- **Değerlendirme (doğru/yanlış/eksik):**
- **Elle yapılan düzeltmeler:**
