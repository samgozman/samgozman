// The Recurred landing page ships in every language the app does (recurred-ios Localizable.xcstrings).
// English lives at /apps/recurred, every other language at /apps/recurred/<slug>, so a regional
// ad can land on its own language. Support and the privacy policy stay English only.

export type RecurredLocale = {
  /** URL segment, lowercase BCP 47. */
  slug: string
  /** <html lang> and hreflang. */
  lang: string
  dir: 'ltr' | 'rtl'
  /** og:locale. */
  ogLocale: string
  /** The language's own name, for the switcher. */
  name: string
  /** Folder under public/img/recurred/l10n/ holding this language's renders and captures. */
  assets: string
  /** Apple's localized "Download on the App Store" badge, if Apple publishes one (else the English one). */
  badge: boolean
  /** Another language's badge artwork to reuse (public/img/recurred/badges/<file>.svg); defaults to the slug. */
  badgeFile?: string
}

export const RECURRED_LOCALES: RecurredLocale[] = [
  {
    slug: 'en',
    lang: 'en',
    dir: 'ltr',
    ogLocale: 'en_US',
    name: 'English',
    assets: 'en',
    badge: true
  },
  {
    slug: 'ar',
    lang: 'ar',
    dir: 'rtl',
    ogLocale: 'ar_AR',
    name: 'العربية',
    assets: 'ar',
    badge: false
  },
  {
    slug: 'cs',
    lang: 'cs',
    dir: 'ltr',
    ogLocale: 'cs_CZ',
    name: 'Čeština',
    assets: 'cs',
    badge: true
  },
  {
    slug: 'da',
    lang: 'da',
    dir: 'ltr',
    ogLocale: 'da_DK',
    name: 'Dansk',
    assets: 'da',
    badge: true
  },
  {
    slug: 'de',
    lang: 'de',
    dir: 'ltr',
    ogLocale: 'de_DE',
    name: 'Deutsch',
    assets: 'de',
    badge: true
  },
  {
    slug: 'es',
    lang: 'es',
    dir: 'ltr',
    ogLocale: 'es_ES',
    name: 'Español',
    assets: 'es',
    badge: true
  },
  // Mexico's own page: Spanish copy with peso prices and Mexican brands in the captures (the app's
  // es-MX sample market), so Mexican visitors and the Mexico ads don't land on euros and Movistar.
  {
    slug: 'es-mx',
    lang: 'es-MX',
    dir: 'ltr',
    ogLocale: 'es_MX',
    name: 'Español (México)',
    assets: 'es-mx',
    badge: true,
    badgeFile: 'es'
  },
  {
    slug: 'fi',
    lang: 'fi',
    dir: 'ltr',
    ogLocale: 'fi_FI',
    name: 'Suomi',
    assets: 'fi',
    badge: true
  },
  {
    slug: 'fr',
    lang: 'fr',
    dir: 'ltr',
    ogLocale: 'fr_FR',
    name: 'Français',
    assets: 'fr',
    badge: true
  },
  {
    slug: 'he',
    lang: 'he',
    dir: 'rtl',
    ogLocale: 'he_IL',
    name: 'עברית',
    assets: 'he',
    badge: true
  },
  {
    slug: 'hi',
    lang: 'hi',
    dir: 'ltr',
    ogLocale: 'hi_IN',
    name: 'हिन्दी',
    assets: 'hi',
    badge: false
  },
  {
    slug: 'it',
    lang: 'it',
    dir: 'ltr',
    ogLocale: 'it_IT',
    name: 'Italiano',
    assets: 'it',
    badge: true
  },
  {
    slug: 'ja',
    lang: 'ja',
    dir: 'ltr',
    ogLocale: 'ja_JP',
    name: '日本語',
    assets: 'ja',
    badge: true
  },
  {
    slug: 'ko',
    lang: 'ko',
    dir: 'ltr',
    ogLocale: 'ko_KR',
    name: '한국어',
    assets: 'ko',
    badge: true
  },
  {
    slug: 'nb',
    lang: 'nb',
    dir: 'ltr',
    ogLocale: 'nb_NO',
    name: 'Norsk',
    assets: 'nb',
    badge: true
  },
  {
    slug: 'nl',
    lang: 'nl',
    dir: 'ltr',
    ogLocale: 'nl_NL',
    name: 'Nederlands',
    assets: 'nl',
    badge: true
  },
  {
    slug: 'pl',
    lang: 'pl',
    dir: 'ltr',
    ogLocale: 'pl_PL',
    name: 'Polski',
    assets: 'pl',
    badge: true
  },
  {
    slug: 'pt-br',
    lang: 'pt-BR',
    dir: 'ltr',
    ogLocale: 'pt_BR',
    name: 'Português (Brasil)',
    assets: 'pt-br',
    badge: true
  },
  {
    slug: 'ro',
    lang: 'ro',
    dir: 'ltr',
    ogLocale: 'ro_RO',
    name: 'Română',
    assets: 'ro',
    badge: true
  },
  {
    slug: 'ru',
    lang: 'ru',
    dir: 'ltr',
    ogLocale: 'ru_RU',
    name: 'Русский',
    assets: 'ru',
    badge: true
  },
  {
    slug: 'sv',
    lang: 'sv',
    dir: 'ltr',
    ogLocale: 'sv_SE',
    name: 'Svenska',
    assets: 'sv',
    badge: true
  },
  {
    slug: 'tr',
    lang: 'tr',
    dir: 'ltr',
    ogLocale: 'tr_TR',
    name: 'Türkçe',
    assets: 'tr',
    badge: true
  },
  {
    slug: 'uk',
    lang: 'uk',
    dir: 'ltr',
    ogLocale: 'uk_UA',
    name: 'Українська',
    assets: 'uk',
    badge: false
  },
  {
    slug: 'zh-hans',
    lang: 'zh-Hans',
    dir: 'ltr',
    ogLocale: 'zh_CN',
    name: '简体中文',
    assets: 'zh-hans',
    badge: true
  },
  {
    slug: 'zh-hant',
    lang: 'zh-Hant',
    dir: 'ltr',
    ogLocale: 'zh_TW',
    name: '繁體中文',
    assets: 'zh-hant',
    badge: true
  }
]

