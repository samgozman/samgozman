import type { LandingCopy } from './types'

export default {
  meta: {
    title: 'Recurred: håll koll på prenumerationer – iPhone, iPad, Mac',
    description:
      'Se varje förnyelse innan pengarna dras. Påminnelser innan provperioder går ut, en betalningskalender och Optimizer. Inget konto, ingen bankinloggning.'
  },
  nav: { features: 'Funktioner', privacy: 'Integritet', support: 'Support', language: 'Språk' },
  hero: {
    eyebrow: 'Prenumerationskoll för iPhone, iPad och Mac',
    title: 'Ha koll på varje förnyelse *innan pengarna dras.*',
    text: 'Se vad som förnyas härnäst, bli påmind innan en gratis provperiod går ut och hitta det du kan säga upp.',
    chips: ['Inget konto', 'Ingen bankkoppling', 'På svenska'],
    note: 'Gratis att hämta. Ingen reklam.',
    alt: 'Recurred på iPhone: vad som förnyas härnäst och alla prenumerationer med pris och förnyelsedatum'
  },
  badgeAlt: 'Hämta i App Store',
  tour: {
    title: 'Alla betalningar, svart på vitt.',
    text: 'Vad som förnyas härnäst, varje betalning på sin dag, hela året i en summa och det du kan dra ner på.',
    label: 'En kort rundtur i Recurred på iPhone',
    play: 'Spela upp rundturen',
    pause: 'Pausa rundturen'
  },
  features: {
    title: 'Passar hur du än betalar.',
    learnMore: 'Läs mer',
    all: 'Se alla funktioner',
    items: [
      {
        screen: 'add-subscription',
        title: 'Lägg till på några sekunder',
        text: 'Välj bland över 1\u00a0000 populära tjänster eller sök upp vilket företag som helst, så får du rätt logotyp.',
        alt: 'Recurreds vy för att lägga till, med ett rutnät av populära tjänster att välja bland'
      },
      {
        screen: 'import-describe-result',
        title: 'Eller berätta bara vad du har',
        text: 'Skriv eller diktera listan med egna ord. Apple Intelligence fyller i uppgifterna, direkt på din enhet.',
        alt: 'Prenumerationer som Recurred har fyllt i utifrån en mening som beskriver dem'
      },
      {
        screen: 'analytics-calendar',
        title: 'Varje betalning på sin dag',
        text: 'Månadskalendern visar exakt när pengarna lämnar kontot, så att inget kommer som en överraskning.',
        alt: 'Betalningskalender med varje prenumeration på den dag den dras'
      },
      {
        screen: 'overdue',
        title: 'Räkningar du betalar själv',
        text: 'Hyra, el, en faktura. Recurred säger till om något inte blir betalt i tid och sparar vad det faktiskt kostade.',
        alt: 'En förfallen räkning som väntar på att markeras som betald'
      },
      {
        screen: 'analytics-trends',
        title: 'Alla valutor, en summa',
        text: 'Betalar du i euro, dollar och pund ser du ändå månaden och året i din egen valuta, med aktuella växelkurser.',
        alt: 'Staplar med månadens utgifter, årsöversikten och en uppdelning per valuta'
      },
      {
        screen: 'optimizer-summary',
        title: 'Säg upp det du inte använder',
        text: 'Logga hur ofta du använder varje tjänst under en period. Optimizer visar vad du kan säga upp och hur mycket du sparar.',
        alt: 'Optimizer-sammanfattning med den årliga besparingen från avslutade prenumerationer'
      }
    ]
  },
  reminders: {
    title: 'Recurred säger till innan pengarna dras.',
    text: 'Du får en påminnelse före varje förnyelse och innan en gratis provperiod börjar kosta pengar. Med widgetar ser du vad som ska betalas direkt på hemskärmen.',
    upNextAlt: 'Widgeten Härnäst med de tre kommande betalningarna och deras priser',
    thisMonthAlt: 'Widgeten Den här månaden som visar hur mycket som har betalats hittills'
  },
  devices: {
    title: 'Samma lista på alla dina enheter.',
    text: 'iPhone, iPad och Mac synkas via ditt eget iCloud. Lägg till en prenumeration på en enhet så finns den redan på de andra.',
    macAlt:
      'Recurred som en riktig Mac-app med månaden, kommande betalningar och alla prenumerationer',
    ipadAlt: 'Recurred på iPad med översikten och prenumerationerna sida vid sida',
    iphoneAlt: 'Recurred på iPhone'
  },
  duo: {
    eyebrow: 'Gjord för iPhone Duo',
    title: 'Lika bra ihopfälld som uppfälld.',
    text: 'När telefonen är ihopfälld använder Recurred hela ytterskärmen. Fäll upp den så möts de två kolumnerna precis vid gångjärnet, med månadsöversikten bredvid det som ska betalas härnäst.',
    points: [
      'Full bredd på den ihopfällda skärmen',
      'Två kolumner som delas vid vecket',
      'Alla lägen, stående eller liggande'
    ],
    videoLabel: 'Recurred på iPhone Duo, som fälls upp från ytterskärmen till innerskärmen',
    foldedAlt: 'Recurred på en ihopfälld iPhone Duo, över hela ytterskärmen',
    openAlt: 'Recurred på en öppen iPhone Duo med månaden och kommande betalningar i två kolumner'
  },
  privacy: {
    title: 'Dina prenumerationer stannar hos dig.',
    text: 'De sparas på din enhet och i ditt eget iCloud, och skickas aldrig till oss.',
    points: [
      'Inget konto behövs',
      'Aldrig någon bankinloggning',
      'Ingen reklam, ingen spårning',
      'Användningsdata bara om du vill'
    ],
    link: 'Läs integritetspolicyn'
  },
  languages: {
    title: 'Talar ditt språk.',
    text: 'Recurred finns på 24 språk och fungerar med alla valutor.'
  },
  faq: {
    title: 'Frågor och svar.',
    items: [
      {
        q: 'Är Recurred gratis?',
        a: 'Ja. Appen är gratis att hämta och har ingen reklam, och du behöver ingen prenumeration för att hålla koll på dina prenumerationer.'
      },
      {
        q: 'Kopplas Recurred till min bank?',
        a: 'Nej. Du loggar inte in på banken och skapar inget konto. Du lägger själv in det du betalar för, och Recurred kommer aldrig åt dina bankkonton.'
      },
      {
        q: 'Var sparas mina data?',
        a: 'På din enhet, och i ditt eget iCloud om du slår på synkning. Dina prenumerationer skickas aldrig till oss. Om du söker efter ett företags logotyp på webben skickas bara namnet du skriver, och den sökningen kan du stänga av.'
      },
      {
        q: 'Vilka enheter fungerar Recurred på?',
        a: 'iPhone med iOS 18 eller senare (även iPhone Duo, ihopfälld eller öppen), iPad med iPadOS 18 eller senare och Mac med macOS 15 eller senare. Du hämtar appen en gång i App Store och har den sedan på alla tre, synkad via iCloud.'
      },
      {
        q: 'Får jag en påminnelse innan en gratis provperiod tar slut?',
        a: 'Ja. Markera prenumerationen som provperiod, så påminner Recurred dig innan den börjar kosta pengar, precis som före varje förnyelse.'
      },
      {
        q: 'Kan jag hålla koll på räkningar jag betalar manuellt?',
        a: 'Ja. Markera hyran, elen eller en faktura som ”Betalas manuellt”. Recurred säger till om förfallodagen passerar utan att du har betalat, och sparar det faktiska beloppet när du markerar räkningen som betald.'
      },
      {
        q: 'Kan Recurred hjälpa mig att säga upp prenumerationer jag inte använder?',
        a: 'Ja. Under en period som du själv väljer loggar du hur ofta du använder varje tjänst. Optimizer sorterar sedan tjänsterna efter användning och visar hur mycket du skulle spara per år på att säga upp dem du knappt öppnar.'
      },
      {
        q: 'Behöver jag Apple Intelligence?',
        a: 'Nej. Apple Intelligence behövs bara när du beskriver dina prenumerationer med egna ord och när appen föreslår en symbol, och båda sker på din enhet. Allt annat fungerar utan, även import av en CSV-fil.'
      },
      {
        q: 'Finns det en version för Android?',
        a: 'Nej, och det finns inga planer på det. Recurred är byggd från grunden för iPhone, iPad och Mac.'
      },
      {
        q: 'Vem står bakom Recurred?',
        a: 'En oberoende utvecklare. Jag byggde appen för att få ordning på mina egna prenumerationer och har sedan slipat på den tills den blev bra nog att dela med andra.'
      }
    ]
  },
  cta: {
    title: 'Få koll på dina prenumerationer.',
    text: 'Ingen prenumeration krävs för att hålla koll på dina prenumerationer.',
    requirements: 'Gratis i App Store. Kräver minst iOS 18, iPadOS 18 eller macOS 15.'
  },
  sticky: { tagline: 'Prenumerationskoll', get: 'Hämta' },
  footer: {
    tagline: 'Prenumerationskoll för iPhone, iPad och Mac',
    app: 'Recurred',
    elsewhere: 'Övriga länkar',
    follow: 'Följ',
    privacyPolicy: 'Integritetspolicy',
    englishOnly: 'på engelska'
  }
} satisfies LandingCopy
