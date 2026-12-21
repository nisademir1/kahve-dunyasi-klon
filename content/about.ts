/*
 * Hikayemiz sayfasının içeriği. Metinler bu proje için özgün olarak yazılmıştır; kurgusal bir
 * kahve ve çikolata markasını anlatır. Görseller hedef sitenin sunucusundan yüklenir; proje kartları yer tutucudur.
 */
export interface AboutItem {
  title: string
  paras: string[]
}

const IMG = '/img/about'
// Hocanın açıklaması (21.12.2026) üzerine hedef sitenin Hakkımızda görselleri kullanılır
const SITE_IMG = 'https://kd-prod.sm.mncdn.com/static-page-config/assets'

export const about = {
  hero: {
    title: 'Hepimizin Ortak Noktası',
    desc: 'Bir fincan kahvenin insanları bir araya getirdiğine inanıyoruz. Her gün daha fazla misafirimizle aynı masada buluşmak için çalışıyoruz.',
    img: `${SITE_IMG}/about-us-top-new.png`,
    bg: `${SITE_IMG}/about-us-bg.png`
  },
  who: {
    title: 'Biz Kimiz',
    paras: [
      'Küçük bir kavurma atölyesi olarak başlayan yolculuğumuz, bugün kahve ve çikolatayı aynı çatı altında buluşturan bir markaya dönüştü.',
      'Çalışmalarımızı üç ana alanda sürdürüyoruz:'
    ],
    items: [
      ['Kavurma ve Üretim:', 'Çekirdekleri kendi tesisimizde, küçük partiler halinde kavuruyor ve paketliyoruz.'],
      ['Çikolata Atölyesi:', 'Tablet, pralin ve kaplamalı ürünlerimizi kendi ustalarımızla hazırlıyoruz.'],
      ['Mağazacılık:', 'Mağazalarımızda misafirlerimizi taze demlenmiş kahve ve günlük tatlılarla ağırlıyoruz.']
    ] as Array<[string, string]>,
    img: `${SITE_IMG}/biz-kimiz-genis.png`
  },
  stores: {
    title: 'Mağazalarımız',
    lead: 'Pek çok şehirde,<br><b>sıcak bir mola noktası</b><br>olmaya devam ediyoruz.',
    paras: [
      'İlk mağazamızı açtığımız günden bu yana, her yeni mağazayı bulunduğu semtin bir buluşma noktası olarak tasarlıyoruz.',
      'Mağazalarımızın tamamını kendimiz işletiyor, hizmet standardımızı her şubede aynı tutmaya özen gösteriyoruz.'
    ],
    img: `${SITE_IMG}/magaza-anlayisi.jpg`
  },
  global: {
    title: 'Büyüme Hikayemiz',
    paras: [
      'Yerel bir kahve dükkânı olarak başladığımız yolculukta, ürünlerimizi online mağazamız sayesinde Türkiye’nin her yerine ulaştırıyoruz.',
      'Hedefimiz, kahve kültürümüzü yeni şehirlere ve yeni nesillere taşımak.'
    ],
    img: `${SITE_IMG}/global-basari.jpg`
  },
  quality: {
    title: 'Tazeliğe ve Özene Bağlılık',
    paras: [
      'Ürünlerimizi küçük partiler halinde hazırlıyor, raflarda uzun süre bekletmeden misafirlerimize ulaştırıyoruz.',
      'Her mağazamızda aynı lezzeti sunabilmek için ekip arkadaşlarımıza düzenli barista ve hizmet eğitimleri veriyoruz.'
    ],
    img: `${IMG}/quality.svg`
  },
  mv: [
    { icon: `${SITE_IMG}/about-us-coffee-cup-drawing.svg`, title: 'MİSYON', text: 'Taze kahve ve özenle hazırlanmış çikolatayı ulaşılabilir fiyatlarla sunmak, her ziyareti keyifli bir molaya dönüştürmek.' },
    { icon: `${SITE_IMG}/about-us-coffee-sack-drawing.svg`, title: 'VİZYON', text: 'Kahve kültürünü yaşatan, yenilikçi ürünleriyle akla ilk gelen yerel kahve ve çikolata markası olmak.' }
  ],
  social: {
    title: 'SOSYAL SORUMLULUK',
    sub: ['Daha Paylaşımcı Bir Gelecek İçin:', 'Birlikte Güzel'],
    paras: [
      'Kurulduğumuz günden bu yana bulunduğumuz şehirlerde eğitim, çevre ve kültür alanlarında küçük ama sürekli projeler destekliyoruz.',
      'Projelerimizde misafirlerimizi de sürecin bir parçası yapıyor, her alışverişin bir iyiliğe dönüşmesini hedefliyoruz.'
    ]
  },
  projects: [
    { img: `${IMG}/project-1.svg`, since: '2019 yılından bu yana', title: 'Okul Kütüphaneleri Projesi', text: 'Seçili ürünlerden elde edilen gelirin bir bölümüyle köy okullarına kitap gönderiyoruz.' },
    { img: `${IMG}/project-2.svg`, since: '2020 yılından bu yana', title: 'Fidan Projesi', text: 'Her yeni mağaza açılışında bulunduğumuz şehirde fidan dikimi gerçekleştiriyoruz.' },
    { img: `${IMG}/project-3.svg`, since: '2021 yılından bu yana', title: 'Geri Dönüşüm Projesi', text: 'Mağazalarımızda kahve posasını ve ambalaj atıklarını ayrıştırıp geri dönüşüme kazandırıyoruz.' },
    { img: `${IMG}/project-4.svg`, since: '2022 yılından bu yana', title: 'Genç Baristalar Programı', text: 'Üniversite öğrencilerine ücretsiz barista eğitimleri veriyoruz.' },
    { img: `${IMG}/project-5.svg`, since: '2023 yılından bu yana', title: 'Çocuk Çizimleri Kutusu', text: 'Çocukların çizimleriyle hazırlanan çikolata kutularının gelirini eğitim bursuna aktarıyoruz.' },
    { img: `${IMG}/project-6.svg`, since: '2024 yılından bu yana', title: 'Yerel Üretici Desteği', text: 'Ambalaj ve dekorasyonda yerel zanaatkârlarla çalışıyoruz.' }
  ],
  art: {
    title: 'Mağaza Duvarında Sanat',
    paras: [
      'Mağazalarımızın duvarlarını genç sanatçıların eserlerine açıyoruz. Her mevsim farklı bir sanatçının çalışmaları misafirlerimizle buluşuyor.',
      'Bu sayede sanat, günlük hayatın içinde ve herkesin ulaşabileceği bir yerde yer alıyor.'
    ],
    img: `${SITE_IMG}/yankose.png`
  },
  values: {
    title: 'İNANDIĞIMIZ DEĞERLER',
    items: [
      { title: 'Tazelik', paras: ['Kahve ve çikolatanın en iyi halini sunmak için ürünlerimizi küçük partiler halinde hazırlıyoruz.'] },
      { title: 'Özen', paras: ['Bir fincan kahvenin hazırlanışından servisine kadar her ayrıntıya dikkat ediyoruz.'] },
      { title: 'Paylaşım', paras: ['Kahvenin insanları bir araya getiren gücüne inanıyor, mağazalarımızı buluşma noktası olarak tasarlıyoruz.'] },
      { title: 'Sürdürülebilirlik', paras: ['Atığı azaltan, kaynakları verimli kullanan çözümleri iş yapış biçimimizin parçası olarak görüyoruz.'] },
      { title: 'Yenilik', paras: ['Geleneksel tatları korurken yeni ürünler ve deneyimler geliştirmekten vazgeçmiyoruz.'] }
    ] as AboutItem[]
  },
  ethics: {
    title: 'Etik Kurallar',
    items: [
      { title: 'Amaç', paras: ['Bu kurallar, çalışanlarımızın günlük iş hayatında doğru kararlar vermesine yol göstermek için hazırlanmıştır.'] },
      { title: 'Kapsam', paras: ['Kurallar tüm çalışanlarımızı ve bizim adımıza iş yapan iş ortaklarımızı kapsar.'] },
      { title: 'Sorumluluklar', paras: ['Her çalışan kurallara uymaktan, yöneticiler ise kuralların ekiplerinde uygulanmasından sorumludur.'] },
      { title: 'Yasalara Uyum', paras: ['Faaliyetlerimizi yürürlükteki tüm mevzuata uygun olarak sürdürürüz.'] },
      { title: 'Çalışanlarla İlişkiler', paras: ['Ekip arkadaşlarımıza adil, saygılı ve ayrım gözetmeyen bir çalışma ortamı sunarız.'] },
      { title: 'Misafirlerle İlişkiler', paras: ['Misafirlerimize dürüst bilgi verir, şikâyetlerini hızlı ve özenle çözeriz.'] },
      { title: 'Tedarikçilerle İlişkiler', paras: ['Tedarikçilerimizi şeffaf ve objektif kriterlerle seçeriz.'] },
      { title: 'Topluma Karşı Sorumluluk', paras: ['Bulunduğumuz şehirlerin gelişimine katkı sağlayan projeleri destekleriz.'] },
      { title: 'Çevreye Saygı', paras: ['Enerji ve su tüketimimizi azaltmak, atıklarımızı ayrıştırmak için çalışırız.'] },
      { title: 'Bilgi Güvenliği', paras: ['Misafirlerimize ve şirketimize ait bilgileri yalnızca yetkili kişilerle ve gerektiği kadar paylaşırız.'] },
      { title: 'Çıkar Çatışmaları', paras: ['Kişisel çıkarlarımızın şirket kararlarını etkilemesine izin vermeyiz.'] },
      { title: 'Kuralların İhlali', paras: ['Kurallara aykırı bir durum fark eden her çalışan bunu yöneticisine veya etik kuruluna bildirebilir.'] }
    ] as AboutItem[]
  },
  certificates: [
    'Gıda Güvenliği Yönetim Sistemi Belgesi (örnek)',
    'Kalite Yönetim Sistemi Belgesi (örnek)',
    'Çevre Yönetim Sistemi Belgesi (örnek)',
    'Sürdürülebilir Tarım Kahve Sertifikası (örnek)',
    'Helal Uygunluk Belgesi (örnek)',
    'Hijyen Denetim Belgesi (örnek)'
  ],
  reports: [
    { text: 'Sürdürülebilirlik Raporu (örnek)', video: false },
    { text: 'Sürdürülebilirlik Politikamız (örnek)', video: true }
  ]
}
