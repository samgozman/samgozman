import type { FeaturesCopy } from '~/utils/recurred/features/types'
import {
  recurredFeaturePath,
  recurredFeaturesPath,
  type FeatureSlug
} from '~/utils/recurred/features/meta'
import {
  RECURRED_LOCALES,
  RECURRED_SOCIAL,
  recurredPath,
  type RecurredLocale
} from '~/utils/recurred/locales'

// Head and structured data for the features hub (slug null) or one feature page, in one language:
// the same language/hreflang treatment as the landing (useRecurredLandingSeo.ts), plus a
// BreadcrumbList and the page's own FAQ.
export function useRecurredFeatureSeo(
  locale: RecurredLocale,
  features: FeaturesCopy,
  slug: FeatureSlug | null
) {
  const baseUrl = useRuntimeConfig().public.baseUrl
  const pathFor = (item: RecurredLocale) =>
    slug ? recurredFeaturePath(recurredPath(item), slug) : recurredFeaturesPath(recurredPath(item))
  const english = RECURRED_LOCALES[0]!
  const page = slug ? features.pages[slug] : null
  const title = page ? page.metaTitle : features.hub.metaTitle
  const description = page ? page.metaDescription : features.hub.metaDescription
  const faq = page ? page.faq : features.hub.faq

  // Low priority so this page's language wins over nuxt.config's lang="en" (see the landing's).
  useHead({ htmlAttrs: { lang: locale.lang, dir: locale.dir } }, { tagPriority: 'low' })
  useHead({
    link: [
      ...RECURRED_LOCALES.map((alternate) => ({
        key: `hreflang-${alternate.slug}`,
        rel: 'alternate',
        hreflang: alternate.lang,
        href: `${baseUrl}${pathFor(alternate)}`
      })),
      {
        key: 'hreflang-x-default',
        rel: 'alternate',
        hreflang: 'x-default',
        href: `${baseUrl}${pathFor(english)}`
      }
    ]
  })

  useSeoMeta({
    ogUrl: `${baseUrl}${pathFor(locale)}`,
    ogLocale: locale.ogLocale,
    title,
    ogTitle: title,
    twitterTitle: title,
    description,
    ogDescription: description,
    twitterDescription: description,
    twitterImageAlt: title
  })

  defineOgImage('Recurred')

  const home = recurredPath(locale)
  const crumbs = [
    { name: 'Recurred', item: `${baseUrl}${home}` },
    { name: features.ui.features, item: `${baseUrl}${recurredFeaturesPath(home)}` },
    ...(page ? [{ name: page.name, item: `${baseUrl}${pathFor(locale)}` }] : [])
  ]

  useSchemaOrg([
    defineSoftwareApp({
      '@type': 'MobileApplication',
      name: 'Recurred',
      applicationCategory: 'FinanceApplication',
      operatingSystem: 'iOS 18.0 or later, iPadOS 18.0 or later, macOS 15.0 or later',
      downloadUrl: 'https://apps.apple.com/app/id6783705092',
      sameAs: RECURRED_SOCIAL.map((profile) => profile.href),
      offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' }
    }),
    defineBreadcrumb({
      itemListElement: crumbs.map((crumb) => ({ name: crumb.name, item: crumb.item }))
    }),
    defineWebPage({ '@type': ['WebPage', 'FAQPage'], inLanguage: locale.lang }),
    ...faq.map((item) => defineQuestion({ name: item.q, acceptedAnswer: item.a }))
  ])
}
