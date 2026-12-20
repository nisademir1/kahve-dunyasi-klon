/*
 * Kurumsal bilgi sayfalarının (Franchise, Kariyer, Üretim, Kurumsal Çözümler) içeriği.
 * Metinler bu proje için özgün olarak yazılmıştır; görseller public/img/info altındaki yer tutuculardır.
 */
import type { IconName } from '~/components/atoms/BaseIcon.vue'

export interface InfoSection {
  type: 'split' | 'cards' | 'cta'
  title: string
  label?: string
  paras?: string[]
  image?: string
  reverse?: boolean
  dark?: boolean
  cards?: Array<{ icon: IconName; title: string; text: string }>
  button?: { text: string; to: string }
}

export interface InfoPage {
  title: string
  description: string
  hero: { title: string; text: string; image: string }
  sections: InfoSection[]
}

const IMG = '/img/info'

export const infoPages: Record<'franchise' | 'kariyer' | 'uretim' | 'kurumsal-cozumler', InfoPage> = {
  franchise: {
    title: 'Franchise',
    description: 'Kendi kahve dükkânınızı markamızın deneyimiyle açın.',
    hero: { title: 'Kendi Kahve Dükkânınızı Birlikte Açalım', text: 'Kahveye tutkuyla bağlı girişimcilerle, kanıtlanmış bir iş modelini yeni şehirlere taşıyoruz.', image: `${IMG}/franchise-hero.svg` },
    sections: [
      {
        type: 'cards', title: 'Neden Bizimle?', label: 'FRANCHISE AVANTAJLARI',
        cards: [
          { icon: 'storefront', title: 'Hazır Konsept', text: 'Mağaza tasarımından menüye kadar her şey hazır.' },
          { icon: 'medal', title: 'Eğitim Desteği', text: 'Açılış öncesi ve sonrası barista ve işletme eğitimleri.' },
          { icon: 'truck', title: 'Düzenli Tedarik', text: 'Kahve ve çikolata ürünleri merkezden düzenli olarak gönderilir.' },
          { icon: 'headset', title: 'Saha Desteği', text: 'Bölge sorumlularımız işletmenizi düzenli olarak ziyaret eder.' }
        ]
      },
      { type: 'split', title: 'Başvuru Süreci', label: 'NASIL BAŞLARIM?', image: `${IMG}/franchise-1.svg`, paras: ['Başvuru formunu doldurduktan sonra ekibimiz sizinle ön görüşme yapar.', 'Uygun lokasyon belirlendikten sonra yatırım planı ve mağaza projesi birlikte hazırlanır.', 'Eğitimlerin tamamlanmasıyla mağazanız misafirlerine kapılarını açar.'] },
      { type: 'split', title: 'Aradığımız Lokasyonlar', label: 'LOKASYON', image: `${IMG}/franchise-2.svg`, reverse: true, paras: ['Yaya trafiği yüksek caddeler, alışveriş merkezleri, üniversite kampüsleri ve ulaşım noktaları önceliğimizdir.', 'En az 60 m² kullanım alanı olan, cadde cephesi bulunan mekânlar değerlendirilir.'] },
      { type: 'cta', title: 'Franchise başvurusu için bize yazın', paras: ['Bilgilerinizi iletişim formuyla gönderin, ekibimiz size dönüş yapsın.'], button: { text: 'Başvuru Yap', to: '/iletisim' }, dark: true }
    ]
  },
  kariyer: {
    title: 'Kariyer',
    description: 'Ekibimize katılın, birlikte büyüyelim.',
    hero: { title: 'Ekibimize Katılın', text: 'Misafirlerine samimi bir gülümsemeyle kahve sunmayı seven, öğrenmeye açık ekip arkadaşları arıyoruz.', image: `${IMG}/kariyer-hero.svg` },
    sections: [
      { type: 'split', title: 'Bize Göre İnsan', label: 'İNSAN KAYNAKLARI', image: `${IMG}/kariyer-1.svg`, paras: ['En değerli kaynağımızın ekibimiz olduğuna inanıyoruz. Herkesin fikrini rahatça söyleyebildiği, birbirine destek olan bir çalışma ortamı kurmaya özen gösteriyoruz.', 'İşe alım süreçlerimizde deneyim kadar tutum ve öğrenme isteğini de önemsiyoruz.'] },
      {
        type: 'cards', title: 'Gelişim Programlarımız', label: 'EĞİTİM',
        cards: [
          { icon: 'coffee', title: 'Barista Eğitimi', text: 'Demleme yöntemleri, süt köpürtme ve servis standartları.' },
          { icon: 'headset', title: 'Misafir İlişkileri', text: 'İletişim, şikâyet yönetimi ve hizmet kalitesi.' },
          { icon: 'briefcase', title: 'Yönetici Adayı Programı', text: 'Mağaza yönetimine hazırlayan çok aşamalı program.' },
          { icon: 'medal', title: 'Mentorluk', text: 'Deneyimli ekip arkadaşlarıyla birebir gelişim görüşmeleri.' }
        ]
      },
      { type: 'split', title: 'Açık Pozisyonlar', label: 'BAŞVURU', image: `${IMG}/kariyer-2.svg`, reverse: true, paras: ['Mağaza ekip üyesi, barista, mağaza müdür yardımcısı ve merkez ofis pozisyonları için düzenli olarak başvuru alıyoruz.', 'Bu bir ders projesi olduğu için gerçek bir başvuru alınmaz; aşağıdaki buton iletişim formuna yönlendirir.'] },
      { type: 'cta', title: 'Bizimle çalışmak ister misiniz?', paras: ['Özgeçmişinizi ve ilgilendiğiniz pozisyonu iletişim formuyla gönderebilirsiniz.'], button: { text: 'Başvuru Yap', to: '/iletisim' }, dark: true }
    ]
  },
  uretim: {
    title: 'Üretim',
    description: 'Çekirdekten fincana, kakaodan tablete üretim yolculuğumuz.',
    hero: { title: 'Çekirdekten Fincana', text: 'Kahvelerimizi ve çikolatalarımızı kendi tesisimizde, küçük partiler halinde üretiyoruz.', image: `${IMG}/uretim-hero.svg` },
    sections: [
      { type: 'split', title: 'Kahve: Kavurma ve Öğütme', label: 'KAHVE', image: `${IMG}/uretim-1.svg`, paras: ['Farklı bölgelerden seçtiğimiz çekirdekleri, her çeşide uygun profille kavuruyoruz.', 'Türk kahvesi için çok ince, filtre ve French press için daha kalın öğütme yaparak her demleme yöntemine uygun ürünler hazırlıyoruz.'] },
      { type: 'split', title: 'Çikolata: Kakaodan Tablete', label: 'ÇİKOLATA', image: `${IMG}/uretim-2.svg`, reverse: true, paras: ['Kakao çekirdeklerinin kavrulması, öğütülmesi ve inceltilmesinin ardından çikolata hamuru uzun süre karıştırılarak pürüzsüz bir dokuya kavuşur.', 'Kalıplama ve soğutma aşamalarından sonra ürünlerimiz özenle paketlenir.'] },
      {
        type: 'cards', title: 'Kalite Kontrol', label: 'GÜVENLİK',
        cards: [
          { icon: 'shield', title: 'Hammadde Kontrolü', text: 'Her parti tesis girişinde laboratuvarda incelenir.' },
          { icon: 'info', title: 'Tadım Paneli', text: 'Ürünler satışa çıkmadan önce tadım ekibince onaylanır.' },
          { icon: 'package', title: 'Ambalaj', text: 'Valfli ambalajlar kahvenin tazeliğini korur.' },
          { icon: 'truck', title: 'Hızlı Dağıtım', text: 'Üretilen ürünler bekletilmeden mağazalara gönderilir.' }
        ]
      },
      { type: 'split', title: 'Günlük Taze Ürünler', label: 'UNLU MAMULLER', image: `${IMG}/uretim-3.svg`, paras: ['Mağazalarımızdaki kek, kurabiye ve pastalar günlük olarak hazırlanır; gün sonunda kalan ürünler satışa sunulmaz.'] }
    ]
  },
  'kurumsal-cozumler': {
    title: 'Kurumsal Çözümler',
    description: 'Ofisler, oteller ve etkinlikler için kahve ve çikolata çözümleri.',
    hero: { title: 'Siz Hayal Edin, Biz Hazırlayalım', text: 'Kurumunuza özel hediye kutularından ofis kahve servisine kadar ihtiyaçlarınıza uygun çözümler sunuyoruz.', image: `${IMG}/kurumsal-hero.svg` },
    sections: [
      {
        type: 'cards', title: 'Hizmetlerimiz', label: 'KURUMSAL SATIŞ',
        cards: [
          { icon: 'gift', title: 'Kurumsal Hediyeler', text: 'Logolu kutular ve kişiye özel mesaj kartları.' },
          { icon: 'coffee', title: 'Ofis Kahve Servisi', text: 'Ofisinize düzenli çekirdek kahve ve ekipman desteği.' },
          { icon: 'storefront', title: 'Otel ve Restoranlar', text: 'Toptan kahve, çikolata ve şurup tedariki.' },
          { icon: 'medal', title: 'Etkinlik Hizmetleri', text: 'Fuar ve etkinliklerde mobil kahve standı.' }
        ]
      },
      { type: 'split', title: 'Kurumunuza Özel Tasarım', label: 'ÖZEL ÜRÜN', image: `${IMG}/kurumsal-1.svg`, paras: ['Kutu tasarımı, renk seçimi ve içerik seçenekleriyle markanızı yansıtan hediyeler hazırlıyoruz.', 'Minimum sipariş adetleri ve teslim süreleri ürün grubuna göre değişir.'] },
      { type: 'split', title: 'Etkinliklerde Yanınızdayız', label: 'ETKİNLİK', image: `${IMG}/kurumsal-2.svg`, reverse: true, paras: ['Konferans, lansman ve şirket etkinliklerinde baristalarımızla birlikte kahve servisi sağlıyoruz.'] },
      { type: 'cta', title: 'Teklif almak ister misiniz?', paras: ['Kurumsal hediye formunu doldurun, ekibimiz size özel teklif hazırlasın.'], button: { text: 'Teklif Al', to: '/kurumsal-hediyeler' }, dark: true }
    ]
  }
}
