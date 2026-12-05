import type { FeaturesCopy } from './types'

// The source copy for the feature pages. Every claim is checked against the app's code (fact
// sheet, Dec 2026): reminders are opt-in per subscription, from the same day up to 90 days before,
// at one time of day set in Settings (11:00 unless changed); 1,329 built-in services (say "more than 1,000", which stays true as the list changes); 160
// currencies with rates refreshed once they are a day old; widgets are Up Next (small, medium) and
// This Month (medium), no Lock Screen ones; the Optimizer's usage is logged by hand; nothing is paid
// today, but never say "every feature free". No em dashes.
export default {
  hub: {
    metaTitle: 'Recurred Features: Subscription and Bill Tracker for iPhone',
    metaDescription:
      'Payment calendar, free trial reminders, bills with overdue tracking, any currency, widgets and the Optimizer. iPhone, iPad, Mac and iPhone Duo. No bank login.',
    h1: 'Everything Recurred does, one job at a time',
    intro:
      'Recurred keeps your subscriptions and bills in one private list, reminds you before money leaves, and shows what is worth cancelling. Pick a feature to see how it works.',
    faq: [
      {
        q: 'Is Recurred free?',
        a: 'Yes. Recurred is a free download with no ads, and there is no subscription required to track your subscriptions.'
      },
      {
        q: 'Does Recurred need my bank login?',
        a: 'No. You add what you pay for yourself, in a sentence, from a list of popular services or from a CSV file. There is no bank link and no account to create.'
      },
      {
        q: 'Which devices does it run on?',
        a: 'iPhone with iOS 18 or later, iPhone Duo folded or open, iPad with iPadOS 18 or later, and Mac with macOS 15 or later. One download covers all of them, kept in step through your iCloud.'
      },
      {
        q: 'Which languages is Recurred in?',
        a: 'Recurred is translated into 24 languages, and it works with 160 currencies.'
      }
    ]
  },
  ui: {
    features: 'Features',
    howItWorks: 'How it works',
    limitsTitle: 'What Recurred does not do',
    faqTitle: 'Questions, answered.',
    related: 'Related features',
    allFeatures: 'See all features',
    learnMore: 'Learn more',
    ctaTitle: 'Try it on your own subscriptions.'
  },
  pages: {
    'free-trial-reminders': {
      metaTitle: 'Free Trial Reminder App for iPhone | Recurred',
      metaDescription:
        'Get reminded before a free trial turns into a paid plan, and see its first charge on your calendar. No account and no bank login. Free on the App Store.',
      name: 'Free trial reminders',
      h1: 'Free trial reminders, before the first charge lands',
      intro:
        'Add a free trial with the date it ends, and Recurred reminds you before it turns into a paid plan. You decide in time whether to keep it, and the first charge waits on your calendar either way.',
      card: 'A reminder before a trial becomes a payment, set as early as you need.',
      alts: [
        'Adding a subscription in Recurred, with popular services to pick from',
        'Payment calendar showing which day each subscription charges',
        'Up Next widget listing the next charges with their prices'
      ],
      steps: [
        {
          title: 'Add the trial',
          text: 'Pick the service, or type its name, and enter the day the trial ends and what it will cost after.'
        },
        {
          title: 'Choose when to hear about it',
          text: 'Turn on its reminder: on the day, or 1, 2, 3, 7, 14, 30 or 90 days before.'
        },
        {
          title: 'Decide in time',
          text: 'Cancel in the service before it charges, or keep it and let Recurred track it as a paid plan from then on.'
        }
      ],
      sections: [
        {
          title: 'Why a reminder app beats a calendar alarm',
          body: [
            'A Calendar or Reminders alert only exists if you remember to create it, and it knows nothing about the price. Trials started on a website, at a gym or in another store never show up in your iPhone settings at all.',
            'In Recurred the trial sits beside everything else you pay for, with its end date, the price that follows and a reminder at the time of day you choose.'
          ],
          bullets: [
            'Lists each trial as "Trial ends tomorrow" or "in 3 days" so it stands out',
            'Shows the first charge after the trial on the payment calendar',
            'Works for App Store trials and for any other service'
          ]
        },
        {
          title: 'The first charge, already on your calendar',
          body: [
            'A trial that becomes a paid plan starts billing on the day it ends. That charge appears on the payment calendar and in the month total, so you see it coming before it arrives.'
          ]
        },
        {
          title: 'On your Home Screen too',
          body: [
            'The Up Next widget shows the charges about to land without opening the app, including the first charge after a trial.'
          ]
        }
      ],
      limits:
        'Recurred does not find your trials for you or cancel them. It has no access to your accounts, so you add each trial yourself and cancel it in the service.',
      faq: [
        {
          q: 'How early should I cancel a free trial?',
          a: 'Most App Store subscriptions renew unless you cancel at least 24 hours before the trial ends, and other services set their own rules. A reminder 1 to 3 days before the end date gives you room either way.'
        },
        {
          q: 'Where do I see when my App Store trials end?',
          a: 'On iPhone, open Settings, tap your name, then Subscriptions. Recurred is where you keep them together with trials from websites and other stores.'
        },
        {
          q: 'Does Recurred remind me automatically?',
          a: 'Once you turn on a subscription’s reminder, yes. You choose how many days before, and one time of day for all reminders in Settings.'
        },
        {
          q: 'What happens in Recurred when the trial ends?',
          a: 'A trial added as part of a plan becomes that paid plan and keeps renewing in your list until you end it. A standalone trial simply ends.'
        }
      ]
    },
    'payment-calendar': {
      metaTitle: 'Subscription Payment Calendar for iPhone and Mac | Recurred',
      metaDescription:
        'Every renewal and bill on one calendar, with the month total in your currency. Browse months ahead, add widgets, sync through iCloud. No bank login.',
      name: 'Payment calendar',
      h1: 'A payment calendar for every subscription and bill',
      intro:
        'Recurred puts every charge on the day it lands, with the month’s total, what is still upcoming and what is overdue, converted to your currency. Swipe ahead to see which months get expensive.',
      card: 'Every charge on its day, with the month’s total and the months ahead.',
      alts: [
        'Payment calendar with each subscription’s icon on the day it charges',
        'This Month widget showing how much of the month has been paid',
        'Recurred on Mac with the month and every subscription in one window'
      ],
      steps: [
        {
          title: 'Add what you pay',
          text: 'Subscriptions, rent, utilities, insurance: each with its price, billing cycle and next date.'
        },
        {
          title: 'Open the calendar',
          text: 'Each day shows the icons of what charges then, and the header shows the month’s total, upcoming and overdue amounts.'
        },
        {
          title: 'Look ahead',
          text: 'Swipe to any month up to two years ahead to see when yearly plans and bills pile up.'
        }
      ],
      sections: [
        {
          title: 'See the expensive months coming',
          body: [
            'Yearly plans are easy to forget until three of them land in the same week. On the calendar they sit on their actual days, months in advance, beside every monthly charge.'
          ],
          bullets: [
            'Monthly, yearly, weekly and custom billing cycles',
            'Bills you pay by hand, with overdue ones marked',
            'Amounts in each subscription’s own currency, totals in yours'
          ]
        },
        {
          title: 'The month at a glance, without opening the app',
          body: [
            'The This Month widget tracks how much has already gone out this month and what next month is shaping up to cost.'
          ]
        },
        {
          title: 'The same calendar on every device',
          body: [
            'On iPad and Mac the calendar has room to sit beside your list and totals. Everything stays in step through your own iCloud.'
          ]
        }
      ],
      limits:
        'Recurred does not read your bank or card statements. The calendar shows what you add, so it is only as complete as your list.',
      faq: [
        {
          q: 'Can I see all my subscription renewals on one calendar?',
          a: 'Yes. Every subscription and bill appears on the day it charges, and the month header adds up the total, what is still to come and anything overdue.'
        },
        {
          q: 'Does the calendar include bills like rent?',
          a: 'Yes. Mark a bill as paid by hand and it appears on the calendar like any subscription, and it is flagged when its day passes unpaid.'
        },
        {
          q: 'How far ahead can I look?',
          a: 'Up to two years in either direction, one month at a time.'
        },
        {
          q: 'Does it sync between iPhone and Mac?',
          a: 'Yes, through your own private iCloud. There is no account to create.'
        }
      ]
    },
    'bill-reminders': {
      metaTitle: 'Bill Reminder App for iPhone with Overdue Bills | Recurred',
      metaDescription:
        'Track rent, utilities and other bills next to your subscriptions. Get reminded, see what is overdue and record what each bill really cost. No bank login.',
      name: 'Bill reminders',
      h1: 'Bill reminders that know when you have not paid',
      intro:
        'Some bills do not collect themselves. Mark rent, electricity or an invoice as paid by hand, and Recurred reminds you before it is due, tells you when the day passes unpaid, and records what you actually paid.',
      card: 'Rent and utilities beside your subscriptions, with overdue bills flagged.',
      alts: [
        'Overdue bills in Recurred waiting to be marked as paid',
        'Recurred home screen with upcoming charges and every subscription',
        'Up Next widget listing the next charges with their prices'
      ],
      steps: [
        {
          title: 'Add the bill',
          text: 'Pick Rent, Electricity, Water or another bill, or type your own, with its usual amount and due date.'
        },
        {
          title: 'Mark it as paid by hand',
          text: 'Recurred then expects you to confirm each payment instead of assuming it went through.'
        },
        {
          title: 'Confirm what you paid',
          text: 'When you mark it paid, enter the real amount if it changed. Recurred keeps it in the bill’s price history.'
        }
      ],
      sections: [
        {
          title: 'Overdue is a state, not a guess',
          body: [
            'A missed bill does not quietly disappear. Each unpaid charge stays on the overdue list until you mark it paid, and Recurred sends a nudge the day after it was due.'
          ]
        },
        {
          title: 'Bills that change every month',
          body: [
            'Electricity and water rarely cost the same twice. Record the real amount when you pay, and your totals and history follow what you actually spent instead of an estimate.'
          ],
          bullets: [
            'One list for subscriptions and bills',
            'A reminder before each bill is due, as early as you like',
            'Every amount converted into one total in your currency'
          ]
        },
        {
          title: 'What is due, on your Home Screen',
          body: [
            'The Up Next widget shows the next charges and their amounts, bills included, without opening the app.'
          ]
        }
      ],
      limits:
        'Recurred does not pay bills or connect to your bank or utility accounts. It reminds you and keeps the record; you pay the bill where you always do.',
      faq: [
        {
          q: 'Can I track bills that change every month, like electricity?',
          a: 'Yes. When you mark the bill paid, enter what it actually cost. Recurred saves that amount for that month and keeps your totals accurate.'
        },
        {
          q: 'What happens if I miss a bill?',
          a: 'It stays on the overdue list until you mark it paid, and Recurred nudges you the day after it was due.'
        },
        {
          q: 'Do I need to link my bank to track bills?',
          a: 'No. Recurred never connects to your bank. You add each bill once and confirm payments yourself.'
        },
        {
          q: 'Can it remind me about rent?',
          a: 'Yes. Add Rent with its due day, turn on the reminder and choose how many days before you want it.'
        }
      ]
    },
    'no-bank-login': {
      metaTitle: 'Subscription Tracker Without Bank Login | Recurred',
      metaDescription:
        'Track subscriptions with no bank link and no account. Your data stays on your device and in your iCloud. Add them in a sentence, a tap or a CSV file.',
      name: 'No bank login',
      h1: 'A subscription tracker that never asks for your bank',
      intro:
        'Recurred has no bank link and no account. Your subscriptions stay on your device and in your own iCloud, and they are never sent to us. Adding them still takes minutes, not an evening.',
      card: 'No bank link, no account, and your list never leaves your devices and iCloud.',
      alts: [
        'Subscriptions Recurred filled in from a sentence describing them',
        'Adding a subscription in Recurred, with popular services to pick from',
        'Recurred on iPad with the dashboard and subscriptions side by side'
      ],
      steps: [
        {
          title: 'Describe what you pay',
          text: 'Write or dictate it in plain words, like "Netflix 15.49 monthly, gym 40 on the 1st". Apple Intelligence fills in the details on your device.'
        },
        {
          title: 'Or pick and import',
          text: 'Choose from more than 1,000 built-in services, search for any company to use its real logo, or import a CSV file.'
        },
        {
          title: 'Keep it in sync, privately',
          text: 'Turn on iCloud sync and your list appears on your other devices, through your own private iCloud.'
        }
      ],
      sections: [
        {
          title: 'What a bank link would cost you',
          body: [
            'Bank-linked trackers find subscriptions by reading your transactions, which means handing a third party access to your accounts. Recurred takes the other route: you tell it what you pay, once, and nothing financial ever leaves your hands.',
            'The trade-off is honest: Recurred cannot discover a subscription you have forgotten. A quick look through Settings, then your name, then Subscriptions on your iPhone, and through last month’s statement, covers most of them.'
          ]
        },
        {
          title: 'Where your data lives',
          body: [
            'Everything you add is stored on your device. With iCloud sync on, it travels through your own private iCloud between your iPhone, iPad and Mac. There is no Recurred account and no Recurred server holding your list.'
          ],
          bullets: [
            'No ads and no tracking',
            'Anonymous usage data only if you opt in',
            'Searching the web for a logo sends only the name you type, and you can switch it off'
          ]
        },
        {
          title: 'Bigger screens, same privacy',
          body: [
            'On iPad and Mac you get more of your list and totals at once, with the same local storage and the same iCloud sync.'
          ]
        }
      ],
      limits:
        'Without bank access, Recurred cannot detect subscriptions automatically or notice a charge you did not add. You stay in charge of the list.',
      faq: [
        {
          q: 'Is there a subscription tracker that does not need bank access?',
          a: 'Yes. Recurred works entirely from what you add yourself, with no bank link and no account.'
        },
        {
          q: 'Does Recurred find my subscriptions automatically?',
          a: 'No. Without bank access it cannot. Describing them in one sentence, picking from the built-in list or importing a CSV makes adding them quick.'
        },
        {
          q: 'Where is my data stored, and do I need an account to sync?',
          a: 'On your device, and in your own private iCloud if you turn on sync. No account is needed, and your subscriptions are never sent to us.'
        },
        {
          q: 'Can I import my subscriptions from a spreadsheet?',
          a: 'Yes. Import a CSV with name, price, currency, billing cycle, start date and category columns. Recurred can also give you a ready-made prompt to turn any list into that file with an AI tool.'
        }
      ]
    },
    optimizer: {
      metaTitle: 'Find Subscriptions to Cancel: Recurred Optimizer for iPhone',
      metaDescription:
        'Log how often you use each subscription for a week or a few months. The Optimizer shows what to cancel and how much you would save a year. No bank login.',
      name: 'The Optimizer',
      h1: 'Find which subscriptions to cancel, and what you save',
      intro:
        'Everyone says to cancel what you do not use, but nobody says how to know. The Optimizer has you log real use for a set period, then sorts your subscriptions by it and shows the yearly saving from cutting the rest.',
      card: 'Log real use for a while, then see what to cut and the yearly saving.',
      alts: [
        'Optimizer summary with the yearly saving from cancelled subscriptions',
        'Monthly spending bars and the yearly summary in Recurred'
      ],
      steps: [
        {
          title: 'Pick the subscriptions and a period',
          text: 'Choose what to review and track it for 1 or 2 weeks, 1, 3 or 6 months, or a year.'
        },
        {
          title: 'Log the days you use them',
          text: 'Tap Today, or tap days on the calendar. A daily or weekly reminder to log is there if you want one.'
        },
        {
          title: 'See the verdict',
          text: 'Each service is rated by how often you used it. Barely used or never used ones are the ones to cut.'
        },
        {
          title: 'Cut and keep the report',
          text: 'Mark what you are cancelling to see the yearly saving, and keep the report to look back on.'
        }
      ],
      sections: [
        {
          title: 'Based on what you did, not what you remember',
          body: [
            'A month later, most people believe they use a service more than they do. Logging the days as they happen gives you a record to decide from, and the Optimizer does the sorting.'
          ],
          bullets: [
            'Used often, sometimes or rarely, at a glance',
            'Subscriptions you never opened flagged first',
            'The saving shown per year, in your currency'
          ]
        },
        {
          title: 'See the difference in your yearly total',
          body: [
            'Once you end a subscription, your monthly bars and yearly totals in Analytics drop with it, so the saving is visible, not just promised.'
          ]
        }
      ],
      limits:
        'Recurred does not watch your app use and does not cancel anything for you. You log usage yourself and cancel in each service.',
      faq: [
        {
          q: 'How do I know which subscriptions I am not using?',
          a: 'Track them for a set period in the Optimizer and log each day you use them. At the end it shows which ones you barely touched.'
        },
        {
          q: 'Can Recurred cancel subscriptions for me?',
          a: 'No. It shows what to cancel and what you would save; you cancel in the service itself, then mark it ended in Recurred.'
        },
        {
          q: 'How long should I track before deciding?',
          a: 'A month suits most streaming and app subscriptions. For a gym or a yearly plan, three months gives a fairer picture.'
        },
        {
          q: 'Does the Optimizer track my phone usage automatically?',
          a: 'No. Recurred never watches what you do in other apps. You tap the days you used each service.'
        }
      ]
    },
    'multi-currency': {
      metaTitle: 'Multi-Currency Subscription Tracker for iPhone | Recurred',
      metaDescription:
        'Give each subscription its own currency and see one total in yours. 160 currencies, rates kept current, 24 languages. No bank login, works in any country.',
      name: 'Any currency',
      h1: 'Track subscriptions in any currency, see one total',
      intro:
        'Pay for one service in dollars, another in euros and your rent in your home currency? Recurred keeps each subscription in the currency you pay in and adds everything up in yours.',
      card: 'Each subscription in its own currency, every total in yours.',
      alts: [
        'Monthly spending, the yearly summary and a breakdown by currency',
        'Recurred home screen with upcoming charges and subscriptions'
      ],
      steps: [
        {
          title: 'Set your base currency',
          text: 'Recurred starts with your device’s currency. Change it any time in Settings.'
        },
        {
          title: 'Add each subscription as you pay it',
          text: 'Choose its currency from 160, so the price matches your statement exactly.'
        },
        {
          title: 'Read one total',
          text: 'Month and year totals, the calendar and the Optimizer’s savings all appear in your base currency.'
        }
      ],
      sections: [
        {
          title: 'Rates that stay current, even offline',
          body: [
            'Recurred refreshes exchange rates from a service run by its developer once they are a day old. Without a connection it keeps using the last rates it had, and it tells you if they become stale.'
          ],
          bullets: [
            'A breakdown of what you pay in each currency',
            'Works the same in every country, with no bank required',
            'Recurred itself speaks 24 languages'
          ]
        },
        {
          title: 'Made for people who live across borders',
          body: [
            'Expats, students abroad and anyone paying for services in two countries get one honest number instead of a mental conversion every time.'
          ]
        }
      ],
      limits:
        'Recurred converts for display and totals only. It does not move money or show the fees your bank adds to foreign payments.',
      faq: [
        {
          q: 'Is the total converted to my currency?',
          a: 'Yes. Every total, chart and saving is shown in your base currency, while each subscription keeps its own.'
        },
        {
          q: 'Where do the exchange rates come from?',
          a: 'From a rates service run by Recurred’s developer. They refresh once they are a day old, and only rates are fetched: nothing about you is sent.'
        },
        {
          q: 'How many currencies are supported?',
          a: 'One hundred and sixty, from the US dollar and euro to the Ukrainian hryvnia and Indian rupee.'
        },
        {
          q: 'Does it work outside the US?',
          a: 'Yes. It needs no bank connection, so it works the same in any country, in 24 languages.'
        }
      ]
    },
    widgets: {
      metaTitle: 'Subscription Widgets for iPhone: Up Next and This Month',
      metaDescription:
        'See your next charges and this month’s spending on your Home Screen. What Recurred’s Up Next and This Month widgets show, their sizes and how to add them.',
      name: 'Widgets',
      h1: 'Subscription widgets for your Home Screen',
      intro:
        'Recurred’s widgets show what is about to charge and how the month is going, without opening the app. Up Next comes in small and medium, This Month in medium.',
      card: 'Your next charges and the month’s spending, right on your Home Screen.',
      alts: [
        'Up Next widget listing the next three charges with their prices',
        'This Month widget tracking how much has been paid so far',
        'Recurred home screen with upcoming charges and subscriptions'
      ],
      steps: [
        {
          title: 'Touch and hold the Home Screen',
          text: 'Wait until the apps jiggle, then tap Edit and Add Widget.'
        },
        {
          title: 'Search for Recurred',
          text: 'Pick Up Next or This Month and swipe to the size you want.'
        },
        {
          title: 'Place it',
          text: 'Tap Add Widget and drag it where you like. It keeps itself up to date.'
        }
      ],
      sections: [
        {
          title: 'Up Next: what charges soonest',
          body: [
            'The small widget gathers everything due on the next charging day with the amount. The medium one lists the next three payments with names and prices.'
          ]
        },
        {
          title: 'This Month: how the month is going',
          body: [
            'This Month shows how much of the month’s spending has already gone out and what next month is shaping up to cost.'
          ],
          bullets: [
            'Light, dark and tinted Home Screens',
            'Amounts in your base currency',
            'Also on iPad and on the Mac desktop'
          ]
        }
      ],
      limits:
        'There are no Lock Screen widgets yet, and the widgets are for looking, not editing: changes happen in the app.',
      faq: [
        {
          q: 'What do the Recurred widgets show?',
          a: 'Up Next shows the charges about to land with their amounts. This Month shows how much has been paid this month and a forecast for next month.'
        },
        {
          q: 'Which sizes are available?',
          a: 'Up Next comes in small and medium, This Month in medium.'
        },
        {
          q: 'Are there Lock Screen widgets?',
          a: 'Not yet. Both widgets are for the Home Screen, on iPhone and iPad, and the desktop on Mac.'
        },
        {
          q: 'Are the widgets free?',
          a: 'Yes, they come with the free download.'
        }
      ]
    },
    'iphone-duo': {
      metaTitle: 'Subscription Tracker for iPhone Duo | Recurred',
      metaDescription:
        'Recurred is built for iPhone Duo with its own layouts folded and open: the whole outer display, and two columns that split at the fold. Free on the App Store.',
      name: 'iPhone Duo',
      h1: 'A subscription tracker made for iPhone Duo',
      intro:
        'Most apps simply stretch on iPhone Duo. Recurred has a layout for each posture: the whole outer display when it is folded, and two columns that meet right at the hinge when you open it.',
      card: 'Its own layout folded and open, with columns that split at the fold.',
      alts: [
        'Recurred on an open iPhone Duo with the month and upcoming charges in two columns',
        'Recurred on a folded iPhone Duo, using the whole outer display',
        'Payment calendar showing which day each subscription charges'
      ],
      steps: [
        {
          title: 'Use it folded',
          text: 'The outer display gets the full app, laid out beside the system column, with the toolbar along the side.'
        },
        {
          title: 'Unfold for more',
          text: 'Home, Analytics and a subscription’s details split into two columns that meet exactly at the fold.'
        },
        {
          title: 'Turn it any way',
          text: 'Portrait or landscape, left-to-right or right-to-left, each posture keeps its own layout.'
        }
      ],
      sections: [
        {
          title: 'Two columns, split on the hinge',
          body: [
            'Open, Recurred puts your month beside what is due next, and your list beside its details. Nothing sits across the fold, so neither half is awkward to read.'
          ]
        },
        {
          title: 'Folded, without wasted space',
          body: [
            'The outer display is narrow and tall, with the system column down one side. Recurred lays out around it, so buttons and amounts stay clear of the clock and camera.'
          ]
        },
        {
          title: 'Same list on all your devices',
          body: [
            'Everything you add on iPhone Duo is on your iPad and Mac too, through your own iCloud.'
          ]
        }
      ],
      limits:
        'The iPhone Duo layouts need the iOS version iPhone Duo ships with. On other iPhones Recurred uses its regular iPhone layout.',
      faq: [
        {
          q: 'Is Recurred optimized for iPhone Duo?',
          a: 'Yes. It has dedicated layouts for the folded outer display and the open inner display, including two columns that split at the fold.'
        },
        {
          q: 'What changes when I unfold it?',
          a: 'Home, Analytics and subscription details spread into two columns, one each side of the hinge, so you see more at once.'
        },
        {
          q: 'Does my data sync between iPhone Duo and my other devices?',
          a: 'Yes, through your own private iCloud, with no account to create.'
        },
        {
          q: 'Is it free on iPhone Duo?',
          a: 'Yes. It is the same free download as on every other iPhone, iPad and Mac.'
        }
      ]
    },
    'mac-ipad': {
      metaTitle: 'Subscription Tracker for Mac, iPad and iPhone | Recurred',
      metaDescription:
        'A native Mac app, plus iPad, iPhone and iPhone Duo, kept in step through your own iCloud. One free download, no account to create, no bank to link.',
      name: 'Mac and iPad',
      h1: 'One subscription tracker for your Mac, iPad and iPhone',
      intro:
        'Recurred is a native app on each device, not a phone app stretched to fit. Add a subscription on your iPhone and it is already on your Mac and iPad, through your own iCloud.',
      card: 'A native app on Mac, iPad, iPhone and iPhone Duo, synced through iCloud.',
      alts: [
        'Recurred as a native Mac app with the month, upcoming charges and every subscription',
        'Recurred on iPad with the dashboard and subscriptions side by side',
        'Recurred on an open iPhone Duo with two columns'
      ],
      steps: [
        {
          title: 'Download once',
          text: 'One App Store listing covers iPhone, iPad and Mac, at no cost.'
        },
        {
          title: 'Turn on iCloud sync',
          text: 'On each device, signed in to the same Apple Account. No Recurred account needed.'
        },
        {
          title: 'Use whichever is closest',
          text: 'Changes on one device show up on the others.'
        }
      ],
      sections: [
        {
          title: 'A real Mac app',
          body: [
            'On macOS 15 or later Recurred runs as a native Mac app in a window you can resize, with your totals, calendar and list spread across the screen. Desktop widgets come with it.'
          ]
        },
        {
          title: 'Room to see more on iPad',
          body: [
            'On iPad the dashboard, upcoming charges and subscriptions sit side by side, and a subscription’s details open beside the list.'
          ],
          bullets: [
            'iPadOS 18 or later',
            'Same list and settings through iCloud'
          ]
        },
        {
          title: 'And on iPhone Duo',
          body: [
            'Folded or open, iPhone Duo gets its own layouts, with two columns that split at the fold.'
          ]
        }
      ],
      limits:
        'Sync needs iCloud on each device with the same Apple Account. There is no Android, Windows or web version.',
      faq: [
        {
          q: 'Is there a real Mac app?',
          a: 'Yes. Recurred is a native Mac app for macOS 15 or later, not an iPad app running on the Mac.'
        },
        {
          q: 'Does iCloud sync work between iPhone, iPad and Mac?',
          a: 'Yes. Turn on sync on each device with the same Apple Account, and your list stays in step through your private iCloud.'
        },
        {
          q: 'Do I need to buy it again for each device?',
          a: 'No. It is one free download from the App Store for iPhone, iPad and Mac.'
        },
        {
          q: 'Is there a version for Android or Windows?',
          a: 'No. Recurred is built only for Apple devices, to be fully native on each.'
        }
      ]
    }
  }
} satisfies FeaturesCopy
