import type { LandingCopy } from './types'

export default {
  meta: {
    title: 'Recurred: abonnementen bijhouden op iPhone, iPad & Mac',
    description:
      'Weet vooraf wanneer elk abonnement wordt verlengd. Herinneringen voor proefperiodes, een betaalkalender en de Optimizer. Geen account, geen bankkoppeling.'
  },
  nav: { features: 'Functies', privacy: 'Privacy', support: 'Support', language: 'Taal' },
  hero: {
    eyebrow: 'Abonnementen bijhouden op iPhone, iPad & Mac',
    title: 'Elke verlenging in beeld, *voordat je betaalt.*',
    text: 'Je ziet wat binnenkort wordt verlengd en wat weg kan, en krijgt een seintje vóór je proefperiode afloopt.',
    chips: ['Geen account', 'Geen bankkoppeling', 'In het Nederlands'],
    note: 'Gratis download. Geen advertenties.',
    alt: 'Recurred op iPhone: wat er binnenkort wordt verlengd en elk abonnement met prijs en verlengdatum'
  },
  badgeAlt: 'Download in de App Store',
  tour: {
    title: 'Elke betaling in één oogopslag.',
    text: 'Wat er binnenkort wordt verlengd, elke betaling op de dag van afschrijving, wat je per jaar kwijt bent en wat je kunt schrappen.',
    label: 'Een korte rondleiding door Recurred op iPhone',
    play: 'Speel de rondleiding af',
    pause: 'Pauzeer de rondleiding'
  },
  features: {
    title: 'Afgestemd op hoe jij betaalt.',
    learnMore: 'Lees meer',
    all: 'Bekijk alle functies',
    items: [
      {
        screen: 'add-subscription',
        title: 'Toevoegen in een paar tellen',
        text: 'Kies uit meer dan 1.000 populaire diensten, of zoek een bedrijf op en gebruik het echte logo.',
        alt: 'Toevoegscherm van Recurred met een raster van populaire diensten om uit te kiezen'
      },
      {
        screen: 'import-describe-result',
        title: 'Of beschrijf ze gewoon',
        text: 'Typ of dicteer je lijst in je eigen woorden. Apple Intelligence vult de details in, op je apparaat zelf.',
        alt: 'Abonnementen die Recurred heeft ingevuld aan de hand van één beschrijvende zin'
      },
      {
        screen: 'analytics-calendar',
        title: 'Elke betaling op de kalender',
        text: 'Een maandkalender laat precies zien wanneer er geld van je rekening gaat, zodat niets je overvalt.',
        alt: 'Betaalkalender met elk abonnement op de dag dat het wordt afgeschreven'
      },
      {
        screen: 'overdue',
        title: 'Rekeningen die je zelf betaalt',
        text: 'Huur, stroom, een factuur: Recurred laat het weten als er iets blijft liggen, en noteert wat je echt hebt betaald.',
        alt: 'Een te late rekening die nog als betaald gemarkeerd moet worden'
      },
      {
        screen: 'analytics-trends',
        title: 'Elke valuta, één totaal',
        text: 'Euro’s, dollars, ponden: je ziet je maand en je jaar gewoon in je eigen valuta, tegen actuele koersen.',
        alt: 'Staafdiagram met maanduitgaven, het jaaroverzicht en een verdeling per valuta'
      },
      {
        screen: 'optimizer-summary',
        title: 'Zeg op wat je niet gebruikt',
        text: 'Houd een tijdje bij hoe vaak je elke dienst gebruikt. De Optimizer laat zien wat weg kan en wat je bespaart.',
        alt: 'Samenvatting van de Optimizer met de jaarlijkse besparing door opgezegde abonnementen'
      }
    ]
  },
  reminders: {
    title: 'Je hoort het voordat je betaalt.',
    text: 'Je krijgt een herinnering vóór elke verlenging en voordat een gratis proefperiode een betaald abonnement wordt. Op je beginscherm laten widgets zien wat eraan komt.',
    upNextAlt: 'De widget Binnenkort met de volgende drie betalingen en hun prijzen',
    thisMonthAlt: 'De widget Deze maand, die bijhoudt hoeveel er tot nu toe is betaald'
  },
  devices: {
    title: 'Eén lijst op al je apparaten.',
    text: 'iPhone, iPad en Mac, gesynchroniseerd via je eigen iCloud. Voeg op het ene apparaat een abonnement toe en het staat al op de andere.',
    macAlt:
      'Recurred als native Mac-app met het maandoverzicht, aankomende betalingen en al je abonnementen',
    ipadAlt: 'Recurred op iPad met het dashboard en de abonnementen naast elkaar',
    iphoneAlt: 'Recurred op iPhone'
  },
  duo: {
    eyebrow: 'Gemaakt voor iPhone Duo',
    title: 'Dicht of open, altijd op maat.',
    text: 'Dichtgevouwen gebruikt Recurred het hele buitenscherm. Vouw je hem open, dan komen de twee kolommen precies bij het scharnier samen, met je maand naast wat eraan komt.',
    points: [
      'Volle breedte op het buitenscherm',
      'Twee kolommen met de vouw ertussen',
      'Elke stand, staand of liggend'
    ],
    videoLabel:
      'Recurred op een iPhone Duo die wordt opengevouwen, van buitenscherm naar binnenscherm',
    foldedAlt: 'Recurred op een dichtgevouwen iPhone Duo, over het hele buitenscherm',
    openAlt:
      'Recurred op een opengevouwen iPhone Duo met de maand en aankomende betalingen in twee kolommen'
  },
  privacy: {
    title: 'Je abonnementen blijven van jou.',
    text: 'Ze staan op je apparaat en in je eigen iCloud, en worden nooit naar ons gestuurd.',
    points: [
      'Geen account nodig',
      'Nooit een bankkoppeling',
      'Geen advertenties, geen tracking',
      'Gebruiksgegevens alleen als jij dat wilt'
    ],
    link: 'Lees het privacybeleid'
  },
  languages: {
    title: 'Spreekt jouw taal.',
    text: 'Recurred is vertaald in 24 talen en werkt met elke valuta.'
  },
  faq: {
    title: 'Vragen en antwoorden.',
    items: [
      {
        q: 'Is Recurred gratis?',
        a: 'Ja. Je downloadt het gratis, er zijn geen advertenties en je hebt geen abonnement nodig om je abonnementen bij te houden.'
      },
      {
        q: 'Heeft Recurred toegang tot mijn bank?',
        a: 'Nee. Er is geen bankkoppeling en je hoeft geen account aan te maken. Je voegt zelf toe wat je betaalt, dus Recurred komt nooit aan je bankrekeningen.'
      },
      {
        q: 'Waar worden mijn gegevens bewaard?',
        a: 'Op je apparaat, en in je eigen iCloud als je synchronisatie aanzet. Je abonnementen worden nooit naar ons gestuurd. Zoek je online naar het logo van een bedrijf, dan wordt alleen de naam die je typt verstuurd om het te vinden, en dat kun je uitzetten.'
      },
      {
        q: 'Op welke apparaten werkt het?',
        a: 'iPhone met iOS 18 of nieuwer (ook iPhone Duo, dichtgevouwen of open), iPad met iPadOS 18 of nieuwer en Mac met macOS 15 of nieuwer. Eén download uit de App Store werkt op alle drie, gesynchroniseerd via iCloud.'
      },
      {
        q: 'Krijg ik een herinnering voordat een gratis proefperiode afloopt?',
        a: 'Ja. Markeer je een abonnement als proefperiode, dan herinnert Recurred je eraan voordat je moet gaan betalen, net als vóór elke verlenging.'
      },
      {
        q: 'Kan ik rekeningen bijhouden die ik zelf betaal?',
        a: 'Ja. Geef bij huur, stroom of een factuur aan dat je die zelf betaalt. Gaat de betaaldag voorbij zonder betaling, dan laat Recurred het weten. Markeer je de rekening daarna als betaald, dan wordt het echte bedrag vastgelegd.'
      },
      {
        q: 'Helpt Recurred me om abonnementen op te zeggen die ik niet gebruik?',
        a: 'Ja. Je kiest een periode en houdt in die tijd bij hoe vaak je elke dienst gebruikt. De Optimizer zet ze daarna op volgorde van gebruik en laat zien hoeveel je per jaar bespaart als je schrapt wat je amper opent.'
      },
      {
        q: 'Heb ik Apple Intelligence nodig?',
        a: 'Nee. Het wordt alleen gebruikt als je je abonnementen in je eigen woorden beschrijft en als Recurred een icoon voorstelt, allebei op je apparaat. Al het andere werkt zonder, ook importeren uit een CSV.'
      },
      {
        q: 'Is er een Android-versie?',
        a: 'Nee, en die staat ook niet gepland. Recurred is volledig native gebouwd voor iPhone, iPad en Mac.'
      },
      {
        q: 'Wie maakt Recurred?',
        a: 'Eén onafhankelijke ontwikkelaar. Ik heb het gebouwd om grip te krijgen op mijn eigen abonnementen, en het daarna net zo lang verbeterd tot het goed genoeg was om te delen.'
      }
    ]
  },
  cta: {
    title: 'Krijg grip op je abonnementen.',
    text: 'Geen abonnement nodig om je abonnementen bij te houden.',
    requirements: 'Gratis in de App Store. Vereist iOS 18, iPadOS 18 of macOS 15 (of nieuwer).'
  },
  sticky: { tagline: 'Abonnementen bijhouden', get: 'Download' },
  footer: {
    tagline: 'Abonnementen bijhouden op iPhone, iPad & Mac',
    app: 'Recurred',
    elsewhere: 'Meer van de maker',
    follow: 'Volg Recurred',
    privacyPolicy: 'Privacybeleid',
    englishOnly: 'in het Engels'
  }
} satisfies LandingCopy
