// The parts of each feature page that don't change with language: its slug, images, icon and the
// pages it links to (2-3 siblings, from the SEO plan's internal-linking map). Images are the files
// in public/img/recurred/l10n/<lang>/, so every language shows its own captures.

export const FEATURE_SLUGS = [
  'free-trial-reminders',
  'payment-calendar',
  'bill-reminders',
  'no-bank-login',
  'optimizer',
  'multi-currency',
  'widgets',
  'iphone-duo',
  'mac-ipad'
] as const

export type FeatureSlug = (typeof FEATURE_SLUGS)[number]

export type FeatureAsset =
  | 'iphone-home'
  | 'iphone-add-subscription'
  | 'iphone-import-describe-result'
  | 'iphone-analytics-calendar'
  | 'iphone-overdue'
  | 'iphone-analytics-trends'
  | 'iphone-optimizer-summary'
  | 'ipad-home'
  | 'mac-home'
  | 'widget-upnext'
  | 'widget-thismonth'
  | 'duo-open'
  | 'duo-folded'

export type FeatureMeta = {
  icon: string
  /** The hero image first, then the images sections show (see sectionImages). */
  assets: [FeatureAsset, ...FeatureAsset[]]
  related: FeatureSlug[]
  /** Which image (index into `assets`) each section shows, -1 for none. Default: section i
   *  shows assets[i + 1]. The copy's alts follow `assets`, so this never touches translations. */
  sectionImages?: number[]
}

export const FEATURE_META: Record<FeatureSlug, FeatureMeta> = {
  'free-trial-reminders': {
    icon: 'i-tabler:hourglass',
    assets: ['iphone-add-subscription', 'iphone-analytics-calendar', 'widget-upnext'],
    related: ['payment-calendar', 'widgets', 'optimizer'],
    sectionImages: [-1, 1, 2]
  },
  'payment-calendar': {
    icon: 'i-tabler:calendar-month',
    assets: ['iphone-analytics-calendar', 'widget-thismonth', 'mac-home'],
    related: ['free-trial-reminders', 'bill-reminders', 'widgets'],
    sectionImages: [-1, 1, 2]
  },
  'bill-reminders': {
    icon: 'i-tabler:receipt',
    assets: ['iphone-overdue', 'iphone-home', 'widget-upnext'],
    related: ['payment-calendar', 'multi-currency', 'free-trial-reminders'],
    sectionImages: [-1, 1, 2]
  },
  'no-bank-login': {
    icon: 'i-tabler:shield-lock',
    assets: ['iphone-import-describe-result', 'iphone-add-subscription', 'ipad-home'],
    related: ['mac-ipad', 'free-trial-reminders', 'optimizer'],
    sectionImages: [1, -1, 2]
  },
  optimizer: {
    icon: 'i-tabler:scissors',
    assets: ['iphone-optimizer-summary', 'iphone-analytics-trends'],
    related: ['free-trial-reminders', 'multi-currency', 'payment-calendar'],
    sectionImages: [-1, 1]
  },
  'multi-currency': {
    icon: 'i-tabler:coins',
    assets: ['iphone-analytics-trends', 'iphone-home'],
    related: ['bill-reminders', 'optimizer', 'mac-ipad']
  },
  widgets: {
    icon: 'i-tabler:layout-grid',
    assets: ['widget-upnext', 'widget-thismonth', 'iphone-home'],
    related: ['free-trial-reminders', 'payment-calendar', 'mac-ipad'],
    sectionImages: [-1, 1]
  },
  'iphone-duo': {
    icon: 'i-tabler:device-mobile',
    assets: ['duo-open', 'duo-folded', 'iphone-analytics-calendar'],
    related: ['mac-ipad', 'payment-calendar', 'widgets'],
    // "Two columns" is the hero's open Duo; the folded one belongs beside "Folded".
    sectionImages: [-1, 1, 2]
  },
  'mac-ipad': {
    icon: 'i-tabler:devices',
    assets: ['mac-home', 'ipad-home', 'duo-open'],
    related: ['iphone-duo', 'no-bank-login', 'widgets'],
    sectionImages: [-1, 1, 2]
  }
}

export const recurredFeaturesPath = (localePath: string) => `${localePath}/features`
export const recurredFeaturePath = (localePath: string, slug: FeatureSlug) =>
  `${localePath}/features/${slug}`
