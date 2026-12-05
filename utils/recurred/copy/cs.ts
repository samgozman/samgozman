import type { LandingCopy } from './types'

export default {
  meta: {
    title: 'Recurred: Správce předplatných pro iPhone, iPad a Mac',
    description:
      'O každém obnovení víte dřív, než zaplatíte. Připomínky před koncem zkušebního období, platební kalendář a Optimizer. Bez účtu a bez napojení na banku.'
  },
  nav: { features: 'Funkce', privacy: 'Soukromí', support: 'Podpora', language: 'Jazyk' },
  hero: {
    eyebrow: 'Správce předplatných pro iPhone, iPad a Mac',
    title: 'O každém obnovení víte *dřív, než zaplatíte.*',
    text: 'Uvidíte, co se obnoví příště, dostanete připomínku před koncem zkušebního období a poznáte, co zrušit.',
    chips: ['Bez účtu', 'Bez napojení na banku', 'Celé v češtině'],
    note: 'Zdarma ke stažení. Bez reklam.',
    alt: 'Recurred na iPhonu: co se obnoví příště a všechna předplatná s cenou a datem obnovení'
  },
  badgeAlt: 'Stáhnout v App Storu',
  tour: {
    title: 'Každá platba jako na dlani.',
    text: 'Co se obnoví příště, každá platba ve svůj den, celý rok v jednom součtu a co můžete zrušit.',
    label: 'Krátká prohlídka aplikace Recurred na iPhonu',
    play: 'Přehrát prohlídku',
    pause: 'Pozastavit prohlídku'
  },
  features: {
    title: 'Ušitý na míru tomu, jak platíte.',
    learnMore: 'Zjistit víc',
    all: 'Zobrazit všechny funkce',
    items: [
      {
        screen: 'add-subscription',
        title: 'Přidání za pár sekund',
        text: 'Vyberte si z více než 1 300 populárních služeb, nebo vyhledejte libovolnou firmu a použijte její skutečné logo.',
        alt: 'Obrazovka přidání v aplikaci Recurred s mřížkou populárních služeb'
      },
      {
        screen: 'import-describe-result',
        title: 'Nebo je prostě popište',
        text: 'Napište nebo nadiktujte svůj seznam vlastními slovy v jazyce, který Apple Intelligence podporuje. Podrobnosti doplní přímo ve vašem zařízení.',
        alt: 'Předplatná doplněná v aplikaci Recurred podle jedné popisné věty'
      },
      {
        screen: 'analytics-calendar',
        title: 'Každá platba ve svůj den',
        text: 'Měsíční kalendář ukáže, kdy přesně odcházejí peníze, takže vás žádná platba nezaskočí.',
        alt: 'Platební kalendář s každým předplatným v den, kdy se platí'
      },
      {
        screen: 'overdue',
        title: 'Platby, které platíte ručně',
        text: 'Nájem, elektřina, faktura. Recurred upozorní, když platba zůstane nezaplacená, a zapíše, kolik skutečně stála.',
        alt: 'Platba po termínu, která čeká na označení jako zaplacená'
      },
      {
        screen: 'analytics-trends',
        title: 'Libovolná měna, jeden součet',
        text: 'Plaťte v korunách, eurech i dolarech. Měsíc a rok uvidíte ve své měně, s průběžně aktualizovanými kurzy.',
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
    text: 'Připomínka přijde před každým obnovením i předtím, než se zkušební období zdarma změní v placené. Díky widgetům máte přehled o tom, co je splatné, přímo na ploše.',
    upNextAlt: 'Widget Na řadě s nejbližšími třemi platbami a jejich cenami',
    thisMonthAlt: 'Widget Tento měsíc s přehledem, kolik je zatím zaplaceno'
  },
  devices: {
    title: 'Jeden seznam na všech zařízeních.',
    text: 'iPhone, iPad i Mac, synchronizované přes váš vlastní iCloud. Přidejte předplatné na jednom a na ostatních už ho máte.',
    macAlt:
      'Recurred jako nativní aplikace pro Mac s přehledem měsíce, nadcházejícími platbami a všemi předplatnými',
    ipadAlt: 'Recurred na iPadu s přehledem a předplatnými vedle sebe',
    iphoneAlt: 'Recurred na iPhonu'
  },
  duo: {
    eyebrow: 'Navržený pro iPhone Duo',
    title: 'Složený i otevřený, prostě sedí.',
    text: 'Na složeném telefonu Recurred využije celý vnější displej. Po rozložení se dva sloupce potkají přesně v pantu a přehled měsíce bude hned vedle toho, co je na řadě.',
    points: [
      'Celá šířka složeného displeje',
      'Dva sloupce rozdělené v ohybu',
      'Každá poloha, na výšku i na šířku'
    ],
    videoLabel: 'Recurred na iPhonu Duo při rozložení z vnějšího displeje na vnitřní',
    foldedAlt: 'Recurred na složeném iPhonu Duo přes celý vnější displej',
    openAlt:
      'Recurred na otevřeném iPhonu Duo s přehledem měsíce a nadcházejícími platbami ve dvou sloupcích'
  },
  privacy: {
    title: 'Vaše předplatná zůstávají vaše.',
    text: 'Jsou uložená ve vašem zařízení a ve vašem vlastním iCloudu a nikdy se k nám neposílají.',
    points: [
      'Žádný účet k založení',
      'Žádné napojení na banku',
      'Bez reklam a bez sledování',
      'Údaje o používání volitelně'
    ],
    link: 'Přečtěte si zásady ochrany soukromí'
  },
  languages: {
    title: 'Mluví vaším jazykem.',
    text: 'Recurred je přeložený do 24 jazyků a funguje s libovolnou měnou.'
  },
  faq: {
    title: 'Otázky a odpovědi.',
    items: [
      {
        q: 'Je Recurred zdarma?',
        a: 'Ano. Stáhnete ho zdarma a nejsou v něm žádné reklamy. Abyste mohli hlídat předplatná, žádné předplatné nepotřebujete.'
      },
      {
        q: 'Připojuje se Recurred k mé bance?',
        a: 'Ne. Do banky se nepřihlašujete a nezakládáte žádný účet. Za co platíte, si přidáte sami, takže Recurred na vaše finanční účty nikdy nesahá.'
      },
      {
        q: 'Kde jsou moje data uložená?',
        a: 'Ve vašem zařízení, a pokud zapnete synchronizaci, také ve vašem vlastním iCloudu. Vaše předplatná se k nám nikdy neposílají. Když na webu hledáte logo firmy, odejde jen název, který napíšete, a tuto funkci můžete vypnout.'
      },
      {
        q: 'Na kterých zařízeních funguje?',
        a: 'Na iPhonu se systémem iOS 18 nebo novějším (včetně iPhonu Duo, složeného i otevřeného), na iPadu se systémem iPadOS 18 nebo novějším a na Macu se systémem macOS 15 nebo novějším. Jedno stažení z App Storu platí pro všechna tři zařízení a iCloud mezi nimi vše synchronizuje.'
      },
      {
        q: 'Připomene mi konec zkušebního období zdarma?',
        a: 'Ano. Označte předplatné jako zkušební a Recurred vám připomene, než se změní v placené, stejně jako před každým obnovením.'
      },
      {
        q: 'Mohu sledovat platby, které platím ručně?',
        a: 'Ano. Nájem, elektřinu nebo fakturu označte jako placené ručně. Recurred vám dá vědět, když den splatnosti uplyne bez zaplacení, a po označení jako zaplacené zapíše skutečnou částku.'
      },
      {
        q: 'Pomůže mi Recurred zrušit předplatná, která nepoužívám?',
        a: 'Ano. Po zvolené období zapisujete, jak často kterou službu používáte. Optimizer je pak seřadí podle využití a ukáže, kolik byste za rok ušetřili, kdybyste zrušili ty, které skoro neotevíráte.'
      },
      {
        q: 'Potřebuji Apple Intelligence?',
        a: 'Ne. Slouží jen k popisu předplatných vlastními slovy a k návrhu ikony, obojí přímo ve vašem zařízení. Vše ostatní, včetně importu ze souboru CSV, funguje i bez ní.'
      },
      {
        q: 'Existuje verze pro Android?',
        a: 'Ne a ani se neplánuje. Recurred je postavený jako plně nativní aplikace pro iPhone, iPad a Mac.'
      },
      {
        q: 'Kdo za Recurred stojí?',
        a: 'Jeden nezávislý vývojář. Recurred vznikl, aby mi pomohl dostat pod kontrolu vlastní předplatná, a postupně dozrál natolik, aby se dal sdílet.'
      }
    ]
  },
  cta: {
    title: 'Mějte svá předplatná pod kontrolou.',
    text: 'Abyste mohli hlídat předplatná, žádné předplatné nepotřebujete.',
    requirements: 'Zdarma v App Storu. Vyžaduje iOS 18, iPadOS 18 nebo macOS 15 či novější.'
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
