import type { LandingCopy } from './types'

// The source copy. Rules (recurred-ios marketing): never "every feature free" (a one-time Pro may
// ship); the line we lead with is "No subscription required to track your subscriptions". Privacy
// claims stay inside the privacy policy: logo search sends what you type, usage data is opt-in.
export default {
  meta: {
    title: 'Recurred: Subscription Tracker for iPhone, iPad & Mac',
    description:
      'Know every renewal before it charges you. Reminders before free trials end, a payment calendar and the Optimizer. No account, no bank login.'
  },
  nav: { features: 'Features', privacy: 'Privacy', support: 'Support', language: 'Language' },
  hero: {
    eyebrow: 'Subscription tracker for iPhone, iPad & Mac',
    title: 'Know every renewal *before it charges you.*',
    text: 'See what renews next, get reminded before free trials end, and spot what to cancel.',
    chips: ['No account', 'No bank login', '24 languages'],
    note: 'Free download. No ads.',
    alt: 'Recurred on iPhone: what renews next, and every subscription with its price and renewal date'
  },
  badgeAlt: 'Download on the App Store',
  tour: {
    title: 'Every charge, in plain sight.',
    text: 'What renews next, every payment on its day, the whole year in one total, and what you could cut.',
    label: 'A short tour of Recurred on iPhone',
    play: 'Play the tour',
    pause: 'Pause the tour'
  },
  features: {
    title: 'Built for the way you pay.',
    learnMore: 'Learn more',
    all: 'See all features',
    items: [
      {
        screen: 'add-subscription',
        title: 'Add in seconds',
        text: 'Pick from more than 1,300 popular services, or search for any company to use its real logo.',
        alt: 'Recurred add screen with a grid of popular services to pick from'
      },
      {
        screen: 'import-describe-result',
        title: 'Or just describe them',
        text: 'Write or dictate your list in plain words. Apple Intelligence fills in the details, on your device.',
        alt: 'Subscriptions Recurred filled in from a sentence describing them'
      },
      {
        screen: 'analytics-calendar',
        title: 'Every charge on its day',
        text: 'A calendar of the month shows exactly when money leaves, so nothing arrives unannounced.',
        alt: 'Payment calendar with each subscription on the day it charges'
      },
      {
        screen: 'overdue',
        title: 'Bills you pay by hand',
        text: 'Rent, electricity, an invoice. Recurred says when one goes unpaid and records what it really cost.',
        alt: 'An overdue bill waiting to be marked as paid'
      },
      {
        screen: 'analytics-trends',
        title: 'Any currency, one total',
        text: 'Pay in euros, dollars and pounds. See the month and the year in yours, with rates kept current.',
        alt: 'Monthly spending bars, the yearly summary and a breakdown by currency'
      },
      {
        screen: 'optimizer-summary',
        title: "Cancel what you don't use",
        text: 'Log how often you use each service for a while. The Optimizer shows what to drop and what you save.',
        alt: 'Optimizer summary with the yearly saving from cancelled subscriptions'
      }
    ]
  },
  reminders: {
    title: 'It tells you before it charges you.',
    text: 'A reminder arrives before each renewal and before a free trial turns into a payment. Widgets keep what is due on your Home Screen.',
    upNextAlt: 'Up Next widget showing the next three charges with their prices',
    thisMonthAlt: 'This Month widget tracking how much has been paid so far'
  },
  devices: {
    title: 'One list on every device.',
    text: 'iPhone, iPad and Mac, kept in step through your own iCloud. Add a subscription on one and it is already on the others.',
    macAlt: 'Recurred as a native Mac app with the month, upcoming charges and every subscription',
    ipadAlt: 'Recurred on iPad with the dashboard and subscriptions side by side',
    iphoneAlt: 'Recurred on iPhone'
  },
  duo: {
    eyebrow: 'Made for iPhone Duo',
    title: 'Folded or open, it just fits.',
    text: 'Folded, Recurred uses the whole outer display. Unfold it and the two columns meet right at the hinge, with your month beside what is due next.',
    points: [
      'Full width on the folded display',
      'Two columns that split at the fold',
      'Every posture, portrait or landscape'
    ],
    videoLabel: 'Recurred on iPhone Duo, unfolding from the outer display to the inner one',
    foldedAlt: 'Recurred on a folded iPhone Duo, using the whole outer display',
    openAlt: 'Recurred on an open iPhone Duo with the month and upcoming charges in two columns'
  },
  privacy: {
    title: 'Your subscriptions stay yours.',
    text: 'They live on your device and in your own iCloud, and they are never sent to us.',
    points: [
      'No account to create',
      'No bank login, ever',
      'No ads and no tracking',
      'Usage data only if you opt in'
    ],
    link: 'Read the privacy policy'
  },
  languages: {
    title: 'Speaks your language.',
    text: 'Recurred is translated into 24 languages and works with any currency.'
  },
  faq: {
    title: 'Questions, answered.',
    items: [
      {
        q: 'Is Recurred free?',
        a: 'Yes. It is a free download with no ads, and there is no subscription required to track your subscriptions.'
      },
      {
        q: 'Does Recurred connect to my bank?',
        a: 'No. There is no bank login and no account to create. You add what you pay for yourself, so Recurred never touches your financial accounts.'
      },
      {
        q: 'Where is my data kept?',
        a: 'On your device, and in your own iCloud if you turn on sync. Your subscriptions are never sent to us. If you search the web for a company logo, only the name you type goes out to find it, and you can switch that off.'
      },
      {
        q: 'Which devices does it run on?',
        a: 'iPhone with iOS 18 or later (iPhone Duo included, folded or open), iPad with iPadOS 18 or later, and Mac with macOS 15 or later. One download from the App Store covers all three, kept in step through iCloud.'
      },
      {
        q: 'Will it remind me before a free trial ends?',
        a: 'Yes. Mark a subscription as a trial and Recurred reminds you before it turns into a charge, the same way it does before every renewal.'
      },
      {
        q: 'Can I track bills I pay manually?',
        a: 'Yes. Flag rent, electricity or an invoice as paid by hand. Recurred tells you when the day passes unpaid, and records the real amount when you mark it paid.'
      },
      {
        q: "Can Recurred help me cancel subscriptions I don't use?",
        a: 'Yes. Over a period you choose, you log how often you use each service. The Optimizer then sorts them by use and shows how much a year you would save by cutting the ones you barely open.'
      },
      {
        q: 'Do I need Apple Intelligence?',
        a: 'No. It only powers describing your subscriptions in plain words and suggesting an icon, both on your device. Everything else, including importing a CSV, works without it.'
      },
      {
        q: 'Is there an Android version?',
        a: 'No, and none is planned. Recurred is built to be fully native on iPhone, iPad and Mac.'
      },
      {
        q: 'Who makes Recurred?',
        a: 'One independent developer. I built it to get my own subscriptions under control, then made it good enough to share.'
      }
    ]
  },
  cta: {
    title: 'Get your subscriptions under control.',
    text: 'No subscription required to track your subscriptions.',
    requirements: 'Free on the App Store. Requires iOS 18, iPadOS 18 or macOS 15 or later.'
  },
  sticky: { tagline: 'Subscription tracker', get: 'Get' },
  footer: {
    tagline: 'Subscription tracker for iPhone, iPad & Mac',
    app: 'Recurred',
    elsewhere: 'Elsewhere',
    follow: 'Follow',
    privacyPolicy: 'Privacy Policy',
    englishOnly: 'in English'
  }
} satisfies LandingCopy
