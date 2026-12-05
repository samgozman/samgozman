// The feature pages (/apps/recurred/features/<slug>, and /apps/recurred/<lang>/features/<slug>):
// one file per language (en.ts is the source). Which images each page shows and which pages it
// links to are the same in every language and live in meta.ts, not here.
import type { FeatureSlug } from './meta'

export type FeatureSection = {
  title: string
  /** Paragraphs. */
  body: string[]
  /** Optional short list under the paragraphs. */
  bullets?: string[]
}

export type FeaturePage = {
  /** <title>, at most ~60 characters, the primary keyword first. */
  metaTitle: string
  /** At most ~155 characters. */
  metaDescription: string
  /** Short label for nav, breadcrumbs and cards (2-4 words). */
  name: string
  h1: string
  /** At most ~40 words: the answer to the search, then why Recurred. */
  intro: string
  /** The card on the hub and the landing page's "learn more" line. */
  card: string
  /** Alt text for each image meta.ts gives this page, in that order. */
  alts: string[]
  /** 3 or 4 steps, in the order a user does them. */
  steps: { title: string; text: string }[]
  /** 2 or 3 sections; meta.ts pairs each with an image after the first. */
  sections: FeatureSection[]
  /** One honest sentence on what Recurred does not do here. */
  limits: string
  /** 4 questions searchers actually ask. */
  faq: { q: string; a: string }[]
}

export type FeaturesCopy = {
  hub: {
    metaTitle: string
    metaDescription: string
    h1: string
    intro: string
    faq: { q: string; a: string }[]
  }
  /** Shared labels on every feature page. */
  ui: {
    features: string
    howItWorks: string
    limitsTitle: string
    faqTitle: string
    related: string
    allFeatures: string
    learnMore: string
    ctaTitle: string
  }
  pages: Record<FeatureSlug, FeaturePage>
}
