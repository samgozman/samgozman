import type { LandingCopy } from '~/utils/recurred/copy/types'
import {
  RECURRED_LOCALES,
  RECURRED_SOCIAL,
  recurredPath,
  type RecurredLocale
} from '~/utils/recurred/locales'

// Head, social and structured data for one language of the landing page. Every language links
// every other (hreflang), English doubling as x-default, so search engines serve each region its
// own page instead of treating them as duplicates.
export function useRecurredLandingSeo(locale: RecurredLocale, copy: LandingCopy) {
  const baseUrl = useRuntimeConfig().public.baseUrl
  const url = `${baseUrl}${recurredPath(locale)}`

  // nuxt.config and the SEO module's site locale both set <html lang="en">. Unhead applies
  // attributes in priority order, the last one winning, so low priority is what lets this page's
  // language override them.
  useHead({ htmlAttrs: { lang: locale.lang, dir: locale.dir } }, { tagPriority: 'low' })
  useHead({
    link: [
      ...RECURRED_LOCALES.map((alternate) => ({
        key: `hreflang-${alternate.slug}`,
        rel: 'alternate',
        hreflang: alternate.lang,
        href: `${baseUrl}${recurredPath(alternate)}`
      })),
      {
        key: 'hreflang-x-default',
        rel: 'alternate',
        hreflang: 'x-default',
        href: `${baseUrl}/apps/recurred`
      }
    ]
  })

  useSeoMeta({
    ogUrl: url,
    ogLocale: locale.ogLocale,
    title: copy.meta.title,
    ogTitle: copy.meta.title,
    twitterTitle: copy.meta.title,
    description: copy.meta.description,
    ogDescription: copy.meta.description,
    twitterDescription: copy.meta.description,
    twitterImageAlt: copy.meta.title
  })

  defineOgImage('Recurred')

  useSchemaOrg([
    defineSoftwareApp({
      '@type': 'MobileApplication',
      name: 'Recurred',
      description: copy.meta.description,
      applicationCategory: 'FinanceApplication',
      operatingSystem: 'iOS 18.0 or later, iPadOS 18.0 or later, macOS 15.0 or later',
      // No softwareVersion: it ships every few days and no rich result uses it,
      // so a hardcoded value would only ever drift out of date.
      downloadUrl: 'https://apps.apple.com/app/id6783705092',
      inLanguage: RECURRED_LOCALES.map((item) => item.lang),
      sameAs: RECURRED_SOCIAL.map((profile) => profile.href),
      featureList: copy.features.items.map((feature) => feature.title),
      offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' }
    }),
    defineWebPage({ '@type': ['WebPage', 'FAQPage'], inLanguage: locale.lang }),
    ...copy.faq.items.map((faq) => defineQuestion({ name: faq.q, acceptedAnswer: faq.a }))
  ])
}
