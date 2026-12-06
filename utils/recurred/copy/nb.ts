import type { LandingCopy } from './types'

export default {
  meta: {
    title: 'Recurred: abonnementsoversikt for iPhone, iPad og Mac',
    description:
      'Se alle fornyelser før pengene trekkes. Påminnelser før gratis prøveperioder går ut, betalingskalender og Optimizer. Ingen konto, ingen bankpålogging.'
  },
  nav: { features: 'Funksjoner', privacy: 'Personvern', support: 'Kundestøtte', language: 'Språk' },
  hero: {
    eyebrow: 'Abonnementsoversikt for iPhone, iPad og Mac',
    title: 'Se alle fornyelser *før pengene trekkes.*',
    text: 'Recurred viser hva som fornyes snart, varsler før prøveperioder går ut og peker ut det du kan si opp.',
    chips: ['Uten konto', 'Uten bankpålogging', 'På norsk'],
    note: 'Gratis å laste ned. Ingen reklame.',
    alt: 'Recurred på iPhone: det som fornyes snart, og alle abonnementene med pris og fornyelsesdato'
  },
  badgeAlt: 'Last ned fra App Store',
  tour: {
    title: 'Full oversikt over alle betalinger.',
    text: 'Det som fornyes snart, hver betaling på sin dag, hele året i én sum og det du kan kutte.',
    label: 'En kort omvisning i Recurred på iPhone',
    play: 'Spill av omvisningen',
    pause: 'Sett omvisningen på pause'
  },
  features: {
    title: 'Laget for måten du betaler på.',
    learnMore: 'Les mer',
    all: 'Se alle funksjonene',
    items: [
      {
        screen: 'add-subscription',
        title: 'Legg inn på få sekunder',
        text: 'Velg blant over 1000 populære tjenester, eller søk opp andre selskaper og få riktig logo.',
        alt: 'Skjermen for å legge til abonnementer i Recurred, med et rutenett av populære tjenester'
      },
      {
        screen: 'import-describe-result',
        title: 'Eller bare beskriv dem',
        text: 'Skriv eller dikter listen din med helt vanlige ord. Apple Intelligence fyller ut detaljene, lokalt på enheten.',
        alt: 'Abonnementer som Recurred har hentet ut av en setning som beskriver dem'
      },
      {
        screen: 'analytics-calendar',
        title: 'Hver betaling på sin dag',
        text: 'Månedskalenderen viser nøyaktig når pengene går fra kontoen, så ingenting kommer som en overraskelse.',
        alt: 'Betalingskalender med hvert abonnement på dagen det trekkes'
      },
      {
        screen: 'overdue',
        title: 'Regninger du betaler selv',
        text: 'Husleie, strøm, en faktura. Recurred sier fra når noe ikke er betalt i tide, og noterer hva det faktisk kostet.',
        alt: 'En forfalt regning som venter på å bli markert som betalt'
      },
      {
        screen: 'analytics-trends',
        title: 'Alle valutaer, én sum',
        text: 'Noe i euro, noe i dollar, noe i pund. Måneden og året ser du i din egen valuta, med oppdaterte kurser.',
        alt: 'Stolpediagram over månedlige utgifter, årsoversikten og fordelingen etter valuta'
      },
      {
        screen: 'optimizer-summary',
        title: 'Si opp det du ikke bruker',
        text: 'I en periode registrerer du selv hvor ofte du bruker hver tjeneste. Optimizer viser hva du bør kutte, og hva du sparer.',
        alt: 'Optimizer-oppsummering som viser hva du sparer i året på oppsagte abonnementer'
      }
    ]
  },
  reminders: {
    title: 'Du får beskjed før pengene trekkes.',
    text: 'Recurred varsler deg før hver fornyelse og før en gratis prøveperiode går over til betaling. Widgetene viser det som forfaller, rett på Hjem-skjermen.',
    upNextAlt: 'Widgeten Neste med de tre kommende betalingene og prisene deres',
    thisMonthAlt: 'Widgeten Denne måneden, som viser hvor mye som er betalt så langt'
  },
  devices: {
    title: 'Én liste på alle enhetene dine.',
    text: 'iPhone, iPad og Mac, synkronisert via din egen iCloud. Legg til et abonnement på én, så ligger det allerede på de andre.',
    macAlt: 'Recurred som en ekte Mac-app med måneden, kommende betalinger og alle abonnementer',
    ipadAlt: 'Recurred på iPad med oversikten og abonnementene side om side',
    iphoneAlt: 'Recurred på iPhone'
  },
  duo: {
    eyebrow: 'Laget for iPhone Duo',
    title: 'Lukket eller åpen, alt får plass.',
    text: 'Lukket bruker Recurred hele ytterskjermen. Bretter du den ut, møtes de to kolonnene akkurat ved hengselet, med måneden ved siden av det som forfaller snart.',
    points: [
      'Full bredde på ytterskjermen',
      'To kolonner som deles ved bretten',
      'Alle stillinger, stående eller liggende'
    ],
    videoLabel: 'Recurred på iPhone Duo som brettes ut fra ytterskjermen til innerskjermen',
    foldedAlt: 'Recurred på en lukket iPhone Duo, over hele ytterskjermen',
    openAlt: 'Recurred på en åpen iPhone Duo med måneden og kommende betalinger i to kolonner'
  },
  privacy: {
    title: 'Abonnementene dine blir hos deg.',
    text: 'De ligger på enheten din og i din egen iCloud, og sendes aldri til oss.',
    points: [
      'Ingen konto å opprette',
      'Aldri bankpålogging',
      'Ingen reklame, ingen sporing',
      'Bruksdata bare om du sier ja'
    ],
    link: 'Les personvernerklæringen'
  },
  languages: {
    title: 'På ditt språk.',
    text: 'Recurred er oversatt til 24 språk og fungerer med alle valutaer.'
  },
  faq: {
    title: 'Spørsmål og svar.',
    items: [
      {
        q: 'Er Recurred gratis?',
        a: 'Ja. Appen er gratis å laste ned og har ingen reklame, og du trenger ikke abonnement for å holde styr på abonnementene dine.'
      },
      {
        q: 'Kobler Recurred seg til banken min?',
        a: 'Nei. Det er ingen bankpålogging og ingen konto å opprette. Du legger selv inn det du betaler for, så Recurred aldri får tilgang til bankkontoene dine.'
      },
      {
        q: 'Hvor lagres dataene mine?',
        a: 'På enheten din, og i din egen iCloud hvis du slår på synkronisering. Abonnementene dine sendes aldri til oss. Søker du på nettet etter logoen til et selskap, sendes bare navnet du skriver inn, og det kan du slå av.'
      },
      {
        q: 'Hvilke enheter fungerer Recurred på?',
        a: 'iPhone med iOS 18 eller nyere (også iPhone Duo, lukket eller åpen), iPad med iPadOS 18 eller nyere og Mac med macOS 15 eller nyere. Du laster ned én gang fra App Store og får appen på alle tre, synkronisert via iCloud.'
      },
      {
        q: 'Får jeg en påminnelse før en gratis prøveperiode slutter?',
        a: 'Ja. Merk et abonnement som prøveperiode, så minner Recurred deg på det før det går over til betaling, akkurat som før hver fornyelse.'
      },
      {
        q: 'Kan jeg holde styr på regninger jeg betaler selv?',
        a: 'Ja. Merk husleie, strøm eller en faktura som en regning du betaler selv. Recurred sier fra hvis forfallsdagen passerer uten betaling, og lagrer det faktiske beløpet når du markerer regningen som betalt.'
      },
      {
        q: 'Kan Recurred hjelpe meg å si opp abonnementer jeg ikke bruker?',
        a: 'Ja. I en periode du velger selv, registrerer du hvor ofte du bruker hver tjeneste. Deretter sorterer Optimizer dem etter bruk og viser hvor mye du kan spare i året ved å kutte dem du nesten aldri åpner.'
      },
      {
        q: 'Trenger jeg Apple Intelligence?',
        a: 'Nei. Apple Intelligence brukes bare til å tolke abonnementer du beskriver med vanlige ord og til å foreslå et symbol, begge deler lokalt på enheten. Alt annet fungerer uten, også import av CSV-filer.'
      },
      {
        q: 'Finnes det en Android-versjon?',
        a: 'Nei, og det er heller ikke planlagt. Recurred er laget som en ekte app for iPhone, iPad og Mac.'
      },
      {
        q: 'Hvem står bak Recurred?',
        a: 'Én uavhengig utvikler. Jeg laget appen for å få kontroll på mine egne abonnementer, og finpusset den til den var god nok til å dele med andre.'
      }
    ]
  },
  cta: {
    title: 'Få kontroll på abonnementene dine.',
    text: 'Du trenger ikke abonnement for å holde styr på abonnementene dine.',
    requirements: 'Gratis i App Store. Krever iOS 18, iPadOS 18 eller macOS 15 eller nyere.'
  },
  sticky: { tagline: 'Abonnementsoversikt', get: 'Hent' },
  footer: {
    tagline: 'Abonnementsoversikt for iPhone, iPad og Mac',
    app: 'Recurred',
    elsewhere: 'Andre steder',
    follow: 'Følg',
    privacyPolicy: 'Personvernerklæring',
    englishOnly: 'på engelsk'
  }
} satisfies LandingCopy
