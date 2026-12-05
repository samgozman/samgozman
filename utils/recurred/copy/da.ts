import type { LandingCopy } from './types'

export default {
  meta: {
    title: 'Recurred: Abonnementsoversigt til iPhone, iPad og Mac',
    description:
      'Se hver fornyelse, før pengene trækkes. Påmindelser før gratis prøveperioder slutter, en betalingskalender og Optimizer. Ingen konto, intet bank-login.'
  },
  nav: { features: 'Funktioner', privacy: 'Privatliv', support: 'Support', language: 'Sprog' },
  hero: {
    eyebrow: 'Abonnementsoversigt til iPhone, iPad og Mac',
    title: 'Styr på hver fornyelse, *før pengene trækkes.*',
    text: 'Se, hvad der snart fornyes, få besked, før gratis prøveperioder slutter, og find det, du kan opsige.',
    chips: ['Ingen konto', 'Intet bank-login', 'Helt på dansk'],
    note: 'Gratis og uden reklamer.',
    alt: 'Recurred på iPhone: det, der fornyes som det næste, og alle abonnementer med pris og fornyelsesdato'
  },
  badgeAlt: 'Hent i App Store',
  tour: {
    title: 'Alle betalinger i klart overblik.',
    text: 'Hvad der står for tur, hver betaling på sin dag, hele året samlet i ét beløb, og hvad du kan skære fra.',
    label: 'En kort rundvisning i Recurred på iPhone',
    play: 'Afspil rundvisningen',
    pause: 'Sæt rundvisningen på pause'
  },
  features: {
    title: 'Bygget til den måde, du betaler på.',
    learnMore: 'Læs mere',
    all: 'Se alle funktioner',
    items: [
      {
        screen: 'add-subscription',
        title: 'Tilføj på få sekunder',
        text: 'Vælg blandt mere end 1.000 populære tjenester, eller søg efter enhver virksomhed, og brug dens rigtige logo.',
        alt: 'Recurreds skærm til at tilføje abonnementer med et gitter af populære tjenester at vælge imellem'
      },
      {
        screen: 'import-describe-result',
        title: 'Eller beskriv dem bare',
        text: 'Skriv eller indtal din liste med dine egne ord. Apple Intelligence udfylder detaljerne, direkte på din enhed.',
        alt: 'Abonnementer, som Recurred har udfyldt ud fra en sætning, der beskriver dem'
      },
      {
        screen: 'analytics-calendar',
        title: 'Hver betaling på sin dag',
        text: 'En kalender over måneden viser præcis, hvornår pengene forlader kontoen, så intet kommer bag på dig.',
        alt: 'Betalingskalender med hvert abonnement på den dag, det trækkes'
      },
      {
        screen: 'overdue',
        title: 'Regninger, du betaler selv',
        text: 'Husleje, el, en faktura. Recurred siger til, hvis en af dem ikke bliver betalt, og registrerer, hvad den reelt kostede.',
        alt: 'En forfalden regning, der venter på at blive markeret som betalt'
      },
      {
        screen: 'analytics-trends',
        title: 'Alle valutaer, én total',
        text: 'Betal i kroner, euro og dollars. Se måneden og året samlet i din egen valuta, med kurser, der holdes opdaterede.',
        alt: 'Søjler med månedlige udgifter, årsoversigten og en fordeling pr. valuta'
      },
      {
        screen: 'optimizer-summary',
        title: 'Opsig det, du ikke bruger',
        text: 'Registrér i en periode, hvor ofte du bruger hver tjeneste. Optimizer viser, hvad du kan droppe, og hvad du sparer.',
        alt: 'Optimizer-oversigt med den årlige besparelse fra opsagte abonnementer'
      }
    ]
  },
  reminders: {
    title: 'Du får besked, før pengene trækkes.',
    text: 'En påmindelse kommer før hver fornyelse, og før en gratis prøveperiode bliver til en betaling. Widgets på hjemmeskærmen viser, hvad der skal betales.',
    upNextAlt: 'Widgetten Næste med de tre kommende betalinger og deres priser',
    thisMonthAlt: 'Widgetten Denne måned, der viser, hvor meget der er betalt indtil videre'
  },
  devices: {
    title: 'Én liste på alle dine enheder.',
    text: 'iPhone, iPad og Mac holdes synkroniseret via din egen iCloud. Tilføj et abonnement på den ene, så er det allerede på de andre.',
    macAlt: 'Recurred som native Mac-app med måneden, kommende betalinger og alle abonnementer',
    ipadAlt: 'Recurred på iPad med oversigten og abonnementerne side om side',
    iphoneAlt: 'Recurred på iPhone'
  },
  duo: {
    eyebrow: 'Lavet til iPhone Duo',
    title: 'Foldet eller åben – den passer bare.',
    text: 'Foldet bruger Recurred hele den ydre skærm. Fold den ud, så mødes de to kolonner præcis ved hængslet, med din måned ved siden af det, der forfalder som det næste.',
    points: [
      'Fuld bredde på den foldede skærm',
      'To kolonner, der deles ved folden',
      'Alle stillinger, stående eller liggende'
    ],
    videoLabel: 'Recurred på iPhone Duo, der foldes ud fra den ydre skærm til den indre',
    foldedAlt: 'Recurred på en foldet iPhone Duo, der bruger hele den ydre skærm',
    openAlt: 'Recurred på en åben iPhone Duo med måneden og kommende betalinger i to kolonner'
  },
  privacy: {
    title: 'Dine abonnementer forbliver dine.',
    text: 'De ligger på din enhed og i din egen iCloud, og de bliver aldrig sendt til os.',
    points: [
      'Ingen konto at oprette',
      'Aldrig noget bank-login',
      'Ingen reklamer eller sporing',
      'Brugsdata kun, hvis du vil'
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
        q: 'Forbinder Recurred sig til min bank?',
        a: 'Nej. Der er intet bank-login og ingen konto at oprette. Du tilføjer selv det, du betaler for, så Recurred rører aldrig dine bankkonti.'
      },
      {
        q: 'Hvor bliver mine data gemt?',
        a: 'På din enhed og i din egen iCloud, hvis du slår synkronisering til. Dine abonnementer bliver aldrig sendt til os. Søger du på nettet efter et firmalogo, er det kun navnet, du skriver, der sendes ud for at finde det, og det kan du slå fra.'
      },
      {
        q: 'Hvilke enheder fungerer den på?',
        a: 'iPhone med iOS 18 eller nyere (også iPhone Duo, foldet eller åben), iPad med iPadOS 18 eller nyere og Mac med macOS 15 eller nyere. Én download fra App Store dækker alle tre, og de holdes synkroniseret via iCloud.'
      },
      {
        q: 'Får jeg en påmindelse, før en gratis prøveperiode slutter?',
        a: 'Ja. Markér et abonnement som prøveperiode, så minder Recurred dig om det, før det bliver til en betaling, præcis som før hver fornyelse.'
      },
      {
        q: 'Kan jeg holde styr på regninger, jeg betaler manuelt?',
        a: 'Ja. Markér husleje, el eller en faktura som manuel betaling. Recurred siger til, når dagen er gået, uden at den er betalt, og registrerer det faktiske beløb, når du markerer den som betalt.'
      },
      {
        q: 'Kan Recurred hjælpe mig med at opsige abonnementer, jeg ikke bruger?',
        a: 'Ja. I en periode, du selv vælger, registrerer du, hvor ofte du bruger hver tjeneste. Optimizer sorterer dem derefter efter brug og viser, hvor meget du ville spare om året ved at skære dem fra, som du næsten aldrig åbner.'
      },
      {
        q: 'Skal jeg have Apple Intelligence?',
        a: 'Nej. Apple Intelligence bruges kun til at beskrive dine abonnementer med almindelige ord og til at foreslå et ikon, begge dele på din enhed. Alt andet, også import af en CSV-fil, fungerer uden.'
      },
      {
        q: 'Findes der en Android-version?',
        a: 'Nej, og der er ingen planer om en. Recurred er bygget til at være helt native på iPhone, iPad og Mac.'
      },
      {
        q: 'Hvem står bag Recurred?',
        a: 'Én uafhængig udvikler. Jeg byggede den for at få styr på mine egne abonnementer og gjorde den derefter god nok til at dele med andre.'
      }
    ]
  },
  cta: {
    title: 'Få styr på dine abonnementer.',
    text: 'Du skal ikke have et abonnement for at holde styr på dine abonnementer.',
    requirements: 'Gratis i App Store. Kræver iOS 18, iPadOS 18 eller macOS 15 eller nyere.'
  },
  sticky: { tagline: 'Styr på abonnementer', get: 'Hent' },
  footer: {
    tagline: 'Abonnementsoversigt til iPhone, iPad og Mac',
    app: 'Recurred',
    elsewhere: 'Andre steder',
    follow: 'Følg os',
    privacyPolicy: 'Privatlivspolitik',
    englishOnly: 'på engelsk'
  }
} satisfies LandingCopy
