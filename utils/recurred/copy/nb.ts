import type { LandingCopy } from './types'

export default {
  meta: {
    title: 'Recurred: Abonnementsoversikt for iPhone, iPad og Mac',
    description:
      'Se hver fornyelse før pengene trekkes. Påminnelser før gratis prøveperioder slutter, en betalingskalender og Optimizer. Ingen konto, ingen bankpålogging.'
  },
  nav: { features: 'Funksjoner', privacy: 'Personvern', support: 'Kundestøtte', language: 'Språk' },
  hero: {
    eyebrow: 'Abonnementsoversikt for iPhone, iPad og Mac',
    title: 'Se hver fornyelse *før pengene trekkes.*',
    text: 'Se hva som fornyes snart, få påminnelse før gratis prøveperioder slutter, og finn ut hva du bør si opp.',
    chips: ['Uten konto', 'Uten bankpålogging', 'Helt på norsk'],
    note: 'Gratis. Uten reklame.',
    alt: 'Recurred på iPhone: hva som fornyes neste gang, og alle abonnementer med pris og fornyelsesdato'
  },
  badgeAlt: 'Last ned i App Store',
  tour: {
    title: 'Alle betalinger i full oversikt.',
    text: 'Hva som fornyes snart, hver betaling på sin dag, hele året i én sum, og hva du kan kutte.',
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
        title: 'Legg til på sekunder',
        text: 'Velg blant over 1300 populære tjenester, eller søk opp et hvilket som helst selskap og bruk den ekte logoen deres.',
        alt: 'Recurreds skjerm for å legge til, med et rutenett av populære tjenester å velge blant'
      },
      {
        screen: 'import-describe-result',
        title: 'Eller bare beskriv dem',
        text: 'Skriv listen din med vanlige ord, eller si den høyt. Apple Intelligence fyller inn detaljene, helt på enheten din.',
        alt: 'Abonnementer som Recurred har fylt inn ut fra en setning som beskriver dem'
      },
      {
        screen: 'analytics-calendar',
        title: 'Hver betaling på sin dag',
        text: 'En kalender over måneden viser nøyaktig når pengene går fra kontoen, så ingenting kommer som en overraskelse.',
        alt: 'Betalingskalender med hvert abonnement på dagen det trekkes'
      },
      {
        screen: 'overdue',
        title: 'Regninger du betaler selv',
        text: 'Husleie, strøm, en faktura. Recurred sier fra når en av dem ikke blir betalt, og fører opp hva den faktisk kostet.',
        alt: 'En forfalt regning som venter på å bli markert som betalt'
      },
      {
        screen: 'analytics-trends',
        title: 'Alle valutaer, én sum',
        text: 'Betaler du i kroner, euro og dollar? Se måneden og året i din egen valuta, med oppdaterte valutakurser.',
        alt: 'Månedlige utgifter som stolper, årsoversikten og en fordeling etter valuta'
      },
      {
        screen: 'optimizer-summary',
        title: 'Si opp det du ikke bruker',
        text: 'Registrer i en periode hvor ofte du bruker hver tjeneste. Optimizer viser hva du bør kutte og hvor mye du sparer.',
        alt: 'Optimizer-oppsummering med den årlige besparelsen fra oppsagte abonnementer'
      }
    ]
  },
  reminders: {
    title: 'Du får beskjed før pengene trekkes.',
    text: 'En påminnelse kommer før hver fornyelse og før en gratis prøveperiode blir til en betaling. Med widgeter ser du hva som forfaller, rett på Hjem-skjermen.',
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
    title: 'Lukket eller åpen, den passer.',
    text: 'Lukket bruker Recurred hele den ytre skjermen. Brett den ut, så møtes de to kolonnene rett ved hengselet, med måneden ved siden av det som forfaller snart.',
    points: [
      'Full bredde på den lukkede skjermen',
      'To kolonner som deles ved bretten',
      'Alle stillinger, stående eller liggende'
    ],
    videoLabel: 'Recurred på iPhone Duo som brettes ut fra den ytre skjermen til den indre',
    foldedAlt: 'Recurred på en lukket iPhone Duo, som bruker hele den ytre skjermen',
    openAlt: 'Recurred på en åpen iPhone Duo med måneden og kommende betalinger i to kolonner'
  },
  privacy: {
    title: 'Abonnementene dine forblir dine.',
    text: 'De ligger på enheten din og i din egen iCloud, og de blir aldri sendt til oss.',
    points: [
      'Ingen konto å opprette',
      'Aldri bankpålogging',
      'Ingen reklame, ingen sporing',
      'Bruksdata bare om du sier ja'
    ],
    link: 'Les personvernerklæringen'
  },
  languages: {
    title: 'Snakker språket ditt.',
    text: 'Recurred er oversatt til 24 språk og fungerer med alle valutaer.'
  },
  faq: {
    title: 'Spørsmål og svar.',
    items: [
      {
        q: 'Er Recurred gratis?',
        a: 'Ja. Den er gratis å laste ned, uten reklame, og du trenger ikke et abonnement for å holde styr på abonnementene dine.'
      },
      {
        q: 'Kobler Recurred seg til banken min?',
        a: 'Nei. Det finnes ingen bankpålogging og ingen konto å opprette. Du legger selv inn det du betaler for, så Recurred rører aldri bankkontoene dine.'
      },
      {
        q: 'Hvor lagres dataene mine?',
        a: 'På enheten din, og i din egen iCloud hvis du slår på synkronisering. Abonnementene dine blir aldri sendt til oss. Søker du på nettet etter logoen til et selskap, sendes bare navnet du skriver inn, og du kan slå dette av.'
      },
      {
        q: 'Hvilke enheter fungerer den på?',
        a: 'iPhone med iOS 18 eller nyere (også iPhone Duo, lukket eller åpen), iPad med iPadOS 18 eller nyere og Mac med macOS 15 eller nyere. Én nedlasting fra App Store dekker alle tre, synkronisert via iCloud.'
      },
      {
        q: 'Får jeg en påminnelse før en gratis prøveperiode slutter?',
        a: 'Ja. Merk et abonnement som prøveperiode, så minner Recurred deg på det før det blir til en betaling, akkurat som før hver fornyelse.'
      },
      {
        q: 'Kan jeg holde styr på regninger jeg betaler selv?',
        a: 'Ja. Merk husleie, strøm eller en faktura som noe du betaler selv. Recurred sier fra når dagen passerer uten betaling, og fører opp det faktiske beløpet når du markerer den som betalt.'
      },
      {
        q: 'Kan Recurred hjelpe meg å si opp abonnementer jeg ikke bruker?',
        a: 'Ja. I en periode du velger selv, registrerer du hvor ofte du bruker hver tjeneste. Optimizer sorterer dem så etter bruk og viser hvor mye du kan spare i året ved å kutte dem du nesten aldri åpner.'
      },
      {
        q: 'Trenger jeg Apple Intelligence?',
        a: 'Nei. Apple Intelligence brukes bare når du beskriver abonnementene dine med vanlige ord og til å foreslå et symbol, begge deler på enheten din. Alt annet, også import av en CSV-fil, fungerer uten.'
      },
      {
        q: 'Finnes det en Android-versjon?',
        a: 'Nei, og det er ikke planlagt. Recurred er laget for å være helt innebygd på iPhone, iPad og Mac.'
      },
      {
        q: 'Hvem lager Recurred?',
        a: 'Én uavhengig utvikler. Jeg laget den for å få kontroll på mine egne abonnementer, og gjorde den deretter god nok til å dele med andre.'
      }
    ]
  },
  cta: {
    title: 'Få kontroll på abonnementene dine.',
    text: 'Du trenger ikke et abonnement for å holde styr på abonnementene dine.',
    requirements: 'Gratis i App Store. Krever iOS 18, iPadOS 18 eller macOS 15 eller nyere.'
  },
  sticky: { tagline: 'Abonnementsoversikt', get: 'Hent' },
  footer: {
    tagline: 'Abonnementsoversikt for iPhone, iPad og Mac',
    app: 'Recurred',
    elsewhere: 'Andre steder',
    follow: 'Følg oss',
    privacyPolicy: 'Personvernerklæring',
    englishOnly: 'på engelsk'
  }
} satisfies LandingCopy
