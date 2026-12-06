// Sitemap entries for the Recurred subsite: the landing, the features hub and each feature page,
// in every language, each listing its translations as hreflang alternates (the same cluster the
// pages declare in their <head>).
//
// lastmod is the date the copy last really changed, not the build time. With ~240 Recurred URLs on
// a personal domain, a lastmod that moved on every deploy would tell Google that every page
// changes constantly, which it learns to ignore (and reads as low-quality churn). Bump the date
// here when the Recurred copy or its screenshots change.
import { FEATURE_SLUGS, recurredFeaturePath, recurredFeaturesPath } from './features/meta'
import { RECURRED_LOCALES, recurredPath, type RecurredLocale } from './locales'

export const RECURRED_CONTENT_UPDATED = '2026-12-06'

type Entry = {
  loc: string
  lastmod: string
  changefreq: 'monthly'
  priority: number
  alternatives: { hreflang: string; href: string }[]
}

function cluster(pathFor: (locale: RecurredLocale) => string, priority: number): Entry[] {
  const alternatives = [
    ...RECURRED_LOCALES.map((locale) => ({ hreflang: locale.lang, href: pathFor(locale) })),
    { hreflang: 'x-default', href: pathFor(RECURRED_LOCALES[0]!) }
  ]
  return RECURRED_LOCALES.map((locale) => ({
    loc: pathFor(locale),
    lastmod: RECURRED_CONTENT_UPDATED,
    changefreq: 'monthly',
    // English first: it is x-default and the version linked from the rest of the site.
    priority: locale.slug === 'en' ? priority : Math.round(priority * 0.8 * 10) / 10,
    alternatives
  }))
}

export function recurredSitemapEntries(): Entry[] {
  return [
    ...cluster((locale) => recurredPath(locale), 0.8),
    ...cluster((locale) => recurredFeaturesPath(recurredPath(locale)), 0.7),
    ...FEATURE_SLUGS.flatMap((slug) =>
      cluster((locale) => recurredFeaturePath(recurredPath(locale), slug), 0.6)
    )
  ]
}