export const RECURRED_DEFAULT_LOCALE = RECURRED_LOCALES[0]!

export function findRecurredLocale(slug: string) {
  return RECURRED_LOCALES.find((locale) => locale.slug === slug)
}

export function recurredPath(locale: RecurredLocale) {
  return locale.slug === 'en' ? '/apps/recurred' : `/apps/recurred/${locale.slug}`
}

// App Store Connect campaign per page, so installs from each language's page (and the ads that
// land there) show up separately. Lowercase and never renamed: the token is the campaign's key.
// An ad's own token (`?c=`, useRecurredCampaign) replaces the page's.
export function recurredAppStoreUrl(locale: RecurredLocale, adCampaign?: string) {
  const campaign = adCampaign ?? (locale.slug === 'en' ? 'website' : `website-${locale.slug}`)
  return `https://apps.apple.com/app/apple-store/id6783705092?pt=129042193&ct=${campaign}&mt=8`
}

// Recurred's own accounts (recurred-ios marketing/backlinks.md). Linked from every page's footer
// and listed as the app's sameAs; they open without a referrer.
export const RECURRED_SOCIAL = [
  {
    name: 'Instagram',
    icon: 'i-tabler:brand-instagram',
    href: 'https://www.instagram.com/recurred_app/'
  },
  {
    name: 'Facebook',
    icon: 'i-tabler:brand-facebook',
    href: 'https://www.facebook.com/recurredapp/'
  },
  { name: 'YouTube', icon: 'i-tabler:brand-youtube', href: 'https://www.youtube.com/@recurredapp' }
] as const
