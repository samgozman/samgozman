import type { FeaturesCopy } from './types'

export default {
  hub: {
    metaTitle: 'Správce předplatných a plateb pro iPhone: funkce Recurred',
    metaDescription:
      'Kalendář plateb, připomínky konce zkušebního období, platby po termínu, měny, widgety a Optimizer. iPhone, iPad, Mac i iPhone Duo. Bez napojení na banku.',
    h1: 'Co všechno Recurred umí',
    intro:
      'V aplikaci Recurred máte předplatná i ostatní platby v jednom soukromém seznamu. Recurred se ozve dřív, než odejdou peníze, a ukáže, co se vyplatí zrušit. Vyberte funkci a podívejte se, jak funguje.',
    faq: [
      {
        q: 'Je Recurred zdarma?',
        a: 'Ano. Recurred stáhnete zdarma a nejsou v něm žádné reklamy. Na hlídání předplatných nepotřebujete další předplatné.'
      },
      {
        q: 'Potřebuje Recurred přístup k bance?',
        a: 'Ne. Předplatná přidáváte vy: jednou větou v jazyce, který Apple Intelligence podporuje, výběrem z populárních služeb nebo importem ze souboru CSV. Žádné napojení na banku, žádný účet.'
      },
      {
        q: 'Na jakých zařízeních Recurred funguje?',
        a: 'Na iPhonu s iOS 18 nebo novějším, na iPhonu Duo složeném i rozloženém, na iPadu s iPadOS 18 nebo novějším a na Macu s macOS 15 nebo novějším. Jedno stažení platí pro všechna zařízení a synchronizaci obstará váš iCloud.'
      },
      {
        q: 'V jakých jazycích je Recurred k dispozici?',
        a: 'Recurred je přeložený do 24 jazyků a poradí si se 160 měnami.'
      }
    ]
  },
  ui: {
    features: 'Funkce',
    howItWorks: 'Jak to funguje',
    limitsTitle: 'Co Recurred neumí',
    faqTitle: 'Časté dotazy',
    related: 'Související funkce',
    allFeatures: 'Všechny funkce',
    learnMore: 'Zjistit víc',
    ctaTitle: 'Vyzkoušejte si ho na vlastních předplatných.'
  },
  pages: {
    'free-trial-reminders': {
      metaTitle: 'Připomínka konce zkušebního období na iPhonu | Recurred',
      metaDescription:
        'Připomínka konce zkušebního období dřív, než se začne platit, a první platba v kalendáři. Bez účtu a bez napojení na banku. Zdarma v App Storu.',
      name: 'Připomínky zkušebních období',
      h1: 'Připomínka konce zkušebního období ještě před první platbou',
      intro:
        'Zadejte zkušební období i s datem konce a Recurred vám připomene, než se z něj stane placené předplatné. Včas se rozhodnete, jestli si službu necháte, a první platbu tak jako tak uvidíte v kalendáři.',
      card: 'Připomínka před koncem zkušebního období, s předstihem podle vás.',
      alts: [
        'Přidání předplatného v aplikaci Recurred s nabídkou populárních služeb',
        'Kalendář plateb ukazuje, ve který den se které předplatné platí',
        'Widget Na řadě s nejbližšími platbami a jejich cenami'
      ],
      steps: [
        {
          title: 'Přidejte zkušební období',
          text: 'Vyberte službu nebo napište její název a zadejte, kdy zkušební období končí a kolik pak bude stát.'
        },
        {
          title: 'Nastavte připomínku',
          text: 'Zapněte připomínku: v den konce, nebo 1, 2, 3, 7, 14, 30 či 90 dní předem.'
        },
        {
          title: 'Rozhodněte se včas',
          text: 'Buď službu zrušíte dřív, než se začne platit, nebo si ji necháte a Recurred ji odteď povede jako placené předplatné.'
        }
      ],
      sections: [
        {
          title: 'Proč nestačí upozornění v kalendáři',
          body: [
            'Upozornění v Kalendáři nebo Připomínkách funguje, jen když si ho nezapomenete vytvořit, a o ceně nic neví. Zkušební období z webu, z posilovny nebo z jiného obchodu navíc v nastavení iPhonu vůbec neuvidíte.',
            'V aplikaci Recurred máte zkušební období vedle všeho ostatního, co platíte – s datem konce, cenou po jeho skončení a připomínkou v čase, který si zvolíte.'
          ],
          bullets: [
            'U každého zkušebního období vidíte „Zkušební období končí zítra“ nebo „za 3 dny“, takže nezapadne',
            'První platba po zkušebním období je rovnou v kalendáři plateb',
            'Funguje u App Storu i u jakékoli jiné služby'
          ]
        },
        {
          title: 'První platba už je v kalendáři',
          body: [
            'Když zkušební období přejde v placené předplatné, první platba připadne na den, kdy končí. Najdete ji v kalendáři plateb i v součtu za měsíc, takže o ní víte dřív, než přijde.'
          ]
        },
        {
          title: 'I na ploše',
          body: [
            'Widget Na řadě ukazuje nejbližší platby včetně té první po zkušebním období a aplikaci kvůli tomu nemusíte otevírat.'
          ]
        }
      ],
      limits:
        'Recurred za vás zkušební období nenajde ani nezruší. K vašim účtům nemá přístup, takže každé zadáte vy a zrušíte ho přímo u služby.',
      faq: [
        {
          q: 'Jak dlouho předem zrušit zkušební období zdarma?',
          a: 'Předplatné z App Storu se obvykle obnoví, pokud ho nezrušíte aspoň 24 hodin před koncem zkušebního období. Jiné služby mají vlastní pravidla. Připomínka 1 až 3 dny předem vám dá rezervu tak jako tak.'
        },
        {
          q: 'Kde zjistím, kdy mi končí zkušební období v App Storu?',
          a: 'Na iPhonu otevřete Nastavení, klepněte na své jméno a pak na Předplatná. V aplikaci Recurred je pak máte pohromadě i se zkušebními obdobími z webů a jiných obchodů.'
        },
        {
          q: 'Připomene mi Recurred konec zkušebního období automaticky?',
          a: 'Ano, jakmile u předplatného zapnete připomínku. Zvolíte, kolik dní předem má přijít, a v Nastavení nastavíte jeden čas pro všechny připomínky.'
        },
        {
          q: 'Co se stane, když zkušební období skončí?',
          a: 'Zkušební období, které je součástí tarifu, se změní v placený tarif a v seznamu se dál obnovuje, dokud ho neukončíte. Samostatné zkušební období prostě skončí.'
        }
      ]
    },
    'payment-calendar': {
      metaTitle: 'Kalendář plateb předplatných pro iPhone a Mac | Recurred',
      metaDescription:
        'Všechna obnovení a platby v jednom kalendáři se součtem za měsíc ve vaší měně. Měsíce dopředu, widgety, synchronizace přes iCloud. Bez napojení na banku.',
      name: 'Kalendář plateb',
      h1: 'Kalendář plateb pro všechna předplatná a pravidelné platby',
      intro:
        'Recurred zapíše každou platbu ke dni, kdy odejde, a ukáže součet za měsíc, co ještě zbývá zaplatit a co je po termínu, vše ve vaší měně. Přejetím dopředu zjistíte, které měsíce budou drahé.',
      card: 'Každá platba ve svůj den, se součtem za měsíc a výhledem na další měsíce.',
      alts: [
        'Kalendář plateb s ikonou každého předplatného v den, kdy se platí',
        'Widget Tento měsíc ukazuje, kolik z měsíce je už zaplaceno',
        'Recurred na Macu s přehledem měsíce a všemi předplatnými v jednom okně'
      ],
      steps: [
        {
          title: 'Zadejte, co platíte',
          text: 'Předplatná, nájem, energie, pojištění – vždy s cenou, platebním cyklem a datem další platby.'
        },
        {
          title: 'Otevřete kalendář',
          text: 'U každého dne vidíte ikony toho, co se ten den platí. Nahoře je součet za měsíc, co zbývá zaplatit a co je po termínu.'
        },
        {
          title: 'Podívejte se dopředu',
          text: 'Přejetím prstu se dostanete až dva roky dopředu a uvidíte, kdy se sejdou roční předplatná a další platby.'
        }
      ],
      sections: [
        {
          title: 'Drahé měsíce uvidíte předem',
          body: [
            'Na roční předplatná se snadno zapomene – dokud tři z nich nepřijdou v jednom týdnu. V kalendáři je vidíte měsíce dopředu přesně v den, kdy se platí, hned vedle měsíčních plateb.'
          ],
          bullets: [
            'Měsíční, roční, týdenní i vlastní platební cykly',
            'Ručně hrazené platby s označením těch po termínu',
            'Částky v měně každého předplatného, součty ve vaší'
          ]
        },
        {
          title: 'Měsíc na první pohled, rovnou na ploše',
          body: [
            'Widget Tento měsíc ukazuje, kolik peněz už za měsíc odešlo a na kolik nejspíš vyjde ten příští.'
          ]
        },
        {
          title: 'Stejný kalendář na všech zařízeních',
          body: [
            'Na iPadu a Macu se kalendář vejde vedle seznamu i součtů. Synchronizaci obstará váš vlastní iCloud.'
          ]
        }
      ],
      limits:
        'Recurred nečte výpisy z banky ani z karty. V kalendáři je jen to, co zadáte, takže je přesně tak úplný jako váš seznam.',
      faq: [
        {
          q: 'Uvidím všechna obnovení předplatných v jednom kalendáři?',
          a: 'Ano. Každé předplatné i platba je v kalendáři v den, kdy se platí, a nahoře u měsíce vidíte celkový součet, co ještě přijde a co je po termínu.'
        },
        {
          q: 'Uvidím v kalendáři i nájem a další platby?',
          a: 'Ano. Zapněte u platby „Platím ručně“ a v kalendáři se objeví jako kterékoli předplatné. Když den splatnosti uplyne a platba zůstane nezaplacená, označí se jako po termínu.'
        },
        {
          q: 'Jak daleko dopředu se dá podívat?',
          a: 'Až dva roky dopředu i dozadu, měsíc po měsíci.'
        },
        {
          q: 'Synchronizuje se kalendář mezi iPhonem a Macem?',
          a: 'Ano, přes váš vlastní soukromý iCloud. Účet zakládat nemusíte.'
        }
      ]
    },
    'bill-reminders': {
      metaTitle: 'Připomínky plateb a hlídání splatnosti na iPhonu | Recurred',
      metaDescription:
        'Hlídejte nájem, energie a další platby vedle předplatných. Připomínky, přehled plateb po termínu a skutečně zaplacené částky. Bez napojení na banku.',
      name: 'Připomínky plateb',
      h1: 'Připomínky plateb, které poznají, co zůstalo nezaplacené',
      intro:
        'Některé platby se samy nestrhnou. U nájmu, elektřiny nebo faktury zapněte „Platím ručně“ a Recurred vám připomene splatnost, ozve se, když termín uplyne bez zaplacení, a zapíše skutečně zaplacenou částku.',
      card: 'Nájem a energie vedle předplatných, s označením plateb po termínu.',
      alts: [
        'Platby po termínu v aplikaci Recurred čekají na označení jako zaplacené',
        'Hlavní obrazovka aplikace Recurred s nejbližšími platbami a všemi předplatnými',
        'Widget Na řadě s nejbližšími platbami a jejich cenami'
      ],
      steps: [
        {
          title: 'Přidejte platbu',
          text: 'Vyberte nájem, elektřinu, vodu či jinou platbu, případně napište vlastní, a zadejte obvyklou částku a datum splatnosti.'
        },
        {
          title: 'Zapněte „Platím ručně“',
          text: 'Recurred pak nepředpokládá, že platba proběhla, ale čeká, až ji potvrdíte.'
        },
        {
          title: 'Potvrďte zaplacenou částku',
          text: 'Až platbu označíte jako zaplacenou, zadejte skutečnou částku, pokud se liší. Recurred ji uloží do historie cen.'
        }
      ],
      sections: [
        {
          title: 'Zmeškaná platba jen tak nezmizí',
          body: [
            'Každá nezaplacená platba zůstává mezi platbami po termínu, dokud ji neoznačíte jako zaplacenou. Den po splatnosti vám Recurred navíc pošle připomínku.'
          ]
        },
        {
          title: 'Platby, které jsou každý měsíc jiné',
          body: [
            'Elektřina a voda málokdy stojí dvakrát stejně. Při placení zapište skutečnou částku a součty i historie budou odpovídat opravdovým výdajům, ne odhadu.'
          ],
          bullets: [
            'Jeden seznam pro předplatná i platby',
            'Připomínka před každou splatností, s předstihem podle vás',
            'Všechny částky převedené do jednoho součtu ve vaší měně'
          ]
        },
        {
          title: 'Co je splatné, rovnou na ploše',
          body: [
            'Widget Na řadě ukazuje nejbližší platby i s částkami, včetně těch, které platíte ručně, a aplikaci kvůli tomu nemusíte otevírat.'
          ]
        }
      ],
      limits:
        'Recurred za vás nic neplatí a nepřipojuje se k bance ani k účtům u dodavatelů energií. Jen připomíná a zapisuje, platíte dál tam, kde obvykle.',
      faq: [
        {
          q: 'Dají se hlídat i platby, které se každý měsíc mění, třeba za elektřinu?',
          a: 'Ano. Když platbu označíte jako zaplacenou, zadejte, kolik skutečně stála. Recurred tuto částku uloží k danému měsíci a součty zůstanou přesné.'
        },
        {
          q: 'Co když platbu zmeškám?',
          a: 'Zůstane mezi platbami po termínu, dokud ji neoznačíte jako zaplacenou, a den po splatnosti vám Recurred pošle připomínku.'
        },
        {
          q: 'Musím kvůli hlídání plateb propojit banku?',
          a: 'Ne. Recurred se k bance nikdy nepřipojuje. Každou platbu zadáte jednou a úhrady pak potvrzujete vy.'
        },
        {
          q: 'Připomene mi Recurred zaplatit nájem?',
          a: 'Ano. Přidejte nájem s dnem splatnosti, zapněte připomínku a zvolte, kolik dní předem má přijít.'
        }
      ]
    },
    'no-bank-login': {
      metaTitle: 'Správce předplatných bez napojení na banku | Recurred',
      metaDescription:
        'Předplatná bez napojení na banku a bez účtu. Data zůstávají v zařízení a ve vašem iCloudu. Přidáte je klepnutím, z CSV nebo popisem v podporovaném jazyce.',
      name: 'Bez napojení na banku',
      h1: 'Správce předplatných, který po vás nechce přístup k bance',
      intro:
        'Recurred se nenapojuje na banku a nepotřebuje účet. Předplatná zůstávají ve vašem zařízení a vlastním iCloudu a k nám se nikdy nedostanou. A přidat je zabere pár minut, ne celý večer.',
      card: 'Bez napojení na banku a bez účtu. Seznam nikdy neopustí vaše zařízení a iCloud.',
      alts: [
        'Předplatná vyplněná podle jedné věty s popisem',
        'Přidání předplatného v aplikaci Recurred s nabídkou populárních služeb',
        'Recurred na iPadu s přehledem a předplatnými vedle sebe'
      ],
      steps: [
        {
          title: 'Popište, co platíte',
          text: 'Napište nebo nadiktujte to vlastními slovy v jazyce, který Apple Intelligence podporuje, třeba anglicky: „Netflix 15.49 monthly, gym 40 on the 1st“. Podrobnosti doplní Apple Intelligence přímo v zařízení.'
        },
        {
          title: 'Nebo vyberte a importujte',
          text: 'Vyberte z více než 1\u00a0000 vestavěných služeb, vyhledejte jakoukoli firmu i s jejím originálním logem, nebo importujte soubor CSV.'
        },
        {
          title: 'Synchronizujte jen přes svůj iCloud',
          text: 'Zapněte synchronizaci s iCloudem a seznam se objeví i na vašich dalších zařízeních.'
        }
      ],
      sections: [
        {
          title: 'Co by vás napojení na banku stálo',
          body: [
            'Aplikace napojené na banku hledají předplatná ve vašich transakcích, takže k vašim účtům musí mít přístup někdo cizí. Recurred na to jde jinak: jednou mu řeknete, co platíte, a žádné finanční údaje nikdy nedáte z ruky.',
            'Má to i svou nevýhodu: Recurred nenajde předplatné, o kterém už nevíte. Většinu takových ale rychle odhalíte. Na iPhonu otevřete Nastavení, klepněte na své jméno a pak na Předplatná. Zbytek najdete ve výpisu z účtu za minulý měsíc.'
          ]
        },
        {
          title: 'Kde jsou vaše data uložená',
          body: [
            'Vše, co přidáte, se ukládá do zařízení. Když zapnete synchronizaci, putuje mezi iPhonem, iPadem a Macem přes váš soukromý iCloud. Žádný účet Recurred ani server, na kterém by byl váš seznam, neexistuje.'
          ],
          bullets: [
            'Bez reklam a bez sledování',
            'Anonymní údaje o používání jen s vaším souhlasem',
            'Při hledání loga na webu se odešle jen zadaný název a hledání můžete vypnout'
          ]
        },
        {
          title: 'Větší displeje, stejné soukromí',
          body: [
            'Na iPadu a Macu toho ze seznamu a součtů uvidíte víc najednou. Data se ukládají stejně a stejně se synchronizují přes iCloud.'
          ]
        }
      ],
      limits:
        'Bez přístupu k bance Recurred nedokáže předplatná najít sám ani si všimnout platby, která v seznamu chybí. Seznam máte ve svých rukou.',
      faq: [
        {
          q: 'Existuje správce předplatných, který nepotřebuje přístup k bance?',
          a: 'Ano. Recurred pracuje jen s tím, co do něj zadáte, bez napojení na banku a bez účtu.'
        },
        {
          q: 'Najde Recurred moje předplatná automaticky?',
          a: 'Ne, bez přístupu k bance to nejde. Přidat je ale zabere chvilku: popíšete je jednou větou v jazyce, který Apple Intelligence podporuje, vyberete z vestavěného seznamu nebo naimportujete soubor CSV.'
        },
        {
          q: 'Kde jsou moje data uložená a potřebuji k synchronizaci účet?',
          a: 'V zařízení, a pokud zapnete synchronizaci, i ve vašem soukromém iCloudu. Žádný účet nepotřebujete a vaše předplatná se k nám nikdy nedostanou.'
        },
        {
          q: 'Dají se předplatná importovat z tabulky?',
          a: 'Ano. Importujte soubor CSV se sloupci pro název, cenu, měnu, platební cyklus, datum začátku a kategorii. Recurred vám také nabídne hotový prompt, se kterým jakýkoli seznam převedete do takového souboru pomocí AI nástroje.'
        }
      ]
    },
    optimizer: {
      metaTitle: 'Která předplatná zrušit: Optimizer od Recurred pro iPhone',
      metaDescription:
        'Týden nebo pár měsíců zapisujte, jak často které předplatné používáte. Optimizer ukáže, co zrušit a kolik ročně ušetříte. Bez napojení na banku.',
      name: 'Optimizer',
      h1: 'Zjistěte, která předplatná zrušit a kolik ušetříte',
      intro:
        'Každý radí zrušit, co nepoužíváte, ale nikdo neřekne, jak to poznat. V Optimizeru si po zvolenou dobu zapisujete, co opravdu používáte. Optimizer pak předplatná podle toho seřadí a ukáže, kolik ročně ušetříte, když zbytek zrušíte.',
      card: 'Nějakou dobu zapisujte skutečné využití a pak uvidíte, co zrušit a kolik ročně ušetříte.',
      alts: [
        'Souhrn Optimizeru s roční úsporou za zrušená předplatná',
        'Sloupce měsíčních výdajů a roční souhrn v aplikaci Recurred'
      ],
      steps: [
        {
          title: 'Vyberte předplatná a dobu',
          text: 'Zvolte, co chcete prověřit a jak dlouho: 1 nebo 2 týdny, 1, 3 nebo 6 měsíců, nebo rok.'
        },
        {
          title: 'Zapisujte dny, kdy je používáte',
          text: 'Klepněte na Dnes nebo na dny v kalendáři. Pokud chcete, nastavte si denní nebo týdenní připomínku zápisu.'
        },
        {
          title: 'Podívejte se na výsledek',
          text: 'Každá služba dostane hodnocení podle toho, jak často ji používáte. Ty, které skoro nebo vůbec nepoužíváte, jsou adepti na zrušení.'
        },
        {
          title: 'Zrušte a zprávu si nechte',
          text: 'Označte, co rušíte, a uvidíte roční úsporu. Zpráva vám zůstane, takže se k ní můžete kdykoli vrátit.'
        }
      ],
      sections: [
        {
          title: 'Podle skutečnosti, ne podle paměti',
          body: [
            'Po měsíci si většina lidí myslí, že službu používá častěji než doopravdy. Když si dny zapisujete průběžně, máte se podle čeho rozhodnout a roztřídění obstará Optimizer.'
          ],
          bullets: [
            'Na první pohled vidíte, co používáte často, občas nebo zřídka',
            'Úplně nevyužitá předplatná jsou hned nahoře',
            'Roční úspora ve vaší měně'
          ]
        },
        {
          title: 'Rozdíl uvidíte v ročním součtu',
          body: [
            'Jakmile předplatné ukončíte, klesnou s ním i měsíční sloupce a roční součty v Analýze, takže je úspora vidět, ne jen slíbená.'
          ]
        }
      ],
      limits:
        'Recurred nesleduje, jak používáte aplikace, a nic za vás neruší. Využití si zapisujete a předplatná rušíte u každé služby zvlášť.',
      faq: [
        {
          q: 'Jak zjistím, která předplatná nepoužívám?',
          a: 'Přidejte je do Optimizeru, zvolte dobu a zapisujte každý den, kdy je použijete. Na konci uvidíte, která skoro nepoužíváte.'
        },
        {
          q: 'Může Recurred zrušit předplatná za mě?',
          a: 'Ne. Ukáže, co zrušit a kolik ušetříte. Zrušíte je přímo u služby a v aplikaci Recurred je pak označíte jako ukončená.'
        },
        {
          q: 'Jak dlouho zapisovat, než se rozhodnu?',
          a: 'U většiny streamovacích služeb a aplikací stačí měsíc. U posilovny nebo ročního předplatného řeknou víc až tři měsíce.'
        },
        {
          q: 'Sleduje Optimizer používání telefonu automaticky?',
          a: 'Ne. Recurred nikdy nesleduje, co děláte v jiných aplikacích. Dny, kdy kterou službu používáte, si označujete klepnutím.'
        }
      ]
    },
    'multi-currency': {
      metaTitle: 'Správce předplatných ve více měnách pro iPhone | Recurred',
      metaDescription:
        'Každé předplatné ve vlastní měně a jeden součet ve vaší. 160 měn, aktuální kurzy, 24 jazyků. Bez napojení na banku, funguje v každé zemi.',
      name: 'Jakákoli měna',
      h1: 'Předplatná v jakékoli měně, součet v jedné',
      intro:
        'Platíte za jednu službu v dolarech, za jinou v eurech a nájem v korunách? Recurred vede každé předplatné v měně, ve které platíte, a vše sečte ve vaší.',
      card: 'Každé předplatné ve vlastní měně, všechny součty ve vaší.',
      alts: [
        'Měsíční výdaje, roční souhrn a rozpis podle měn',
        'Hlavní obrazovka aplikace Recurred s nejbližšími platbami a předplatnými'
      ],
      steps: [
        {
          title: 'Nastavte základní měnu',
          text: 'Recurred převezme měnu ze zařízení a v Nastavení ji můžete kdykoli změnit.'
        },
        {
          title: 'Zadejte předplatné v měně, ve které platíte',
          text: 'Na výběr je 160 měn, takže cena přesně odpovídá výpisu z účtu.'
        },
        {
          title: 'Všechno v jednom součtu',
          text: 'Měsíční a roční součty, kalendář i úspory z Optimizeru se zobrazují ve vaší základní měně.'
        }
      ],
      sections: [
        {
          title: 'Aktuální kurzy i bez připojení',
          body: [
            'Jakmile jsou směnné kurzy den staré, Recurred je aktualizuje ze služby, kterou provozuje jeho vývojář. Bez připojení používá poslední známé kurzy a upozorní vás, když zastarají.'
          ],
          bullets: [
            'Rozpis toho, kolik platíte v jednotlivých měnách',
            'Funguje stejně v každé zemi, bez napojení na banku',
            'Recurred mluví 24 jazyky'
          ]
        },
        {
          title: 'Když žijete mezi dvěma zeměmi',
          body: [
            'Kdo žije nebo studuje v zahraničí, nebo platí za služby ve dvou zemích, dostane jedno jasné číslo a nemusí pokaždé přepočítávat v hlavě.'
          ]
        }
      ],
      limits:
        'Recurred přepočítává měny jen kvůli zobrazení a součtům. Nepřevádí peníze a neukazuje poplatky, které si banka účtuje za zahraniční platby.',
      faq: [
        {
          q: 'Přepočítá se součet na moji měnu?',
          a: 'Ano. Všechny součty, grafy a úspory vidíte v základní měně, zatímco každé předplatné si ponechá svou.'
        },
        {
          q: 'Odkud se berou směnné kurzy?',
          a: 'Ze služby, kterou provozuje vývojář aplikace Recurred. Aktualizují se, jakmile jsou den staré, a stahují se jen kurzy. O vás se nic neodesílá.'
        },
        {
          q: 'Kolik měn Recurred podporuje?',
          a: 'Celkem 160, od amerického dolaru a eura až po ukrajinskou hřivnu a indickou rupii.'
        },
        {
          q: 'Funguje Recurred i v Česku?',
          a: 'Ano. Nepotřebuje napojení na banku, takže funguje stejně v každé zemi, a to ve 24 jazycích.'
        }
      ]
    },
    widgets: {
      metaTitle: 'Widgety předplatných pro iPhone: Na řadě a Tento měsíc',
      metaDescription:
        'Nejbližší platby a výdaje za tento měsíc přímo na ploše. Co ukazují widgety Na řadě a Tento měsíc od Recurred, jaké mají velikosti a jak je přidat.',
      name: 'Widgety',
      h1: 'Widgety předplatných na plochu',
      intro:
        'Widgety ukazují, co se bude brzy platit a kolik už tento měsíc odešlo, a aplikaci kvůli tomu nemusíte otevírat. Na řadě má malou a střední velikost, Tento měsíc střední.',
      card: 'Nejbližší platby a výdaje za měsíc přímo na ploše.',
      alts: [
        'Widget Na řadě se třemi nejbližšími platbami a jejich cenami',
        'Widget Tento měsíc s přehledem, kolik je zatím zaplaceno',
        'Hlavní obrazovka aplikace Recurred s nejbližšími platbami a předplatnými'
      ],
      steps: [
        {
          title: 'Podržte prst na ploše',
          text: 'Počkejte, až se aplikace začnou chvět, a pak klepněte na Upravit a na Přidat widget.'
        },
        {
          title: 'Vyhledejte Recurred',
          text: 'Vyberte Na řadě nebo Tento měsíc a přejetím zvolte velikost.'
        },
        {
          title: 'Umístěte widget',
          text: 'Klepněte na Přidat widget a přetáhněte ho, kam chcete. Aktualizuje se sám.'
        }
      ],
      sections: [
        {
          title: 'Na řadě: co se platí nejdřív',
          body: [
            'Malý widget ukáže všechno, co se platí v nejbližší platební den, i s částkou. Střední vypíše tři nejbližší platby s názvy a cenami.'
          ]
        },
        {
          title: 'Tento měsíc: kolik už odešlo',
          body: [
            'Widget Tento měsíc ukazuje, kolik z výdajů za tento měsíc je už zaplaceno a na kolik nejspíš vyjde ten příští.'
          ],
          bullets: [
            'Pro světlou, tmavou i tónovanou plochu',
            'Částky ve vaší základní měně',
            'Také na iPadu a na ploše Macu'
          ]
        }
      ],
      limits:
        'Widgety na zamčenou obrazovku zatím nejsou a ty stávající slouží jen k přehledu. Změny děláte v aplikaci.',
      faq: [
        {
          q: 'Co ukazují widgety Recurred?',
          a: 'Na řadě ukazuje nejbližší platby i s částkami. Tento měsíc ukazuje, kolik je za měsíc už zaplaceno, a odhad na příští měsíc.'
        },
        {
          q: 'Jaké velikosti widgetů jsou k dispozici?',
          a: 'Na řadě je v malé a střední velikosti, Tento měsíc ve střední.'
        },
        {
          q: 'Jsou widgety i na zamčenou obrazovku?',
          a: 'Zatím ne. Oba widgety jsou na plochu iPhonu a iPadu a na plochu Macu.'
        },
        {
          q: 'Jsou widgety zdarma?',
          a: 'Ano, jsou součástí aplikace, kterou si stáhnete zdarma.'
        }
      ]
    },
    'iphone-duo': {
      metaTitle: 'Správce předplatných pro iPhone Duo | Recurred',
      metaDescription:
        'Recurred má na iPhonu Duo vlastní rozvržení, složený i rozložený: celý vnější displej a dva sloupce rozdělené v ohybu. Zdarma v App Storu.',
      name: 'iPhone Duo',
      h1: 'Správce předplatných navržený pro iPhone Duo',
      intro:
        'Většina aplikací se na iPhonu Duo jen roztáhne. Recurred má rozvržení pro každou polohu: celý vnější displej, když je složený, a dva sloupce, které se po rozložení potkají přesně v pantu.',
      card: 'Vlastní rozvržení pro složený i rozložený stav, se sloupci rozdělenými v ohybu.',
      alts: [
        'Recurred na rozloženém iPhonu Duo s přehledem měsíce a nejbližšími platbami ve dvou sloupcích',
        'Recurred na složeném iPhonu Duo přes celý vnější displej',
        'Kalendář plateb ukazuje, ve který den se které předplatné platí'
      ],
      steps: [
        {
          title: 'Používejte ho složený',
          text: 'Na vnějším displeji máte celou aplikaci, rozvrženou vedle systémového sloupce, s panelem nástrojů po straně.'
        },
        {
          title: 'Rozložte ho a uvidíte víc',
          text: 'Domů, Analýza i detail předplatného se rozdělí do dvou sloupců, které se setkají přesně v ohybu.'
        },
        {
          title: 'Otočte ho, jak chcete',
          text: 'Na výšku i na šířku, zleva doprava i zprava doleva: každá poloha má vlastní rozvržení.'
        }
      ],
      sections: [
        {
          title: 'Dva sloupce rozdělené v pantu',
          body: [
            'Po rozložení máte přehled měsíce vedle nejbližších plateb a seznam vedle detailu. Přes ohyb nic nevede, takže se obě poloviny čtou pohodlně.'
          ]
        },
        {
          title: 'Složený, bez plýtvání místem',
          body: [
            'Vnější displej je úzký a vysoký a podél jedné strany má systémový sloupec. Recurred se mu přizpůsobí, takže tlačítka a částky nepřekrývají hodiny ani kameru.'
          ]
        },
        {
          title: 'Stejný seznam na všech zařízeních',
          body: ['Vše, co přidáte na iPhonu Duo, máte díky vlastnímu iCloudu i na iPadu a Macu.']
        }
      ],
      limits:
        'Rozvržení pro iPhone Duo vyžadují verzi iOS, se kterou se iPhone Duo dodává. Na ostatních iPhonech používá Recurred běžné rozvržení pro iPhone.',
      faq: [
        {
          q: 'Je Recurred optimalizovaný pro iPhone Duo?',
          a: 'Ano. Má vlastní rozvržení pro vnější displej složeného telefonu i pro vnitřní displej rozloženého, včetně dvou sloupců rozdělených v ohybu.'
        },
        {
          q: 'Co se změní, když ho rozložím?',
          a: 'Domů, Analýza a detaily předplatných se rozloží do dvou sloupců, po jednom na každé straně pantu, takže vidíte víc najednou.'
        },
        {
          q: 'Synchronizují se data mezi iPhonem Duo a dalšími zařízeními?',
          a: 'Ano, přes váš vlastní soukromý iCloud, bez zakládání účtu.'
        },
        {
          q: 'Je Recurred na iPhonu Duo zdarma?',
          a: 'Ano. Je to stejné stažení zdarma jako na každém jiném iPhonu, iPadu a Macu.'
        }
      ]
    },
    'mac-ipad': {
      metaTitle: 'Správce předplatných pro Mac, iPad a iPhone | Recurred',
      metaDescription:
        'Nativní aplikace pro Mac, k tomu iPad, iPhone a iPhone Duo, synchronizované přes váš iCloud. Jedno stažení zdarma, bez účtu a bez napojení na banku.',
      name: 'Mac a iPad',
      h1: 'Jeden správce předplatných pro Mac, iPad i iPhone',
      intro:
        'Recurred je na každém zařízení nativní aplikace, ne roztažená aplikace z telefonu. Co přidáte na iPhonu, máte díky vlastnímu iCloudu hned i na Macu a iPadu.',
      card: 'Nativní aplikace pro Mac, iPad, iPhone i iPhone Duo, synchronizovaná přes iCloud.',
      alts: [
        'Recurred jako nativní aplikace pro Mac s přehledem měsíce, nejbližšími platbami a všemi předplatnými',
        'Recurred na iPadu s přehledem a předplatnými vedle sebe',
        'Recurred na rozloženém iPhonu Duo se dvěma sloupci'
      ],
      steps: [
        {
          title: 'Stáhněte si ho jednou',
          text: 'Jedno stažení z App Storu zdarma platí pro iPhone, iPad i Mac.'
        },
        {
          title: 'Zapněte synchronizaci s iCloudem',
          text: 'Na všech zařízeních se stejným účtem Apple. Účet Recurred nepotřebujete.'
        },
        {
          title: 'Používejte, co máte po ruce',
          text: 'Co změníte na jednom zařízení, uvidíte i na ostatních.'
        }
      ],
      sections: [
        {
          title: 'Opravdová aplikace pro Mac',
          body: [
            'Na macOS 15 a novějším běží Recurred jako nativní aplikace pro Mac v okně, které můžete zvětšit i zmenšit. Součty, kalendář i seznam se rozloží po obrazovce a k tomu máte widgety na plochu.'
          ]
        },
        {
          title: 'Víc místa na iPadu',
          body: [
            'Na iPadu máte přehled, nejbližší platby a předplatná vedle sebe a detail předplatného se otevře hned vedle seznamu.'
          ],
          bullets: [
            'iPadOS 18 nebo novější',
            'Stejný seznam i nastavení přes iCloud'
          ]
        },
        {
          title: 'A také na iPhonu Duo',
          body: [
            'iPhone Duo má vlastní rozvržení pro složený i rozložený stav, se dvěma sloupci rozdělenými v ohybu.'
          ]
        }
      ],
      limits:
        'Synchronizace vyžaduje iCloud na každém zařízení se stejným účtem Apple. Verze pro Android, Windows ani web neexistuje.',
      faq: [
        {
          q: 'Má Recurred opravdovou aplikaci pro Mac?',
          a: 'Ano. Recurred je nativní aplikace pro Mac se systémem macOS 15 nebo novějším, ne aplikace pro iPad spuštěná na Macu.'
        },
        {
          q: 'Funguje synchronizace s iCloudem mezi iPhonem, iPadem a Macem?',
          a: 'Ano. Zapněte synchronizaci na všech zařízeních se stejným účtem Apple a seznam se bude přes váš soukromý iCloud udržovat všude stejný.'
        },
        {
          q: 'Musím ho kupovat pro každé zařízení zvlášť?',
          a: 'Ne. Jedno stažení z App Storu zdarma platí pro iPhone, iPad i Mac.'
        },
        {
          q: 'Existuje verze pro Android nebo Windows?',
          a: 'Ne. Recurred je postavený jen pro zařízení Apple, aby byl na každém z nich plně nativní.'
        }
      ]
    }
  }
} satisfies FeaturesCopy
