import type { LandingCopy } from './types'

export default {
  meta: {
    title: 'Recurred: Správce předplatných pro iPhone, iPad a Mac',
    description:
      'O každém obnovení víte dřív, než zaplatíte. Připomínky před koncem zkušebního období, kalendář plateb a Optimizer. Bez účtu a bez napojení na banku.'
  },
  nav: { features: 'Funkce', privacy: 'Soukromí', support: 'Podpora', language: 'Jazyk' },
  hero: {
    eyebrow: 'Správce předplatných pro iPhone, iPad a Mac',
    title: 'O každém obnovení víte *dřív, než zaplatíte.*',
    text: 'Recurred ukáže, co se obnoví nejdřív, připomene konec zkušebního období a pomůže najít, co zrušit.',
    chips: ['Bez účtu', 'Bez napojení na banku', '24 jazyků'],
    note: 'Zdarma ke stažení. Bez reklam.',
    alt: 'Recurred na iPhonu: co se obnoví nejdřív a všechna předplatná s cenou a datem obnovení'
  },
  badgeAlt: 'Stáhnout v App Store',
  tour: {
    title: 'Každá platba jako na dlani.',
    text: 'Co se obnoví nejdřív, kdy která platba odejde, kolik vás stojí celý rok a co můžete zrušit.',
    label: 'Krátká prohlídka aplikace Recurred na iPhonu',
    play: 'Přehrát prohlídku',
    pause: 'Pozastavit prohlídku'
  },
  features: {
    title: 'Počítá s tím, jak opravdu platíte.',
    learnMore: 'Zjistit víc',
    all: 'Všechny funkce',
    items: [
      {
        screen: 'add-subscription',
        title: 'Předplatná přidáte za pár vteřin',
        text: 'Vyberte si z více než 1\u00a0000 populárních služeb nebo vyhledejte jakoukoli firmu i s jejím logem.',
        alt: 'Obrazovka přidání v aplikaci Recurred s mřížkou populárních služeb'
      },
      {
        screen: 'import-describe-result',
        title: 'Nebo je prostě popište',
        text: 'Seznam napište nebo nadiktujte vlastními slovy v jazyce, který Apple Intelligence podporuje. Ta pak přímo v zařízení doplní podrobnosti.',
        alt: 'Předplatná vyplněná podle jedné věty s popisem'
      },
      {
        screen: 'analytics-calendar',
        title: 'Každá platba ve svůj den',
        text: 'Kalendář na celý měsíc ukáže, kdy přesně odcházejí peníze, takže vás žádná platba nezaskočí.',
        alt: 'Kalendář plateb s každým předplatným v den, kdy se platí'
      },
      {
        screen: 'overdue',
        title: 'Platby, které neodejdou samy',
        text: 'Nájem, elektřina, faktura. Recurred upozorní, když něco zůstane nezaplacené, a zapíše skutečnou částku.',
        alt: 'Platba po termínu čeká, až ji označíte jako zaplacenou'
      },
      {
        screen: 'analytics-trends',
        title: 'Jakákoli měna, jeden součet',
        text: 'Platíte v eurech, dolarech i librách, ale součet za měsíc a rok vidíte ve své měně. Kurzy se průběžně aktualizují.',
        alt: 'Sloupce měsíčních výdajů, roční souhrn a rozpis podle měn'
      },
      {
        screen: 'optimizer-summary',
        title: 'Zrušte, co nepoužíváte',
        text: 'Nějakou dobu zapisujte, jak často kterou službu používáte. Optimizer ukáže, co zrušit a kolik ušetříte.',
        alt: 'Souhrn Optimizeru s roční úsporou za zrušená předplatná'
      }
    ]
  },
  reminders: {
    title: 'Ozve se dřív, než zaplatíte.',
    text: 'Připomínka přijde před každým obnovením i před koncem zkušebního období. Co je splatné, ukážou widgety rovnou na ploše.',
    upNextAlt: 'Widget Na řadě se třemi nejbližšími platbami a jejich cenami',
    thisMonthAlt: 'Widget Tento měsíc s přehledem, kolik je zatím zaplaceno'
  },
  devices: {
    title: 'Jeden seznam na všech zařízeních.',
    text: 'Váš vlastní iCloud propojí iPhone, iPad i Mac. Co přidáte na jednom zařízení, máte hned i na ostatních.',
    macAlt:
      'Recurred jako nativní aplikace pro Mac s přehledem měsíce, nejbližšími platbami a všemi předplatnými',
    ipadAlt: 'Recurred na iPadu s přehledem a předplatnými vedle sebe',
    iphoneAlt: 'Recurred na iPhonu'
  },
  duo: {
    eyebrow: 'Navrženo pro iPhone Duo',
    title: 'Složený nebo rozložený, vždycky akorát.',
    text: 'Na složeném telefonu Recurred využije celý vnější displej. Po rozložení se dva sloupce setkají přesně v pantu a přehled měsíce máte hned vedle nejbližších plateb.',
    points: [
      'Po složení celý vnější displej',
      'Dva sloupce rozdělené v ohybu',
      'Na výšku i na šířku, v každé poloze'
    ],
    videoLabel: 'Recurred na iPhonu Duo při rozložení z vnějšího displeje na vnitřní',
    foldedAlt: 'Recurred na složeném iPhonu Duo přes celý vnější displej',
    openAlt:
      'Recurred na rozloženém iPhonu Duo s přehledem měsíce a nejbližšími platbami ve dvou sloupcích'
  },
  privacy: {
    title: 'Vaše předplatná patří jen vám.',
    text: 'Zůstávají v zařízení a ve vašem vlastním iCloudu. K nám se nikdy nedostanou.',
    points: [
      'Bez zakládání účtu',
      'Do banky se nikdy nepřihlašujete',
      'Bez reklam a bez sledování',
      'Údaje o používání jen s vaším souhlasem'
    ],
    link: 'Přečtěte si zásady ochrany soukromí'
  },
  languages: {
    title: 'Mluví vaším jazykem.',
    text: 'Recurred je přeložený do 24 jazyků a poradí si s jakoukoli měnou.'
  },
  faq: {
    title: 'Časté dotazy',
    items: [
      {
        q: 'Je Recurred zdarma?',
        a: 'Ano. Stažení je zdarma a v aplikaci nejsou žádné reklamy. Na hlídání předplatných nepotřebujete další předplatné.'
      },
      {
        q: 'Napojuje se Recurred na banku?',
        a: 'Ne. Nepřihlašujete se do banky ani nezakládáte účet. Všechno, co platíte, do aplikace zadáte vy, takže Recurred na vaše finanční účty nikdy nesahá.'
      },
      {
        q: 'Kde jsou uložená moje data?',
        a: 'V zařízení, a pokud zapnete synchronizaci, i ve vašem vlastním iCloudu. K nám se vaše předplatná nikdy nedostanou. Když necháte logo firmy vyhledat na internetu, odešle se jen zadaný název. Toto vyhledávání můžete vypnout.'
      },
      {
        q: 'Na jakých zařízeních Recurred funguje?',
        a: 'Na iPhonu s iOS 18 nebo novějším (včetně iPhonu Duo, složeného i rozloženého), na iPadu s iPadOS 18 nebo novějším a na Macu s macOS 15 nebo novějším. Jedno stažení z App Storu platí pro všechna tři zařízení a data mezi nimi synchronizuje iCloud.'
      },
      {
        q: 'Připomene mi Recurred, že končí zkušební období zdarma?',
        a: 'Ano. Stačí předplatné označit jako zkušební a Recurred vám připomene, než se začne platit – stejně jako před každým obnovením.'
      },
      {
        q: 'Pohlídá Recurred i platby, které posílám ručně?',
        a: 'Ano. U nájmu, elektřiny nebo faktury zapněte „Platím ručně“. Když den splatnosti uplyne a platba zůstane nezaplacená, Recurred vám dá vědět. Jakmile ji označíte jako zaplacenou, zapíše skutečnou částku.'
      },
      {
        q: 'Pomůže mi Recurred zrušit předplatná, která nepoužívám?',
        a: 'Ano. Po dobu, kterou si zvolíte, zapisujete, jak často kterou službu používáte. Optimizer je pak seřadí podle využití a ukáže, kolik ročně ušetříte, když zrušíte ty, které skoro neotevíráte.'
      },
      {
        q: 'Potřebuji Apple Intelligence?',
        a: 'Ne. Apple Intelligence je potřeba jen k zadání předplatných vlastními slovy a k návrhu ikony a obojí běží přímo v zařízení. Všechno ostatní včetně importu ze souboru CSV funguje i bez ní.'
      },
      {
        q: 'Existuje verze pro Android?',
        a: 'Ne, a ani se nechystá. Recurred je postavený jako plně nativní aplikace pro iPhone, iPad a Mac.'
      },
      {
        q: 'Kdo za Recurred stojí?',
        a: 'Jeden nezávislý vývojář. Napsal jsem ho, abych dostal pod kontrolu vlastní předplatná, a pak ho dotáhl tak, aby mohl posloužit i ostatním.'
      }
    ]
  },
  cta: {
    title: 'Mějte předplatná pod kontrolou.',
    text: 'Na hlídání předplatných nepotřebujete další předplatné.',
    requirements: 'Zdarma v App Storu. Vyžaduje iOS 18, iPadOS 18 nebo macOS 15 a novější.'
  },
  sticky: { tagline: 'Správce předplatných', get: 'Získat' },
  footer: {
    tagline: 'Správce předplatných pro iPhone, iPad a Mac',
    app: 'Recurred',
    elsewhere: 'Jinde',
    follow: 'Sledujte nás',
    privacyPolicy: 'Zásady ochrany soukromí',
    englishOnly: 'v angličtině'
  }
} satisfies LandingCopy
