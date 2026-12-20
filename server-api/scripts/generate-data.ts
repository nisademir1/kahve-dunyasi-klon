/*
 * Örnek veri üreticisi.
 * Hedef sitenin verisi KULLANILMAZ: tüm ürünler, markalar, mağazalar ve metinler bu proje için
 * kurgusal olarak üretilir. Görseller de burada çizilen yer tutucu SVG'lerdir.
 *
 * Çalıştırma: npm run data   (server-api/data/*.json ve public/img/** dosyalarını yeniden yazar)
 */
import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import type {
  Banner, BlogPost, Brand, Campaign, Category, Faq, Product, ProductVariant, Shop, ShippingMethod, Workshop
} from '../../types'

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..')
const dataDir = join(root, 'server-api', 'data')
const imgDir = join(root, 'public', 'img')

// Her çalıştırmada aynı veriyi üretmek için basit, tohumlu rastgele sayı üreteci
let seed = 20261219
function rand(): number {
  seed = (seed * 1664525 + 1013904223) % 4294967296
  return seed / 4294967296
}
const pick = <T>(arr: readonly T[]): T => arr[Math.floor(rand() * arr.length)] as T
const between = (min: number, max: number): number => Math.floor(rand() * (max - min + 1)) + min

function slugify(text: string): string {
  const map: Record<string, string> = { ç: 'c', ğ: 'g', ı: 'i', İ: 'i', ö: 'o', ş: 's', ü: 'u' }
  return text
    .toLocaleLowerCase('tr-TR')
    .replace(/[çğıİöşü]/g, (c) => map[c] ?? c)
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

function write(file: string, data: unknown): void {
  writeFileSync(join(dataDir, file), JSON.stringify(data, null, 2) + '\n')
}

function svg(file: string, content: string, w = 600, h = 600): void {
  const path = join(imgDir, file)
  mkdirSync(dirname(path), { recursive: true })
  writeFileSync(path, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${content}</svg>\n`)
}

// ---------------- Kategoriler ----------------
const categoryDefs = [
  { name: 'Hediye Gönder', color: '#6c0733', children: ['Hediye Kutuları', 'Özel Gün'] },
  { name: 'Kahve', color: '#6f4e37', children: ['Türk Kahvesi', 'Filtre Kahve', 'Kapsül Kahve', 'Espresso', 'Salep ve Sıcak Çikolata', 'Hazır Kahveler', 'Şuruplar'] },
  { name: 'Çikolata', color: '#4a2c2a', children: ['Atıştırmalık ve Çikolata', 'Kutu Çikolata', 'Çikolata Kaplılar', 'Fit Lezzetler'] },
  { name: 'Aksesuar', color: '#005e5b', children: ['Fincan ve Kupa', 'Termos', 'Demleme Ekipmanı'] },
  { name: 'Pastacılık', color: '#8b5a2b', children: ['Kakao', 'Kuvertür Çikolata', 'Pul Çikolata'] }
] as const

const categories: Category[] = []
let catId = 1
categoryDefs.forEach((def, i) => {
  const slug = slugify(def.name)
  categories.push({
    id: catId++, slug, name: def.name, parentSlug: null, order: i,
    description: `${def.name} kategorisindeki tüm ürünleri keşfedin.`,
    image: `/img/categories/${slug}.svg`
  })
  def.children.forEach((child, j) => {
    const childSlug = slugify(child)
    categories.push({
      id: catId++, slug: childSlug, name: child, parentSlug: slug, order: j,
      description: `${child} çeşitlerimiz.`,
      image: `/img/categories/sub-${childSlug}.svg`
    })
  })
  svg(`categories/banner-${slug}.svg`, `<defs><linearGradient id="g" x1="0" x2="1"><stop offset="0" stop-color="${def.color}"/><stop offset="1" stop-color="#1f1f1f"/></linearGradient></defs><rect width="1320" height="300" fill="url(#g)"/><circle cx="1120" cy="150" r="190" fill="#fff" opacity=".07"/><circle cx="980" cy="40" r="70" fill="#fff" opacity=".07"/>`, 1320, 300)
  svg(`categories/${slug}.svg`,
    `<rect width="400" height="400" rx="40" fill="#f4eee0"/><circle cx="200" cy="200" r="120" fill="${def.color}" opacity=".9"/><circle cx="200" cy="200" r="70" fill="#fff" opacity=".25"/>`, 400, 400)
})

// ---------------- Markalar (kurgusal) ----------------
const brandDefs = [
  ['Anadolu Kavurma', '#6f4e37'], ['Kakao Atölyesi', '#4a2c2a'], ['Fincan & Köpük', '#005e5b'],
  ['Çekirdek Evi', '#8b5a2b'], ['Bitter Dükkan', '#262626'], ['Sütlü Rüya', '#c0896b'],
  ['Fındık Bahçesi', '#a67c00'], ['Demlik', '#6c0733']
] as const
const brands: Brand[] = brandDefs.map(([name, color], i) => ({
  id: i + 1, slug: slugify(name), name, color,
  logoText: name.split(' ').map((w) => w[0]).join(''),
  description: `${name}, bu projede kullanılan kurgusal bir markadır. Ürünleri özenle seçilmiş malzemelerle hazırlanır.`
}))

// ---------------- Ürün görselleri (yer tutucu SVG) ----------------
type Shape = 'bag' | 'box' | 'cup' | 'bar' | 'jar' | 'capsule'
const shapeFor: Record<string, Shape> = {
  'turk-kahvesi': 'bag', 'filtre-kahve': 'bag', 'kapsul-kahve': 'capsule', espresso: 'bag', 'hazir-kahveler': 'box',
  'atistirmalik-ve-cikolata': 'bar', 'kutu-cikolata': 'box', 'cikolata-kaplilar': 'jar', 'fit-lezzetler': 'bar',
  kakao: 'jar', 'kuvertur-cikolata': 'bar', 'pul-cikolata': 'jar', 'salep-ve-sicak-cikolata': 'jar', suruplar: 'jar',
  'fincan-ve-kupa': 'cup', termos: 'cup', 'demleme-ekipmani': 'cup', 'hediye-kutulari': 'box', 'ozel-gun': 'box'
}
const palette = ['#6f4e37', '#4a2c2a', '#8b5a2b', '#005e5b', '#6c0733', '#a0522d', '#c0896b', '#262626', '#438c8a', '#a67c00']

function drawShape(shape: Shape, color: string, view: number, transparent = false): string {
  const bg = transparent ? 'none' : ['#f6f6f6', '#f4eee0', '#ebfffe'][view] ?? '#f6f6f6'
  const tilt = view === 1 ? ' transform="rotate(-8 300 300)"' : view === 2 ? ' transform="translate(0 20) scale(.92) translate(26 0)"' : ''
  const label = `<rect x="235" y="300" width="130" height="60" rx="8" fill="#fff" opacity=".85"/>`
  const bodies: Record<Shape, string> = {
    bag: `<path d="M200 170h200l20 290a20 20 0 0 1-20 22H200a20 20 0 0 1-20-22z" fill="${color}"/><rect x="200" y="150" width="200" height="30" rx="6" fill="${color}" opacity=".8"/>${label}`,
    box: `<rect x="160" y="200" width="280" height="240" rx="14" fill="${color}"/><rect x="150" y="180" width="300" height="50" rx="10" fill="${color}" opacity=".85"/><rect x="285" y="180" width="30" height="260" fill="#fff" opacity=".5"/>`,
    cup: `<path d="M190 220h220l-25 220a20 20 0 0 1-20 18H235a20 20 0 0 1-20-18z" fill="${color}"/><path d="M405 260c60 0 60 90 0 90" stroke="${color}" stroke-width="22" fill="none"/>${label}`,
    bar: `<rect x="150" y="230" width="300" height="160" rx="12" fill="${color}"/><path d="M150 230h300v40H150z" fill="#fff" opacity=".2"/>${label}`,
    jar: `<rect x="200" y="200" width="200" height="250" rx="30" fill="${color}"/><rect x="215" y="165" width="170" height="45" rx="10" fill="${color}" opacity=".75"/>${label}`,
    capsule: `<rect x="170" y="200" width="260" height="240" rx="18" fill="${color}"/><circle cx="240" cy="300" r="28" fill="#fff" opacity=".6"/><circle cx="300" cy="300" r="28" fill="#fff" opacity=".6"/><circle cx="360" cy="300" r="28" fill="#fff" opacity=".6"/>`
  }
  return `<rect width="600" height="600" fill="${bg}"/><ellipse cx="300" cy="500" rx="170" ry="18" fill="#000" opacity=".08"/><g${tilt}>${bodies[shape]}</g>`
}

const imageCache = new Map<string, string[]>()
function productImages(sub: string, colorIndex: number): string[] {
  const key = `${sub}-${colorIndex}`
  const cached = imageCache.get(key)
  if (cached) return cached
  const shape = shapeFor[sub] ?? 'box'
  const color = palette[colorIndex % palette.length] ?? '#6f4e37'
  const files = [0, 1, 2].map((view) => {
    const file = `products/${key}-${view + 1}.svg`
    svg(file, drawShape(shape, color, view))
    return `/img/${file}`
  })
  imageCache.set(key, files)
  return files
}

// ---------------- Ürünler ----------------
interface Template { names: string[]; sizes: string[]; base: [number, number]; desc: string }
const templates: Record<string, Template> = {
  'turk-kahvesi': { names: ['Orta Kavrulmuş Türk Kahvesi', 'Çok Kavrulmuş Türk Kahvesi', 'Damla Sakızlı Türk Kahvesi', 'Dibek Kahvesi', 'Menengiç Kahvesi'], sizes: ['100 g', '250 g'], base: [90, 260], desc: 'İnce öğütülmüş, bol köpüklü bir fincan için hazırlanmış Türk kahvesi.' },
  'filtre-kahve': { names: ['Kolombiya Filtre Kahve', 'Etiyopya Filtre Kahve', 'Brezilya Filtre Kahve', 'Guatemala Filtre Kahve', 'Fındık Aromalı Filtre Kahve', 'Karamel Aromalı Filtre Kahve'], sizes: ['250 g', '1 kg'], base: [280, 1200], desc: 'Filtre kahve makinesi ve French press için uygun öğütülmüş kahve.' },
  'kapsul-kahve': { names: ['Yoğun Kapsül Kahve', 'Yumuşak İçimli Kapsül Kahve', 'Lungo Kapsül Kahve', 'Kafeinsiz Kapsül Kahve'], sizes: ['10\'lu', '20\'li'], base: [220, 420], desc: 'Kapsül kahve makineleriyle uyumlu, tek kullanımlık porsiyonlar.' },
  espresso: { names: ['Espresso Çekirdek', 'Espresso Blend', 'Ristretto Çekirdek'], sizes: ['250 g', '1 kg'], base: [350, 1400], desc: 'Espresso makineleri için dengeli gövdeye sahip çekirdek kahve.' },
  'hazir-kahveler': { names: ['3\'ü 1 Arada Klasik', '2\'si 1 Arada', '3\'ü 1 Arada Fındıklı', 'Sütlü Köpüklü Hazır Kahve'], sizes: ['20\'li', '40\'lı'], base: [180, 420], desc: 'Sıcak suyla saniyeler içinde hazırlanan pratik kahve.' },
  'atistirmalik-ve-cikolata': { names: ['Bitter Tablet Çikolata', 'Sütlü Tablet Çikolata', 'Fındıklı Tablet Çikolata', 'Antep Fıstıklı Tablet Çikolata', 'Beyaz Tablet Çikolata'], sizes: ['80 g', '200 g'], base: [70, 240], desc: 'Yüksek kakao oranlı, ince dokulu tablet çikolata.' },
  'kutu-cikolata': { names: ['Karışık Çikolata Kutusu', 'Pralin Kutusu', 'Madlen Çikolata Kutusu', 'Trüf Kutusu'], sizes: ['250 g', '500 g'], base: [300, 900], desc: 'Farklı dolgulu çikolatalardan oluşan hediyelik kutu.' },
  'cikolata-kaplilar': { names: ['Çikolata Kaplı Fındık', 'Çikolata Kaplı Badem', 'Çikolata Kaplı Kahve Çekirdeği', 'Çikolata Kaplı Portakal'], sizes: ['150 g', '300 g'], base: [120, 380], desc: 'Kuruyemiş ve meyvelerin çikolatayla buluştuğu atıştırmalık.' },
  'fit-lezzetler': { names: ['Şeker İlavesiz Bitter', 'Proteinli Çikolata Bar', 'Hurmalı Bar'], sizes: ['40 g', '6\'lı'], base: [50, 260], desc: 'Şeker ilavesiz ve dengeli atıştırmalık seçenekleri.' },
  kakao: { names: ['Saf Kakao', 'Alkali Kakao'], sizes: ['200 g', '500 g'], base: [120, 320], desc: 'Pasta ve içecek hazırlamak için yoğun aromalı kakao tozu.' },
  'kuvertur-cikolata': { names: ['Bitter Kuvertür', 'Sütlü Kuvertür', 'Beyaz Kuvertür'], sizes: ['500 g', '1 kg'], base: [220, 600], desc: 'Kaplama ve dekor için kolay eriyen kuvertür çikolata.' },
  'pul-cikolata': { names: ['Bitter Pul Çikolata', 'Sütlü Pul Çikolata'], sizes: ['200 g'], base: [90, 160], desc: 'Kek ve kurabiyeler için damla çikolata.' },
  'salep-ve-sicak-cikolata': { names: ['Geleneksel Salep', 'Tarçınlı Salep', 'Sıcak Çikolata', 'Bitter Sıcak Çikolata', 'Beyaz Sıcak Çikolata'], sizes: ['250 g', '400 g'], base: [150, 300], desc: 'Sütle hazırlanan, kış günlerinin sıcak içeceği.' },
  suruplar: { names: ['Karamel Şurup', 'Vanilya Şurup', 'Fındık Şurup', 'Çikolata Şurup'], sizes: ['250 ml', '700 ml'], base: [180, 380], desc: 'Kahve ve tatlılara aroma katmak için şurup.' },
  'fincan-ve-kupa': { names: ['Türk Kahvesi Fincanı İkili', 'Porselen Kupa', 'Çift Cidarlı Bardak', 'Espresso Fincan Seti'], sizes: ['Standart'], base: [250, 750], desc: 'Kahve keyfini tamamlayan şık servis ürünleri.' },
  termos: { names: ['Paslanmaz Çelik Termos', 'Seyahat Bardağı', 'Mini Termos'], sizes: ['350 ml', '500 ml'], base: [350, 800], desc: 'İçeceğinizin sıcaklığını saatlerce koruyan termos.' },
  'demleme-ekipmani': { names: ['French Press', 'Bakır Cezve', 'Dripper Seti', 'Manuel Kahve Değirmeni'], sizes: ['Standart'], base: [300, 1200], desc: 'Evde kahve demlemek için gerekli ekipmanlar.' },
  'hediye-kutulari': { names: ['Kahve Severler Hediye Kutusu', 'Çikolata Severler Hediye Kutusu', 'Yılbaşı Hediye Kutusu', 'Teşekkürler Hediye Kutusu'], sizes: ['Standart', 'Büyük'], base: [450, 2500], desc: 'Kahve ve çikolatadan oluşan özenle hazırlanmış hediye kutusu.' },
  'ozel-gun': { names: ['Doğum Günü Kutusu', 'Geçmiş Olsun Kutusu', 'Öğretmenler Günü Kutusu'], sizes: ['Standart'], base: [200, 700], desc: 'Özel günler için mesaj kartlı hediyelik ürünler.' }
}

const badgePool = [
  { text: 'Yeni', color: '#01a49f' }, { text: 'Online Özel', color: '#6c0733' },
  { text: 'Çok Satan', color: '#d6a81c' }, { text: 'İndirim', color: '#e02d3c' }
]

const products: Product[] = []
let productId = 1
const subcats = categories.filter((c) => c.parentSlug)
// Her alt kategoriden sırayla ürün üret; toplam 120 ürün
outer: for (let round = 0; round < 10; round++) {
  for (const sub of subcats) {
    const t = templates[sub.slug]
    if (!t) continue
    const name = t.names[round % t.names.length]
    if (!name || round >= t.names.length * t.sizes.length) continue
    const size = t.sizes[Math.floor(round / t.names.length) % t.sizes.length] ?? ''
    const fullName = size === 'Standart' ? name : `${name} ${size}`
    if (products.some((p) => p.name === fullName)) continue
    const price = Math.round(between(t.base[0], t.base[1]) / 5) * 5
    const discounted = rand() < 0.25
    const variants: ProductVariant[] = sub.parentSlug === 'kahve' && sub.slug !== 'kapsul-kahve' && sub.slug !== 'hazir-kahveler'
      ? [
          { id: 'cekirdek', label: 'Çekirdek', priceDiff: 0, stock: between(0, 40) },
          { id: 'filtre', label: 'Filtre Makinesi İçin', priceDiff: 0, stock: between(5, 40) },
          { id: 'french-press', label: 'French Press İçin', priceDiff: 10, stock: between(0, 30) }
        ]
      : []
    const badges = [] as Product['badges']
    if (rand() < 0.2) badges.push(pick(badgePool))
    if (discounted) badges.push({ text: 'İndirim', color: '#e02d3c' })
    const brand = pick(brands)
    const id = productId++
    products.push({
      id,
      slug: `${slugify(fullName)}-${id}`,
      name: fullName,
      shortDescription: t.desc,
      description: `${t.desc} ${brand.name} tarafından hazırlanan bu ürün, günlük kullanım ve hediye için uygundur. Serin ve kuru bir yerde, ağzı kapalı olarak saklayınız. (Örnek ürün açıklamasıdır.)`,
      categorySlug: sub.parentSlug ?? sub.slug,
      subcategorySlug: sub.slug,
      brandSlug: brand.slug,
      price,
      oldPrice: discounted ? Math.round((price * 1.25) / 5) * 5 : null,
      images: productImages(sub.slug, between(0, palette.length - 1)),
      badges: badges.filter((b, i, arr) => arr.findIndex((x) => x.text === b.text) === i),
      variants,
      // Yorumlar Firestore'dan gelir; katalogda başlangıç değeri 0'dır ("Henüz Yok!")
      rating: 0,
      reviewCount: 0,
      stock: rand() < 0.08 ? 0 : between(3, 120),
      tags: [sub.name.toLocaleLowerCase('tr-TR'), brand.name.toLocaleLowerCase('tr-TR')],
      campaignSlugs: [],
      details: [
        { label: 'Marka', value: brand.name },
        { label: 'Miktar', value: size },
        { label: 'Menşei', value: pick(['Türkiye', 'Kolombiya', 'Brezilya', 'Etiyopya', 'Fildişi Sahili']) },
        { label: 'Saklama Koşulu', value: 'Serin ve kuru yerde muhafaza ediniz.' }
      ],
      createdAt: new Date(Date.UTC(2026, between(0, 11), between(1, 28))).toISOString(),
      salesCount: between(0, 5000)
    })
    if (products.length >= 120) break outer
  }
}

// Alt kategori ikonları (menüdeki küçük kutular)
for (const sub of categories.filter((c) => c.parentSlug)) {
  const parent = categoryDefs.find((d) => slugify(d.name) === sub.parentSlug)
  svg(`categories/sub-${sub.slug}.svg`, drawShape(shapeFor[sub.slug] ?? 'box', parent?.color ?? '#6f4e37', 0, true))
}

// ---------------- Kampanyalar ----------------
const campaignDefs = [
  { title: 'Yılbaşı Lezzetleri', discountText: 'Seçili ürünlerde %20', filter: (p: Product) => p.categorySlug === 'hediye-gonder' || p.subcategorySlug === 'kutu-cikolata', color: '#6c0733' },
  { title: 'Kahve Haftası', discountText: '2. üründe %50', filter: (p: Product) => p.categorySlug === 'kahve', color: '#6f4e37' },
  { title: '3 Al 2 Öde', discountText: 'Tablet çikolatalarda', filter: (p: Product) => p.subcategorySlug === 'atistirmalik-ve-cikolata', color: '#4a2c2a' },
  { title: 'Kış Sıcakları', discountText: 'Sıcak içeceklerde %15', filter: (p: Product) => p.subcategorySlug === 'salep-ve-sicak-cikolata' || p.subcategorySlug === 'suruplar', color: '#a0522d' }
]
const campaigns: Campaign[] = campaignDefs.map((def, i) => {
  const slug = slugify(def.title)
  const items = products.filter(def.filter)
  items.forEach((p) => p.campaignSlugs.push(slug))
  svg(`banners/kampanya-${slug}.svg`,
    `<defs><linearGradient id="g" x1="0" x2="1"><stop offset="0" stop-color="${def.color}"/><stop offset="1" stop-color="#262626"/></linearGradient></defs><rect width="1320" height="400" fill="url(#g)"/><circle cx="1100" cy="200" r="150" fill="#fff" opacity=".08"/><circle cx="1180" cy="90" r="60" fill="#fff" opacity=".08"/>`, 1320, 400)
  return {
    id: i + 1, slug, title: def.title, discountText: def.discountText,
    description: `${def.title} kampanyası kapsamındaki ürünleri keşfedin. Kampanya koşulları örnek amaçlıdır.`,
    image: `/img/banners/kampanya-${slug}.svg`,
    startsAt: '2026-12-01T00:00:00.000Z', endsAt: '2027-01-31T23:59:59.000Z',
    productIds: items.map((p) => p.id)
  }
})

// ---------------- Bannerlar ----------------
const bannerDefs: Array<Omit<Banner, 'id' | 'image' | 'mobileImage'> & { color: string }> = [
  { title: 'Kahvenin En Taze Hali', subtitle: 'Günlük kavrulan çekirdekler kapınızda', buttonText: 'Kahveleri Keşfet', link: '/kategori/kahve', placement: 'hero', color: '#6f4e37' },
  { title: 'Yılbaşına Özel Kutular', subtitle: 'Sevdiklerinize lezzetli bir sürpriz', buttonText: 'Hediyeleri Gör', link: '/kampanya/yilbasi-lezzetleri', placement: 'hero', color: '#6c0733' },
  { title: 'Gerçek Çikolata', subtitle: 'Yüksek kakao oranlı tabletler', buttonText: 'Çikolatalar', link: '/kategori/cikolata', placement: 'hero', color: '#4a2c2a' },
  { title: 'Kahve Haftası', subtitle: '2. üründe %50 indirim', buttonText: 'İncele', link: '/kampanya/kahve-haftasi', placement: 'news', color: '#005e5b' },
  { title: 'Kış Sıcakları', subtitle: 'Salep ve sıcak çikolata', buttonText: 'İncele', link: '/kampanya/kis-sicaklari', placement: 'news', color: '#a0522d' },
  { title: 'Atölyelerimize Katılın', subtitle: 'Kahve ve çikolata atölyeleri', buttonText: 'İncele', link: '/atolye', placement: 'news', color: '#438c8a' },
  { title: 'Uygulamayı İndirin', subtitle: 'Size özel fırsatlar uygulamada', buttonText: 'Detaylar', link: '/kampanya', placement: 'promo', color: '#262626' }
]
const banners: Banner[] = bannerDefs.map((b, i) => {
  const file = `banners/banner-${i + 1}`
  svg(`${file}.svg`, `<defs><linearGradient id="g" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="${b.color}"/><stop offset="1" stop-color="#1a1a1a"/></linearGradient></defs><rect width="1440" height="560" fill="url(#g)"/><circle cx="1120" cy="280" r="220" fill="#fff" opacity=".07"/><circle cx="1240" cy="120" r="90" fill="#fff" opacity=".07"/><circle cx="980" cy="460" r="60" fill="#fff" opacity=".07"/>`, 1440, 560)
  svg(`${file}-m.svg`, `<defs><linearGradient id="g" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="${b.color}"/><stop offset="1" stop-color="#1a1a1a"/></linearGradient></defs><rect width="750" height="900" fill="url(#g)"/><circle cx="560" cy="680" r="200" fill="#fff" opacity=".07"/>`, 750, 900)
  const { color: _c, ...rest } = b
  return { id: i + 1, ...rest, image: `/img/${file}.svg`, mobileImage: `/img/${file}-m.svg` }
})

// ---------------- Blog (özgün örnek metinler) ----------------
const blogDefs: Array<[string, string, string, string[]]> = [
  ['Çikolatanın Tarihçesi', 'Çikolata', '2026-11-20', [
    'Çikolatanın hikâyesi binlerce yıl önce Orta Amerika’da başlar. Olmekler, Mayalar ve Aztekler kakao çekirdeklerini öğütüp suyla ve baharatlarla karıştırarak acı bir içecek hazırlardı.',
    '16. yüzyılda Avrupa’ya ulaşan kakao, şeker ve vanilyayla tatlandırılarak saray çevrelerinde sevilen bir içeceğe dönüştü.',
    '19. yüzyılda kakao yağını ayırma yöntemlerinin geliştirilmesiyle katı çikolata üretildi ve çikolata bugün bildiğimiz hâlini aldı.']],
  ['Evde Filtre Kahve Nasıl Yapılır?', 'Tarif', '2026-11-02', [
    'Evde filtre kahve hazırlamak için karmaşık ekipmanlara ihtiyacınız yok; birkaç temel kurala dikkat etmeniz yeterli.',
    'Her 250 ml su için yaklaşık 15 gram orta incelikte öğütülmüş kahve iyi bir başlangıçtır. Suyun 90-96 derece aralığında olması idealdir.',
    'Filtre kâğıdını önce ıslatın, kahveyi ekleyip 30 saniye demlendirin, ardından kalan suyu yavaşça dökün.']],
  ['Kahvenizi Nasıl Saklamalısınız?', 'Kahve', '2026-10-18', [
    'Hava, nem, ışık ve ısı kahvenin aromasını kısa sürede kaybetmesine neden olur.',
    'Kahvenizi ağzı sıkıca kapanan, ışık geçirmeyen bir kapta ve serin bir dolapta saklayın.',
    'Mümkünse çekirdek alıp demlemeden hemen önce öğütün.']],
  ['Türk Kahveli Kek', 'Tarif', '2026-10-05', [
    'Türk kahvesinin aromasını keklere taşıyan pratik bir tarif.',
    'Malzemeler: 3 yumurta, 1 su bardağı şeker, 1 su bardağı süt, yarım su bardağı sıvı yağ, 2 yemek kaşığı Türk kahvesi, 2,5 su bardağı un, 1 paket kabartma tozu.',
    'Yumurta ve şekeri çırpın, sıvıları ve kahveyi ekleyin, unu katıp 170 derecede 40 dakika pişirin.']],
  ['Kahve ve Çikolata Eşleştirme Rehberi', 'Çikolata', '2026-09-22', [
    'Meyvemsi kahveler, yüksek kakao oranlı çikolatalarla dengeli bir eşleşme oluşturur.',
    'Gövdeli ve fındık notalı kahveler ise sütlü ya da karamel notalı çikolatalarla uyum sağlar.',
    'Önce kahveden bir yudum alın, ardından çikolatayı ağzınızda eritin ve tatların nasıl birleştiğini gözlemleyin.']],
  ['Kahve Posasıyla Geri Dönüşüm', 'Haberler', '2026-09-01', [
    'Demlenen kahvelerden geriye kalan posa, doğru değerlendirildiğinde çöp olmaktan çıkar.',
    'Kurutulan posa bitkiler için gübre, doğal bir koku giderici ya da el yapımı ürünlerde dolgu malzemesi olarak kullanılabilir.',
    'Küçük alışkanlıklarla atığı azaltmak, sürdürülebilir bir yaşamın ilk adımıdır.']],
  ['Kış İçin Sıcak Çikolata Tarifi', 'Tarif', '2026-12-10', [
    'Soğuk günlerin vazgeçilmezi sıcak çikolatayı evde kolayca hazırlayabilirsiniz.',
    'Bir bardak sütü ısıtın, 40 gram bitter çikolatayı ekleyip eriyene kadar karıştırın, isteğe göre bir tutam tarçın ekleyin.',
    'Üzerine köpürtülmüş süt ekleyerek servis edin.']],
  ['Kapsül Kahve Rehberi', 'Kahve', '2026-08-14', [
    'Kapsül kahve, yoğun sabahlar için en pratik çözümlerden biridir.',
    'Yoğun gövdeli espressolardan yumuşak içimli seçeneklere kadar farklı yoğunlukları deneyerek damak zevkinizi bulabilirsiniz.',
    'Süt ekleyerek latte veya cappuccino gibi içecekleri de evde hazırlayabilirsiniz.']]
]
const blogColors = ['#4a2c2a', '#6f4e37', '#005e5b', '#8b5a2b', '#6c0733', '#438c8a', '#a0522d', '#262626']
const blog: BlogPost[] = blogDefs.map(([title, category, date, paragraphs], i) => {
  const slug = slugify(title)
  svg(`blog/${slug}.svg`, `<rect width="900" height="415" fill="${blogColors[i % blogColors.length]}"/><circle cx="700" cy="210" r="150" fill="#fff" opacity=".1"/><circle cx="160" cy="90" r="70" fill="#fff" opacity=".08"/>`, 900, 415)
  return { id: i + 1, slug, title, category, date, image: `/img/blog/${slug}.svg`, paragraphs }
})

// ---------------- Mağazalar (kurgusal adresler) ----------------
const cities: Record<string, string[]> = {
  İstanbul: ['Kadıköy', 'Beşiktaş', 'Şişli', 'Üsküdar', 'Bakırköy', 'Ataşehir', 'Beylikdüzü'],
  Ankara: ['Çankaya', 'Yenimahalle', 'Keçiören'],
  İzmir: ['Konak', 'Karşıyaka', 'Bornova'],
  Bursa: ['Nilüfer', 'Osmangazi'],
  Antalya: ['Muratpaşa', 'Konyaaltı'],
  Yalova: ['Merkez'],
  Eskişehir: ['Tepebaşı', 'Odunpazarı'],
  Trabzon: ['Ortahisar']
}
const shops: Shop[] = []
let shopId = 1
for (const [city, districts] of Object.entries(cities)) {
  for (const district of districts) {
    const count = city === 'İstanbul' ? 2 : 1
    for (let i = 0; i < count; i++) {
      shops.push({
        id: shopId++,
        name: `${district} ${pick(['Çarşı', 'Meydan', 'Sahil', 'Park', 'Cadde'])}`,
        city, district,
        address: `Örnek Mah. ${between(1, 99)}. Sok. No:${between(1, 60)} ${district}/${city}`,
        hours: pick(['08:00 - 22:00', '09:00 - 23:00', '10:00 - 22:00']),
        phone: `0 (850) 000 ${String(between(10, 99))} ${String(between(10, 99))}`,
        concept: pick(['magaza', 'magaza', 'magaza', 'atolye', 'paket', 'fabrika'] as const)
      })
    }
  }
}

// ---------------- SSS ----------------
const faqs: Faq[] = [
  ['Üyelik', 'Üye olmadan alışveriş yapabilir miyim?', 'Sepetinize üye olmadan ürün ekleyebilirsiniz. Siparişi tamamlamak ve takip edebilmek için ödeme adımında giriş yapmanız ya da üye olmanız gerekir.'],
  ['Üyelik', 'Şifremi unuttum, ne yapmalıyım?', 'Giriş sayfasındaki "Şifremi Unuttum" bağlantısından e-posta adresinizi girerek sıfırlama bağlantısı alabilirsiniz.'],
  ['Üyelik', 'Üyelik bilgilerimi nasıl güncellerim?', 'Hesabım > Profilim sayfasından ad, soyad ve telefon bilgilerinizi güncelleyebilirsiniz.'],
  ['Sipariş', 'Siparişimi nasıl takip ederim?', 'Hesabım > Siparişlerim sayfasından siparişinizin durumunu görebilirsiniz.'],
  ['Sipariş', 'Siparişimi iptal edebilir miyim?', 'Kargoya verilmemiş siparişlerinizi müşteri hizmetlerimizle iletişime geçerek iptal ettirebilirsiniz.'],
  ['Sipariş', 'Minimum sipariş tutarı var mı?', 'Minimum sipariş tutarı yoktur; belirli tutarın üzerindeki siparişlerde kargo ücretsizdir.'],
  ['Kargo', 'Kargo ücreti ne kadar?', 'Standart kargo ücreti ödeme adımında gösterilir. 1.250 TL ve üzeri siparişlerde kargo ücretsizdir.'],
  ['Kargo', 'Siparişim ne zaman elime ulaşır?', 'Siparişler genellikle 1-3 iş günü içinde kargoya verilir ve bulunduğunuz bölgeye göre 1-4 iş gününde teslim edilir.'],
  ['Ödeme', 'Hangi ödeme yöntemlerini kullanabilirim?', 'Kredi kartı, banka kartı ve kapıda ödeme seçeneklerini kullanabilirsiniz. (Bu projede ödeme simülasyondur.)'],
  ['Ödeme', 'Kart bilgilerim saklanıyor mu?', 'Hayır. Kart bilgileriniz saklanmaz; bu projede yalnızca kartın son dört hanesi siparişte gösterilir.'],
  ['İade', 'İade süresi ne kadar?', 'Açılmamış ve kullanılmamış ürünleri teslim tarihinden itibaren 14 gün içinde iade edebilirsiniz.'],
  ['İade', 'Gıda ürünlerini iade edebilir miyim?', 'Hijyen nedeniyle ambalajı açılmış gıda ürünleri iade alınmaz; hasarlı ürünler için müşteri hizmetlerine başvurabilirsiniz.']
].map(([topic, question, answer], i) => ({ id: i + 1, topic: topic ?? '', question: question ?? '', answer: answer ?? '' }))

// ---------------- Kargo seçenekleri ----------------
const shippingMethods: ShippingMethod[] = [
  { id: 'standart', name: 'Standart Kargo', description: '1-4 iş gününde teslimat', price: 79.9, freeOver: 1250, estimatedDays: '1-4 iş günü' },
  { id: 'hizli', name: 'Hızlı Kargo', description: 'Ertesi gün teslimat (seçili iller)', price: 149.9, freeOver: null, estimatedDays: '1 iş günü' },
  { id: 'magaza', name: 'Mağazadan Teslim Al', description: 'Seçtiğiniz mağazadan ücretsiz teslim alın', price: 0, freeOver: null, estimatedDays: '2-3 iş günü' }
]

// ---------------- Atölyeler (kurgusal) ----------------
const workshopDefs: Array<[string, string, string, string, string[], number]> = [
  ['Yetişkinler İçin Çikolata Atölyesi', 'Kadıköy Atölye', 'İstanbul', '2 saat', ['Cumartesi 14:00', 'Pazar 14:00'], 950],
  ['Çocuklar İçin Çikolata Atölyesi', 'Kadıköy Atölye', 'İstanbul', '1,5 saat', ['Cumartesi 11:00'], 650],
  ['Evde Filtre Kahve Atölyesi', 'Çankaya Atölye', 'Ankara', '2 saat', ['Pazar 13:00'], 750],
  ['Türk Kahvesi Pişirme Atölyesi', 'Konak Atölye', 'İzmir', '1,5 saat', ['Cumartesi 15:00'], 600],
  ['Pasta ve Kurabiye Atölyesi', 'Kadıköy Atölye', 'İstanbul', '3 saat', ['Pazar 16:00'], 1100],
  ['Latte Art Atölyesi', 'Merkez Atölye', 'Yalova', '2 saat', ['Cumartesi 17:00'], 850]
]
const workshops: Workshop[] = workshopDefs.map(([title, place, district, duration, dates, price], i) => {
  svg(`workshops/atolye-${i + 1}.svg`, `<defs><linearGradient id="g" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="${blogColors[i % blogColors.length]}"/><stop offset="1" stop-color="#1f1f1f"/></linearGradient></defs><rect width="600" height="600" fill="url(#g)"/><circle cx="420" cy="200" r="140" fill="#fff" opacity=".08"/><rect x="200" y="300" width="200" height="110" rx="14" fill="#fff" opacity=".85"/><rect x="220" y="270" width="160" height="40" rx="10" fill="#fff" opacity=".6"/>`, 600, 600)
  return { id: i + 1, title, place, district, image: `/img/workshops/atolye-${i + 1}.svg`, duration, dates, price, capacity: 12 }
})
svg('workshops/top.svg', `<rect width="720" height="560" rx="20" fill="#f4eee0"/><circle cx="360" cy="280" r="190" fill="#6f4e37"/><circle cx="360" cy="280" r="120" fill="#4a2c2a"/><path d="M300 290h120v40a60 60 0 0 1-120 0z" fill="#fff"/>`, 720, 560)
svg('workshops/pastry.svg', `<rect width="600" height="420" rx="20" fill="#ebfffe"/><circle cx="300" cy="230" r="150" fill="#6c0733" opacity=".9"/><rect x="190" y="210" width="220" height="90" rx="12" fill="#fff"/><path d="M190 210c40-50 180-50 220 0" fill="#f2c230"/>`, 600, 420)
svg('workshops/sec-bg.svg', `<rect width="1440" height="600" fill="#f6f6f6"/><circle cx="1300" cy="100" r="220" fill="#ececec"/><circle cx="120" cy="560" r="160" fill="#ececec"/>`, 1440, 600)

// Logo: projeye özgü basit bir amblem (hedef sitenin logosu kullanılmaz)
svg('logo.svg', '<circle cx="60" cy="60" r="56" fill="#005e5b"/><circle cx="60" cy="60" r="44" fill="none" stroke="#fff" stroke-width="3"/><path d="M42 70c0-14 8-26 18-26s18 12 18 26" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M60 44v30" stroke="#fff" stroke-width="4" stroke-linecap="round"/>', 120, 120)

mkdirSync(dataDir, { recursive: true })
write('categories.json', categories)
write('brands.json', brands)
write('products.json', products)
write('campaigns.json', campaigns)
write('banners.json', banners)
write('blog.json', blog)
write('shops.json', shops)
write('faqs.json', faqs)
write('shipping-methods.json', shippingMethods)
write('workshops.json', workshops)

console.log(`Veri üretildi: ${products.length} ürün, ${categories.length} kategori, ${brands.length} marka, ${campaigns.length} kampanya, ${shops.length} mağaza`)
