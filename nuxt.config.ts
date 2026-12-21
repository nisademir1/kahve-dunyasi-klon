// Nuxt yapılandırması: sayfa bazlı render modları (routeRules), çalışma zamanı ayarları ve modüller.
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  modules: ['@pinia/nuxt'],

  // Bileşenler klasör öneki olmadan otomatik içe aktarılır: components/atoms/BaseButton.vue → <BaseButton>
  components: [{ path: '~/components', pathPrefix: false }],

  typescript: {
    strict: true,
    typeCheck: false
  },

  css: ['~/assets/css/fonts.css', '~/assets/css/variables.css', '~/assets/css/base.css', '~/assets/css/utilities.css', '~/assets/css/auth.css'],

  app: {
    head: {
      htmlAttrs: { lang: 'tr' },
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'theme-color', content: '#005e5b' }
      ],
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/img/logo-kd.svg' }]
    },
    pageTransition: { name: 'fade', mode: 'out-in' }
  },

  // Gizli bilgiler .env dosyasından okunur (bkz. .env.example). Repoya anahtar konmaz.
  runtimeConfig: {
    public: {
      apiBase: process.env.NUXT_PUBLIC_API_BASE ?? 'http://localhost:3001/api',
      siteUrl: process.env.NUXT_PUBLIC_SITE_URL ?? 'http://localhost:3000',
      firebase: {
        apiKey: process.env.NUXT_PUBLIC_FIREBASE_API_KEY ?? '',
        authDomain: process.env.NUXT_PUBLIC_FIREBASE_AUTH_DOMAIN ?? '',
        projectId: process.env.NUXT_PUBLIC_FIREBASE_PROJECT_ID ?? '',
        storageBucket: process.env.NUXT_PUBLIC_FIREBASE_STORAGE_BUCKET ?? '',
        messagingSenderId: process.env.NUXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID ?? '',
        appId: process.env.NUXT_PUBLIC_FIREBASE_APP_ID ?? ''
      }
    }
  },

  /*
   * Render stratejisi (gerekçeleri README'de):
   *  SSR  → SEO isteyen, içeriği sık değişen herkese açık sayfalar
   *  SSG  → içeriği nadiren değişen bilgilendirme sayfaları (build sırasında HTML üretilir)
   *  CSR  → kullanıcıya özel, giriş gerektiren sayfalar (SEO gerekmez)
   */
  routeRules: {
    // SSR
    '/': { ssr: true },
    '/kategori/**': { ssr: true },
    '/urun/**': { ssr: true },
    '/arama': { ssr: true },
    '/marka/**': { ssr: true },
    '/kampanya/**': { ssr: true },
    '/blog/**': { ssr: true },
    '/magazalar': { ssr: true },
    // SSG (prerender)
    '/hikayemiz': { prerender: true },
    '/atolye': { prerender: true },
    '/kurumsal-hediyeler': { prerender: true },
    '/franchise': { prerender: true },
    '/kariyer': { prerender: true },
    '/uretim': { prerender: true },
    '/kurumsal-cozumler': { prerender: true },
    // Eski / hedef site adresleri yeni sayfalara yönlendirilir
    '/hakkimizda': { redirect: '/hikayemiz' },
    '/sikca-sorulan-sorular': { redirect: '/sss' },
    '/login': { redirect: '/giris' },
    '/search': { redirect: '/arama' },
    '/sss': { prerender: true },
    '/iletisim': { prerender: true },
    '/gizlilik-politikasi': { prerender: true },
    '/iade-ve-degisim': { prerender: true },
    '/kullanim-kosullari': { prerender: true },
    // CSR
    '/sepet': { ssr: false },
    '/siparis-sorgula': { ssr: false },
    '/odeme/**': { ssr: false },
    '/siparis-onay/**': { ssr: false },
    '/hesabim/**': { ssr: false },
    '/favoriler': { ssr: false },
    '/giris': { ssr: false },
    '/kayit': { ssr: false },
    '/sifremi-unuttum': { ssr: false }
  },

  nitro: {
    prerender: {
      // Bağlantı taraması kapalı: yalnızca SSG olarak işaretlenen sayfalar (ve ana sayfa) önceden üretilir.
      crawlLinks: false,
      failOnError: false
    }
  },

  vite: {
    optimizeDeps: {
      include: ['firebase/app', 'firebase/auth', 'firebase/firestore']
    }
  }
})
