// Every visible string on the Recurred landing page, one file per language (en.ts is the source).
// In `title` fields, *asterisks* mark the phrase drawn in the accent colour: keep them around the
// equivalent phrase when translating, or drop them if no phrase fits.

export type Feature = {
  /** The 3D phone still it sits on: public/img/recurred/l10n/<slug>/iphone-<screen>.webp. */
  screen:
    | 'add-subscription'
    | 'import-describe-result'
    | 'analytics-calendar'
    | 'overdue'
    | 'analytics-trends'
    | 'optimizer-summary'
  title: string
  text: string
  alt: string
}

export type LandingCopy = {
  meta: { title: string; description: string }
  nav: { features: string; privacy: string; support: string; language: string }
  hero: {
    eyebrow: string
    title: string
    text: string
    /** Three short proof chips under the App Store button. */
    chips: [string, string, string]
    /** One short line beside the App Store button saying it is free. */
    note: string
    alt: string
  }
  /** The alt text of the localized App Store badge. */
  badgeAlt: string
  /** label names the video; play / pause name its button. */
  tour: { title: string; text: string; label: string; play: string; pause: string }
  /** learnMore links each card to its feature page; all links the features hub. */
  features: { title: string; items: Feature[]; learnMore: string; all: string }
  reminders: { title: string; text: string; upNextAlt: string; thisMonthAlt: string }
  devices: { title: string; text: string; macAlt: string; ipadAlt: string; iphoneAlt: string }
  /** The iPhone Duo section: its unfold video, folded and open. */
  duo: {
    eyebrow: string
    title: string
    text: string
    points: [string, string, string]
    videoLabel: string
    foldedAlt: string
    openAlt: string
  }
  privacy: { title: string; text: string; points: [string, string, string, string]; link: string }
  languages: { title: string; text: string }
  faq: { title: string; items: { q: string; a: string }[] }
  cta: { title: string; text: string; requirements: string }
  /** The bar that stays at the bottom of a phone's screen once the hero button scrolls away. */
  sticky: { tagline: string; get: string }
  footer: {
    tagline: string
    app: string
    elsewhere: string
    /** Heading over Recurred's Instagram, Facebook and YouTube links. */
    follow: string
    privacyPolicy: string
    englishOnly: string
  }
}
