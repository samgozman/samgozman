import type { LandingCopy } from './types'

export default {
  meta: {
    title: 'Recurred: Abonnementsoversigt til iPhone, iPad og Mac',
    description:
      'Se alle fornyelser, før pengene trækkes. Påmindelser, før gratis prøveperioder udløber, en betalingskalender og Optimizer. Ingen konto, ingen bankadgang.'
  },
  nav: { features: 'Funktioner', privacy: 'Privatliv', support: 'Support', language: 'Sprog' },
  hero: {
    eyebrow: 'Abonnementsoversigt til iPhone, iPad og Mac',
    title: 'Styr på alle fornyelser, *før pengene trækkes.*',
    text: 'Se, hvad der snart fornyes, få besked, før gratis prøveperioder udløber, og find det, du kan undvære.',
    chips: ['Ingen konto', 'Ingen bankadgang', 'På dansk'],
    note: 'Gratis at hente. Ingen reklamer.',
    alt: 'Recurred på iPhone: de næste fornyelser og alle abonnementer med pris og fornyelsesdato'
  },
  badgeAlt: 'Hent i App Store',
  tour: {
    title: 'Alle betalinger samlet i ét overblik.',
    text: 'Det, der står for tur, hver betaling på sin dag, hele året i ét beløb og det, du kan skære fra.',
    label: 'En kort rundvisning i Recurred på iPhone',
    play: 'Afspil rundvisningen',
    pause: 'Sæt rundvisningen på pause'
  },
  features: {
    title: 'Passer til den måde, du betaler på.',
    learnMore: 'Læs mere',
    all: 'Se alle funktioner',
    items: [
      {
        screen: 'add-subscription',
        title: 'Tilføj på få sekunder',
        text: 'Vælg blandt over 1.000 populære tjenester, eller søg et hvilket som helst firma frem og brug dets rigtige logo.',
        alt: 'Skærmen til nye abonnementer i Recurred med populære tjenester at vælge imellem'
      },
      {
        screen: 'import-describe-result',
        title: 'Eller beskriv dem bare',
        text: 'Skriv eller indtal listen med dine egne ord. Apple Intelligence udfylder resten på din enhed.',
        alt: 'Abonnementer, som Recurred har udfyldt ud fra en enkelt sætning'
      },
      {
        screen: 'analytics-calendar',
        title: 'Hver betaling på sin dag',
        text: 'Månedskalenderen viser præcis, hvornår pengene trækkes, så intet kommer bag på dig.',
        alt: 'Betalingskalender med hvert abonnement på den dag, det trækkes'
      },
      {
        screen: 'overdue',
        title: 'Regninger, du betaler selv',
        text: 'Husleje, el, en faktura. Recurred siger til, hvis noget ikke bliver betalt til tiden, og noterer, hvad det faktisk kostede.',
        alt: 'En forfalden regning, der venter på at blive markeret som betalt'
      },
      {
        screen: 'analytics-trends',
        title: 'Alle valutaer, ét samlet beløb',
        text: 'Uanset om du betaler i euro, dollars eller pund, ser du måneden og året samlet i din egen valuta med opdaterede kurser.',
        alt: 'Søjler med månedlige udgifter, årsoversigten og en fordeling pr. valuta'
      },
      {
        screen: 'optimizer-summary',
        title: 'Opsig det, du ikke bruger',
        text: 'Notér i en periode, hvor ofte du bruger hver tjeneste. Optimizer viser, hvad du kan droppe, og hvad du sparer.',
        alt: 'Optimizer-oversigt med den årlige besparelse fra opsagte abonnementer'
      }
    ]
  },
  reminders: {
    title: 'Du får besked, før pengene trækkes.',
    text: 'Der kommer en påmindelse før hver fornyelse og inden en gratis prøveperiode går over til betaling. Widgets på hjemmeskærmen viser, hvad der snart skal betales.',
    upNextAlt: 'Widgetten Næste med de tre kommende betalinger og deres priser',
    thisMonthAlt: 'Widgetten Denne måned, der viser, hvor meget der er betalt indtil videre'
  },
  devices: {
    title: 'Én liste på alle dine enheder.',
    text: 'Din iPhone, iPad og Mac synkroniseres via din egen iCloud. Tilføj et abonnement på én af dem, så ligger det allerede på de andre.',
    macAlt: 'Recurred som native Mac-app med måneden, kommende betalinger og alle abonnementer',
    ipadAlt: 'Recurred på iPad med oversigten og abonnementerne side om side',
    iphoneAlt: 'Recurred på iPhone'
  },
  duo: {
    eyebrow: 'Lavet til iPhone Duo',
    title: 'Foldet eller åben – den sidder lige i skabet.',
    text: 'Sammenfoldet bruger Recurred hele den ydre skærm. Fold den ud, og de to kolonner mødes præcis ved hængslet, med din måned på den ene side og det, der snart skal betales, på den anden.',
    points: [
      'Hele bredden på den ydre skærm',
      'To kolonner, der deles ved folden',
      'Alle stillinger, stående eller liggende'
    ],
    videoLabel: 'Recurred på iPhone Duo, der foldes ud fra den ydre skærm til den indre',
    foldedAlt: 'Recurred på en foldet iPhone Duo, der bruger hele den ydre skærm',
    openAlt: 'Recurred på en åben iPhone Duo med måneden og kommende betalinger i to kolonner'
  },
  privacy: {
    title: 'Dine abonnementer bliver hos dig.',
    text: 'De ligger på din enhed og i din egen iCloud og sendes aldrig til os.',
    points: [
      'Ingen konto at oprette',
      'Aldrig adgang til din bank',
      'Ingen reklamer eller sporing',
      'Brugsdata kun, hvis du siger ja'
    ],
    link: 'Læs privatlivspolitikken'
  },
  languages: {
    title: 'Taler dit sprog.',
    text: 'Recurred er oversat til 24 sprog og fungerer med alle valutaer.'
  },
  faq: {
    title: 'Spørgsmål og svar.',
    items: [
      {
        q: 'Er Recurred gratis?',
        a: 'Ja. Appen er gratis at hente og uden reklamer, og du skal ikke have et abonnement for at holde styr på dine abonnementer.'
      },
      {
        q: 'Skal Recurred have adgang til min bank?',
        a: 'Nej. Du skal hverken logge ind i din bank eller oprette en konto. Du tilføjer selv det, du betaler for, så Recurred kommer aldrig i nærheden af dine konti.'
      },
      {
        q: 'Hvor bliver mine data gemt?',
        a: 'På din enhed og i din egen iCloud, hvis du slår synkronisering til. Dine abonnementer sendes aldrig til os. Søger du på nettet efter et firmalogo, sendes kun det navn, du skriver, og den søgning kan du slå fra.'
      },
      {
        q: 'Hvilke enheder kan Recurred bruges på?',
        a: 'iPhone med iOS 18 eller nyere (også iPhone Duo, foldet eller åben), iPad med iPadOS 18 eller nyere og Mac med macOS 15 eller nyere. Én download fra App Store dækker alle tre, og de synkroniseres via iCloud.'
      },
      {
        q: 'Får jeg en påmindelse, før en gratis prøveperiode slutter?',
        a: 'Ja. Markér abonnementet som prøveperiode, så minder Recurred dig om det, før der trækkes penge, ligesom før hver fornyelse.'
      },
      {
        q: 'Kan jeg holde styr på regninger, jeg betaler manuelt?',
        a: 'Ja. Sæt husleje, el eller en faktura til “Betales manuelt”. Recurred siger til, hvis dagen går, uden at den er betalt, og gemmer det faktiske beløb, når du markerer den som betalt.'
      },
      {
        q: 'Kan Recurred hjælpe mig med at opsige abonnementer, jeg ikke bruger?',
        a: 'Ja. I en periode, du selv vælger, noterer du, hvor ofte du bruger hver tjeneste. Derefter sorterer Optimizer dem efter brug og viser, hvor meget du kan spare om året ved at droppe dem, du næsten aldrig åbner.'
      },
      {
        q: 'Skal jeg have Apple Intelligence?',
        a: 'Nej. Apple Intelligence bruges kun, når du beskriver dine abonnementer med dine egne ord, og når appen foreslår et ikon. Begge dele sker på din enhed. Alt andet, også import fra en CSV-fil, virker uden.'
      },
      {
        q: 'Findes der en Android-version?',
        a: 'Nej, og der er ingen planer om en. Recurred er bygget til at være helt native på iPhone, iPad og Mac.'
      },
      {
        q: 'Hvem står bag Recurred?',
        a: 'En enkelt, uafhængig udvikler. Jeg byggede den for at få styr på mine egne abonnementer og har siden finpudset den, så andre også kan bruge den.'
      }
    ]
  },
  cta: {
    title: 'Få styr på dine abonnementer.',
    text: 'Du skal ikke have et abonnement for at holde styr på dine abonnementer.',
    requirements: 'Gratis i App Store. Kræver mindst iOS 18, iPadOS 18 eller macOS 15.'
  },
  sticky: { tagline: 'Styr på abonnementer', get: 'Hent' },
  footer: {
    tagline: 'Abonnementsoversigt til iPhone, iPad og Mac',
    app: 'Recurred',
    elsewhere: 'Andre steder',
    follow: 'Følg med',
    privacyPolicy: 'Privatlivspolitik',
    englishOnly: 'på engelsk'
  }
} satisfies LandingCopy
