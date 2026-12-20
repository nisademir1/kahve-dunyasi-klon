/*
 * Herkese açık sayfalar için başlık, açıklama ve Open Graph etiketlerini tek satırda tanımlar.
 */
interface SeoInput {
  title: string
  description: string
  image?: string
  type?: 'website' | 'article' | 'product'
}

export function usePageSeo(input: SeoInput | (() => SeoInput)) {
  const { siteUrl } = useRuntimeConfig().public
  const route = useRoute()
  const get = () => (typeof input === 'function' ? input() : input)

  useSeoMeta({
    title: () => get().title,
    description: () => get().description,
    ogTitle: () => get().title,
    ogDescription: () => get().description,
    ogType: () => (get().type === 'article' ? 'article' : 'website'),
    ogImage: () => `${siteUrl}${get().image ?? '/img/logo.svg'}`,
    ogUrl: () => `${siteUrl}${route.path}`,
    ogLocale: 'tr_TR',
    twitterCard: 'summary_large_image'
  })
}
