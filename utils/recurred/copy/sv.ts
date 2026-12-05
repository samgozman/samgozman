import type { LandingCopy } from './types'

export default {
  meta: {
    title: 'Recurred: Prenumerationskoll för iPhone, iPad & Mac',
    description:
      'Ha koll på varje förnyelse innan pengarna dras. Påminnelser innan provperioder tar slut, en betalningskalender och Optimizer. Inget konto, ingen bankinloggning.'
  },
  nav: { features: 'Funktioner', privacy: 'Integritet', support: 'Support', language: 'Språk' },
  hero: {
    eyebrow: 'Prenumerationskoll för iPhone, iPad och Mac',
    title: 'Ha koll på varje förnyelse *innan pengarna dras.*',
    text: 'Se vad som förnyas härnäst, få en påminnelse innan gratis provperioder tar slut och hitta det du kan säga upp.',
    chips: ['Inget konto', 'Ingen bankkoppling', 'Helt på svenska'],
    note: 'Gratis och utan reklam.',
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
    title: 'Byggd för hur du betalar.',
    learnMore: 'Läs mer',
    all: 'Se alla funktioner',
    items: [
      {
        screen: 'add-subscription',
        title: 'Lägg till på sekunder',
        text: 'Välj bland över 1 000 populära tjänster eller sök efter vilket företag som helst och få dess riktiga logotyp.',
        alt: 'Recurreds vy för att lägga till, med ett rutnät av populära tjänster att välja bland'
      },
      {
        screen: 'import-describe-result',
        title: 'Eller beskriv dem bara',
        text: 'Skriv eller diktera din lista med egna ord. Apple Intelligence fyller i uppgifterna, direkt på din enhet.',
        alt: 'Prenumerationer som Recurred har fyllt i utifrån en mening som beskriver dem'
      },
      {
        screen: 'analytics-calendar',
        title: 'Varje betalning på sin dag',
        text: 'En kalender över månaden visar exakt när pengarna lämnar kontot, så att inget kommer som en överraskning.',
        alt: 'Betalningskalender med varje prenumeration på den dag den dras'
      },
      {
        screen: 'overdue',
        title: 'Räkningar du betalar själv',
        text: 'Hyra, el, en faktura. Recurred säger till när en inte har betalats i tid och noterar vad den faktiskt kostade.',
        alt: 'En förfallen räkning som väntar på att markeras som betald'
      },
      {
        screen: 'analytics-trends',
        title: 'Valfri valuta, en summa',
        text: 'Betala i kronor, euro och dollar. Se månaden och året i din egen valuta, med växelkurser som hålls uppdaterade.',
        alt: 'Staplar med månadens utgifter, årsöversikten och en uppdelning per valuta'
      },
      {
        screen: 'optimizer-summary',
        title: 'Säg upp det du inte använder',
        text: 'Notera hur ofta du använder varje tjänst under en period. Optimizer visar vad du kan stryka och hur mycket du sparar.',
        alt: 'Optimizer-sammanfattning med den årliga besparingen från avslutade prenumerationer'
      }
    ]
  },
  reminders: {
    title: 'Recurred säger till innan pengarna dras.',
    text: 'En påminnelse kommer före varje förnyelse och innan en gratis provperiod övergår till betald. Widgetar visar det som förfaller direkt på hemskärmen.',
    upNextAlt: 'Widgeten Härnäst med de tre kommande betalningarna och deras priser',
    thisMonthAlt: 'Widgeten Den här månaden som visar hur mycket som har betalats hittills'
  },
  devices: {
    title: 'En lista på alla dina enheter.',
    text: 'iPhone, iPad och Mac hålls i synk via ditt eget iCloud. Lägg till en prenumeration på en enhet så finns den redan på de andra.',
    macAlt:
      'Recurred som en äkta Mac-app med månaden, kommande betalningar och alla prenumerationer',
    ipadAlt: 'Recurred på iPad med översikten och prenumerationerna sida vid sida',
    iphoneAlt: 'Recurred på iPhone'
  },
  duo: {
    eyebrow: 'Gjord för iPhone Duo',
    title: 'Ihopfälld eller öppen – den passar alltid.',
    text: 'Ihopfälld använder Recurred hela ytterskärmen. Fäll upp den så möts de två kolumnerna precis vid gångjärnet, med din månad bredvid det som förfaller härnäst.',
    points: [
      'Full bredd på den ihopfällda skärmen',
      'Två kolumner som delas vid vikningen',
      'Alla lägen, stående eller liggande'
    ],
    videoLabel: 'Recurred på iPhone Duo, som fälls upp från ytterskärmen till innerskärmen',
    foldedAlt: 'Recurred på en ihopfälld iPhone Duo, över hela ytterskärmen',
    openAlt: 'Recurred på en öppen iPhone Duo med månaden och kommande betalningar i två kolumner'
  },
  privacy: {
    title: 'Dina prenumerationer förblir dina.',
    text: 'De finns på din enhet och i ditt eget iCloud, och skickas aldrig till oss.',
    points: [
      'Inget konto att skapa',
      'Aldrig någon bankinloggning',
      'Ingen reklam, ingen spårning',
      'Frivillig användningsdata'
    ],
    link: 'Läs integritetspolicyn'
  },
  languages: {
    title: 'Talar ditt språk.',
    text: 'Recurred är översatt till 24 språk och fungerar med alla valutor.'
  },
  faq: {
    title: 'Frågor och svar.',
    items: [
      {
        q: 'Är Recurred gratis?',
        a: 'Ja. Appen är gratis att hämta och utan reklam, och ingen prenumeration krävs för att hålla koll på dina prenumerationer.'
      },
      {
        q: 'Kopplas Recurred till min bank?',
        a: 'Nej. Det finns ingen bankinloggning och inget konto att skapa. Du lägger själv till det du betalar för, så att Recurred aldrig rör dina bankkonton.'
      },
      {
        q: 'Var sparas min data?',
        a: 'På din enhet, och i ditt eget iCloud om du slår på synkning. Dina prenumerationer skickas aldrig till oss. Om du söker efter ett företags logotyp på webben skickas bara namnet du skriver för att hitta den, och det kan du stänga av.'
      },
      {
        q: 'Vilka enheter fungerar Recurred på?',
        a: 'iPhone med iOS 18 eller senare (även iPhone Duo, ihopfälld eller öppen), iPad med iPadOS 18 eller senare och Mac med macOS 15 eller senare. En nedladdning från App Store räcker för alla tre, och iCloud håller dem i synk.'
      },
      {
        q: 'Får jag en påminnelse innan en gratis provperiod tar slut?',
        a: 'Ja. Markera en prenumeration som provperiod så påminner Recurred dig innan den övergår till betald, precis som före varje förnyelse.'
      },
      {
        q: 'Kan jag hålla koll på räkningar jag betalar manuellt?',
        a: 'Ja. Markera hyra, el eller en faktura som betalas manuellt. Recurred säger till när dagen passerar utan betalning och noterar det faktiska beloppet när du markerar den som betald.'
      },
      {
        q: 'Kan Recurred hjälpa mig att säga upp prenumerationer jag inte använder?',
        a: 'Ja. Under en period du själv väljer noterar du hur ofta du använder varje tjänst. Optimizer sorterar dem sedan efter användning och visar hur mycket du skulle spara per år genom att stryka dem du knappt öppnar.'
      },
      {
        q: 'Behöver jag Apple Intelligence?',
        a: 'Nej. Den används bara när du beskriver dina prenumerationer med egna ord och för att föreslå en symbol, i båda fallen på din enhet. Allt annat, även import av en CSV-fil, fungerar utan den.'
      },
      {
        q: 'Finns det en version för Android?',
        a: 'Nej, och det finns inga planer på någon. Recurred är gjord för att vara helt inbyggd på iPhone, iPad och Mac.'
      },
      {
        q: 'Vem står bakom Recurred?',
        a: 'En oberoende utvecklare. Jag byggde appen för att få koll på mina egna prenumerationer och gjorde den sedan bra nog att dela med mig av.'
      }
    ]
  },
  cta: {
    title: 'Få koll på dina prenumerationer.',
    text: 'Ingen prenumeration krävs för att hålla koll på dina prenumerationer.',
    requirements: 'Gratis i App Store. Kräver iOS 18, iPadOS 18 eller macOS 15 eller senare.'
  },
  sticky: { tagline: 'Prenumerationskoll', get: 'Hämta' },
  footer: {
    tagline: 'Prenumerationskoll för iPhone, iPad och Mac',
    app: 'Recurred',
    elsewhere: 'På andra håll',
    follow: 'Följ oss',
    privacyPolicy: 'Integritetspolicy',
    englishOnly: 'på engelska'
  }
} satisfies LandingCopy
