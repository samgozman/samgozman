import type { FeaturesCopy } from './types'

export default {
  hub: {
    metaTitle: 'Správce předplatných a plateb pro iPhone: funkce Recurred',
    metaDescription:
      'Kalendář plateb, připomínky zkušebních období, platby po termínu, více měn, widgety a Optimizer. iPhone, iPad, Mac i iPhone Duo. Bez napojení na banku.',
    h1: 'Všechno, co Recurred umí, jedna funkce po druhé',
    intro:
      'Recurred drží vaše předplatná a platby v jednom soukromém seznamu, ozve se dřív, než odejdou peníze, a ukáže, co se vyplatí zrušit. Vyberte funkci a podívejte se, jak funguje.',
    faq: [
      {
        q: 'Je Recurred zdarma?',
        a: 'Ano. Recurred stáhnete zdarma a nejsou v něm žádné reklamy. Abyste mohli hlídat předplatná, žádné předplatné nepotřebujete.'
      },
      {
        q: 'Potřebuje Recurred přihlášení do banky?',
        a: 'Ne. Za co platíte, si přidáte sami: jednou větou v jazyce, který Apple Intelligence podporuje, ze seznamu populárních služeb nebo ze souboru CSV. Žádné napojení na banku a žádný účet k založení.'
      },
      {
        q: 'Na kterých zařízeních funguje?',
        a: 'Na iPhonu se systémem iOS 18 nebo novějším, na iPhonu Duo složeném i otevřeném, na iPadu se systémem iPadOS 18 nebo novějším a na Macu se systémem macOS 15 nebo novějším. Jedno stažení platí pro všechna a váš iCloud je udržuje synchronizovaná.'
      },
      {
        q: 'V jakých jazycích je Recurred?',
        a: 'Recurred je přeložený do 24 jazyků a funguje se 160 měnami.'
      }
    ]
  },
  ui: {
    features: 'Funkce',
    howItWorks: 'Jak to funguje',
    limitsTitle: 'Co Recurred nedělá',
    faqTitle: 'Otázky a odpovědi.',
    related: 'Související funkce',
    allFeatures: 'Zobrazit všechny funkce',
    learnMore: 'Zjistit víc',
    ctaTitle: 'Vyzkoušejte ho na vlastních předplatných.'
  },
  pages: {
    'free-trial-reminders': {
      metaTitle: 'Připomínka konce zkušebního období na iPhonu | Recurred',
      metaDescription:
        'Připomínka dřív, než zkušební období zdarma přejde v placené předplatné, a první platba v kalendáři. Bez účtu a bez napojení na banku. Zdarma v App Storu.',
      name: 'Připomínky zkušebních období',
      h1: 'Připomínka konce zkušebního období dřív, než přijde první platba',
      intro:
        'Přidejte zkušební období zdarma s datem konce a Recurred vám připomene, než přejde v placené předplatné. Včas se rozhodnete, zda službu ponechat, a první platba na vás v kalendáři čeká tak jako tak.',
      card: 'Připomínka dřív, než se zkušební období změní v platbu, s předstihem, jaký potřebujete.',
      alts: [
        'Přidání předplatného v aplikaci Recurred s nabídkou populárních služeb',
        'Platební kalendář, který ukazuje, ve který den se platí každé předplatné',
        'Widget Na řadě s nejbližšími platbami a jejich cenami'
      ],
      steps: [
        {
          title: 'Přidejte zkušební období',
          text: 'Vyberte službu, nebo napište její název, a zadejte den, kdy zkušební období končí, a kolik bude služba stát potom.'
        },
        {
          title: 'Zvolte, kdy se to dozvíte',
          text: 'Zapněte u něj připomínku: ve stejný den, nebo 1, 2, 3, 7, 14, 30 či 90 dní předem.'
        },
        {
          title: 'Rozhodněte se včas',
          text: 'Zrušte ho ve službě dřív, než přijde platba, nebo si službu nechte a Recurred ji od té chvíle povede jako placené předplatné.'
        }
      ],
      sections: [
        {
          title: 'Proč připomínka v aplikaci, a ne v kalendáři',
          body: [
            'Upozornění v Kalendáři nebo v Připomínkách existuje, jen když si ho nezapomenete vytvořit, a o ceně nic neví. Zkušební období založená na webu, v posilovně nebo v jiném obchodě se v nastavení iPhonu vůbec neobjeví.',
            'V aplikaci Recurred je zkušební období vedle všeho ostatního, za co platíte, s datem konce, cenou po jeho skončení a připomínkou v čase, který si zvolíte.'
          ],
          bullets: [
            'Každé zkušební období označí „Zkušební období končí zítra“ nebo „za 3 dny“, aby nezapadlo',
            'V platebním kalendáři ukáže první platbu po zkušebním období',
            'Funguje pro zkušební období z App Storu i pro jakoukoli jinou službu'
          ]
        },
        {
          title: 'První platba už v kalendáři',
          body: [
            'Zkušební období, které přejde v placené předplatné, se začne platit v den, kdy končí. Tato platba se objeví v platebním kalendáři i v měsíčním součtu, takže ji uvidíte dřív, než přijde.'
          ]
        },
        {
          title: 'Přehled i na ploše',
          body: [
            'Widget Na řadě ukáže blížící se platby bez otevření aplikace, včetně první platby po zkušebním období.'
          ]
        }
      ],
      limits:
        'Recurred zkušební období sám nenajde ani nezruší. Nemá přístup k vašim účtům, takže každé zkušební období přidáte sami a zrušíte ho přímo ve službě.',
      faq: [
        {
          q: 'Jak dlouho předem zrušit zkušební období zdarma?',
          a: 'Většina předplatných v App Storu se obnoví, pokud je nezrušíte alespoň 24 hodin před koncem zkušebního období, a jiné služby mají vlastní pravidla. Připomínka 1 až 3 dny před koncem vám v obou případech dá rezervu.'
        },
        {
          q: 'Kde zjistím, kdy mi končí zkušební období v App Storu?',
          a: 'Na iPhonu otevřete Nastavení, klepněte na své jméno a pak na Předplatná. V aplikaci Recurred je máte pohromadě se zkušebními obdobími z webů a jiných obchodů.'
        },
        {
          q: 'Připomíná Recurred automaticky?',
          a: 'Ano, jakmile u předplatného zapnete připomínku. Zvolíte, kolik dní předem, a v Nastavení jeden čas pro všechny připomínky.'
        },
        {
          q: 'Co se v aplikaci Recurred stane, když zkušební období skončí?',
          a: 'Zkušební období přidané jako součást tarifu se změní v tento placený tarif a v seznamu se dál obnovuje, dokud ho neukončíte. Samostatné zkušební období prostě skončí.'
        }
      ]
    },
    'payment-calendar': {
      metaTitle: 'Kalendář plateb předplatných pro iPhone a Mac | Recurred',
      metaDescription:
        'Všechna obnovení a platby v jednom kalendáři s měsíčním součtem ve vaší měně. Měsíce dopředu, widgety a synchronizace přes iCloud. Bez napojení na banku.',
      name: 'Kalendář plateb',
      h1: 'Kalendář plateb pro všechna předplatná a pravidelné platby',
      intro:
        'Recurred zapíše každou platbu do dne, kdy odejde, s měsíčním součtem, s tím, co je ještě k zaplacení a co je po termínu, vše převedené do vaší měny. Přejeďte dopředu a uvidíte, které měsíce budou drahé.',
      card: 'Každá platba ve svůj den, s měsíčním součtem a výhledem na další měsíce.',
      alts: [
        'Platební kalendář s ikonou každého předplatného v den, kdy se platí',
        'Widget Tento měsíc s přehledem, kolik je z měsíce zaplaceno',
        'Recurred na Macu s přehledem měsíce a všemi předplatnými v jednom okně'
      ],
      steps: [
        {
          title: 'Přidejte, za co platíte',
          text: 'Předplatná, nájem, energie, pojištění: každé s cenou, platebním cyklem a datem další platby.'
        },
        {
          title: 'Otevřete kalendář',
          text: 'U každého dne vidíte ikony toho, co se v něm platí, a v záhlaví měsíční součet a částky k zaplacení a po termínu.'
        },
        {
          title: 'Podívejte se dopředu',
          text: 'Přejeďte na kterýkoli měsíc až dva roky dopředu a uvidíte, kdy se nakupí roční předplatná a platby.'
        }
      ],
      sections: [
        {
          title: 'Drahé měsíce uvidíte předem',
          body: [
            'Na roční předplatná se snadno zapomene, dokud tři z nich nepřijdou ve stejném týdnu. V kalendáři je uvidíte v jejich skutečné dny, měsíce dopředu, vedle všech měsíčních plateb.'
          ],
          bullets: [
            'Měsíční, roční, týdenní i vlastní platební cykly',
            'Platby, které platíte ručně, s označením těch po termínu',
            'Částky v měně každého předplatného, součty ve vaší'
          ]
        },
        {
          title: 'Měsíc na první pohled, bez otevření aplikace',
          body: [
            'Widget Tento měsíc sleduje, kolik už tento měsíc odešlo a kolik vás nejspíš bude stát příští měsíc.'
          ]
        },
        {
          title: 'Stejný kalendář na všech zařízeních',
          body: [
            'Na iPadu a Macu má kalendář dost místa vedle seznamu a součtů. Vše zůstává synchronizované přes váš vlastní iCloud.'
          ]
        }
      ],
      limits:
        'Recurred nečte výpisy z banky ani z karty. Kalendář ukazuje, co přidáte, takže je jen tak úplný jako váš seznam.',
      faq: [
        {
          q: 'Uvidím všechna obnovení předplatných v jednom kalendáři?',
          a: 'Ano. Každé předplatné i platba se objeví v den, kdy se platí, a záhlaví měsíce sečte celkovou částku, co ještě přijde a co je po termínu.'
        },
        {
          q: 'Zahrnuje kalendář i platby jako nájem?',
          a: 'Ano. Zapněte u platby volbu „Platím ručně“ a v kalendáři se objeví jako každé jiné předplatné. Když její den uplyne bez zaplacení, označí se jako po termínu.'
        },
        {
          q: 'Jak daleko dopředu se mohu podívat?',
          a: 'Až dva roky oběma směry, vždy po jednom měsíci.'
        },
        {
          q: 'Synchronizuje se mezi iPhonem a Macem?',
          a: 'Ano, přes váš vlastní soukromý iCloud. Nemusíte zakládat žádný účet.'
        }
      ]
    },
    'bill-reminders': {
      metaTitle: 'Připomínky plateb a hlídání splatnosti na iPhonu | Recurred',
      metaDescription:
        'Hlídejte nájem, energie a další platby vedle předplatných. Připomínky, přehled plateb po termínu a skutečně zaplacené částky. Bez napojení na banku.',
      name: 'Připomínky plateb',
      h1: 'Připomínky plateb, které vědí, co zůstalo nezaplacené',
      intro:
        'Některé platby se samy nestrhnou. U nájmu, elektřiny nebo faktury zapněte volbu „Platím ručně“ a Recurred vám připomene splatnost, upozorní, když den uplyne bez zaplacení, a zapíše skutečně zaplacenou částku.',
      card: 'Nájem a energie vedle předplatných, s označením plateb po termínu.',
      alts: [
        'Platby po termínu v aplikaci Recurred, které čekají na označení jako zaplacené',
        'Hlavní obrazovka aplikace Recurred s nadcházejícími platbami a všemi předplatnými',
        'Widget Na řadě s nejbližšími platbami a jejich cenami'
      ],
      steps: [
        {
          title: 'Přidejte platbu',
          text: 'Vyberte Nájem, Elektřinu, Vodu nebo jinou platbu, nebo napište vlastní, s obvyklou částkou a datem splatnosti.'
        },
        {
          title: 'Zapněte volbu „Platím ručně“',
          text: 'Recurred pak čeká, že každou platbu potvrdíte, místo aby předpokládal, že proběhla.'
        },
        {
          title: 'Potvrďte zaplacenou částku',
          text: 'Když platbu označíte jako zaplacenou, zadejte skutečnou částku, pokud se změnila. Recurred ji uloží do historie cen dané platby.'
        }
      ],
      sections: [
        {
          title: 'Po termínu je stav, ne odhad',
          body: [
            'Zmeškaná platba tiše nezmizí. Každá nezaplacená platba zůstane mezi platbami po termínu, dokud ji neoznačíte jako zaplacenou, a den po splatnosti vám Recurred pošle připomínku.'
          ]
        },
        {
          title: 'Platby, které se každý měsíc mění',
          body: [
            'Elektřina a voda málokdy stojí dvakrát stejně. Při placení zapište skutečnou částku a vaše součty i historie budou odpovídat skutečným výdajům, ne odhadu.'
          ],
          bullets: [
            'Jeden seznam pro předplatná i platby',
            'Připomínka před splatností každé platby, s předstihem, jaký chcete',
            'Všechny částky převedené do jednoho součtu ve vaší měně'
          ]
        },
        {
          title: 'Co je splatné, přímo na ploše',
          body: [
            'Widget Na řadě ukáže nejbližší platby a jejich částky, včetně ručně placených plateb, bez otevření aplikace.'
          ]
        }
      ],
      limits:
        'Recurred platby neplatí a nepřipojuje se k vaší bance ani k účtům u dodavatelů energií. Připomene vám je a vede záznam; platíte tam, kde vždycky.',
      faq: [
        {
          q: 'Mohu sledovat platby, které se každý měsíc mění, třeba za elektřinu?',
          a: 'Ano. Když platbu označíte jako zaplacenou, zadejte, kolik skutečně stála. Recurred tuto částku uloží k danému měsíci a vaše součty zůstanou přesné.'
        },
        {
          q: 'Co když platbu zmeškám?',
          a: 'Zůstane mezi platbami po termínu, dokud ji neoznačíte jako zaplacenou, a den po splatnosti vám Recurred pošle připomínku.'
        },
        {
          q: 'Musím kvůli sledování plateb propojit banku?',
          a: 'Ne. Recurred se k vaší bance nikdy nepřipojuje. Každou platbu přidáte jednou a úhrady potvrzujete sami.'
        },
        {
          q: 'Připomene mi nájem?',
          a: 'Ano. Přidejte Nájem s dnem splatnosti, zapněte připomínku a zvolte, kolik dní předem ji chcete dostat.'
        }
      ]
    },
    'no-bank-login': {
      metaTitle: 'Správce předplatných bez napojení na banku | Recurred',
      metaDescription:
        'Předplatná bez napojení na banku a bez účtu. Data zůstávají ve vašem zařízení a iCloudu. Přidáte je klepnutím, z CSV nebo popisem v podporovaném jazyce.',
      name: 'Bez napojení na banku',
      h1: 'Správce předplatných, který nikdy nechce přístup k bance',
      intro:
        'Recurred nemá napojení na banku ani účet. Vaše předplatná zůstávají ve vašem zařízení a ve vašem vlastním iCloudu a nikdy se k nám neposílají. Přidat je přesto zabere minuty, ne celý večer.',
      card: 'Žádné napojení na banku, žádný účet a seznam nikdy neopustí vaše zařízení a iCloud.',
      alts: [
        'Předplatná doplněná v aplikaci Recurred podle jedné popisné věty',
        'Přidání předplatného v aplikaci Recurred s nabídkou populárních služeb',
        'Recurred na iPadu s přehledem a předplatnými vedle sebe'
      ],
      steps: [
        {
          title: 'Popište, za co platíte',
          text: 'Napište to nebo nadiktujte vlastními slovy v jazyce, který Apple Intelligence podporuje, třeba anglicky „Netflix 15.49 monthly, gym 40 on the 1st“. Apple Intelligence doplní podrobnosti přímo ve vašem zařízení.'
        },
        {
          title: 'Nebo vyberte a importujte',
          text: 'Vyberte si z 1 329 vestavěných služeb, vyhledejte libovolnou firmu a použijte její skutečné logo, nebo importujte soubor CSV.'
        },
        {
          title: 'Synchronizace v soukromí',
          text: 'Zapněte synchronizaci s iCloudem a seznam se objeví i na vašich dalších zařízeních, přes váš vlastní soukromý iCloud.'
        }
      ],
      sections: [
        {
          title: 'Co by vás napojení na banku stálo',
          body: [
            'Správci předplatných napojení na banku hledají předplatná ve vašich transakcích, takže přístup k vašim účtům dostane někdo třetí. Recurred jde jinou cestou: jednou mu řeknete, za co platíte, a žádné finanční údaje nikdy nedáte z ruky.',
            'Má to jednu poctivou nevýhodu: Recurred nenajde předplatné, o kterém už nevíte. Většinu z nich ale rychle odhalíte: na iPhonu otevřete Nastavení, klepněte na své jméno a pak na Předplatná, a projděte výpis za minulý měsíc.'
          ]
        },
        {
          title: 'Kde jsou vaše data',
          body: [
            'Vše, co přidáte, je uložené ve vašem zařízení. Se zapnutou synchronizací s iCloudem putuje mezi iPhonem, iPadem a Macem přes váš vlastní soukromý iCloud. Neexistuje žádný účet Recurred ani server Recurred, který by držel váš seznam.'
          ],
          bullets: [
            'Bez reklam a bez sledování',
            'Anonymní údaje o používání jen s vaším souhlasem',
            'Při hledání loga na webu se odešle jen název, který napíšete, a tuto funkci můžete vypnout'
          ]
        },
        {
          title: 'Větší displeje, stejné soukromí',
          body: [
            'Na iPadu a Macu vidíte víc ze seznamu i součtů najednou, se stejným místním úložištěm a stejnou synchronizací s iCloudem.'
          ]
        }
      ],
      limits:
        'Bez přístupu k bance nemůže Recurred předplatná rozpoznat automaticky ani si všimnout platby, která v seznamu chybí. Seznam máte ve svých rukou.',
      faq: [
        {
          q: 'Existuje správce předplatných, který nepotřebuje přístup k bance?',
          a: 'Ano. Recurred pracuje jen s tím, co si sami přidáte, bez napojení na banku a bez účtu.'
        },
        {
          q: 'Najde Recurred moje předplatná automaticky?',
          a: 'Ne. Bez přístupu k bance to nejde. Přidávání ale zrychlí popis jednou větou v jazyce, který Apple Intelligence podporuje, výběr z vestavěného seznamu nebo import souboru CSV.'
        },
        {
          q: 'Kde jsou moje data uložená a potřebuji k synchronizaci účet?',
          a: 'Ve vašem zařízení, a pokud zapnete synchronizaci, také ve vašem vlastním soukromém iCloudu. Žádný účet nepotřebujete a vaše předplatná se k nám nikdy neposílají.'
        },
        {
          q: 'Mohu importovat předplatná z tabulky?',
          a: 'Ano. Importujte soubor CSV se sloupci pro název, cenu, měnu, platební cyklus, datum začátku a kategorii. Recurred vám také dá hotový prompt, se kterým libovolný seznam převedete do tohoto souboru pomocí nástroje AI.'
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
        'Každý radí zrušit, co nepoužíváte, ale nikdo neřekne, jak to poznat. V Optimizeru po zvolené období zapisujete, co skutečně používáte. Optimizer pak předplatná podle toho seřadí a ukáže, kolik ročně ušetříte, když zbytek zrušíte.',
      card: 'Nějakou dobu zapisujte skutečné využití a pak uvidíte, co zrušit a kolik ročně ušetříte.',
      alts: [
        'Souhrn Optimizeru s roční úsporou za zrušená předplatná',
        'Sloupce měsíčních výdajů a roční souhrn v aplikaci Recurred'
      ],
      steps: [
        {
          title: 'Vyberte předplatná a období',
          text: 'Zvolte, co chcete prověřit, a sledujte to 1 nebo 2 týdny, 1, 3 nebo 6 měsíců, nebo rok.'
        },
        {
          title: 'Zapisujte dny, kdy je používáte',
          text: 'Klepněte na Dnes, nebo na dny v kalendáři. Pokud chcete, připomene vám zápis denní nebo týdenní připomínka.'
        },
        {
          title: 'Podívejte se na verdikt',
          text: 'Každá služba je ohodnocená podle četnosti využití. Ty, které zůstaly skoro nebo úplně nevyužité, jsou adepti na zrušení.'
        },
        {
          title: 'Zrušte a uložte si zprávu',
          text: 'Označte, co rušíte, a uvidíte roční úsporu. Zprávu si můžete ponechat, abyste se k ní mohli vrátit.'
        }
      ],
      sections: [
        {
          title: 'Podle skutečnosti, ne podle paměti',
          body: [
            'Po měsíci si většina lidí myslí, že službu používá víc, než ji ve skutečnosti používá. Když zapisujete dny průběžně, máte se podle čeho rozhodnout, a třídění obstará Optimizer.'
          ],
          bullets: [
            'Často, občas nebo zřídka, na první pohled',
            'Nevyužitá předplatná označená jako první',
            'Úspora za rok, ve vaší měně'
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
        'Recurred nesleduje, jak používáte aplikace, a nic za vás neruší. Využití zapisujete sami a rušíte v každé službě zvlášť.',
      faq: [
        {
          q: 'Jak zjistím, která předplatná nepoužívám?',
          a: 'Sledujte je po zvolené období v Optimizeru a zapisujte každý den, kdy je použijete. Na konci uvidíte, která zůstala skoro nevyužitá.'
        },
        {
          q: 'Může Recurred zrušit předplatná za mě?',
          a: 'Ne. Ukáže, co zrušit a kolik byste ušetřili; zrušíte je přímo ve službě a pak je v aplikaci Recurred označíte jako ukončená.'
        },
        {
          q: 'Jak dlouho sledovat, než se rozhodnu?',
          a: 'Pro většinu streamovacích služeb a aplikací stačí měsíc. U posilovny nebo ročního předplatného dají věrnější obrázek tři měsíce.'
        },
        {
          q: 'Sleduje Optimizer používání telefonu automaticky?',
          a: 'Ne. Recurred nikdy nesleduje, co děláte v jiných aplikacích. Dny používání každé služby označujete klepnutím sami.'
        }
      ]
    },
    'multi-currency': {
      metaTitle: 'Správce předplatných ve více měnách pro iPhone | Recurred',
      metaDescription:
        'Každé předplatné ve vlastní měně a jeden součet ve vaší. 160 měn, aktuální kurzy, 24 jazyků. Bez napojení na banku, funguje v každé zemi.',
      name: 'Libovolná měna',
      h1: 'Předplatná v libovolné měně a jeden společný součet',
      intro:
        'Platíte za jednu službu v dolarech, za jinou v eurech a nájem v korunách? Recurred vede každé předplatné v měně, ve které platíte, a vše sečte ve vaší.',
      card: 'Každé předplatné ve vlastní měně, všechny součty ve vaší.',
      alts: [
        'Měsíční výdaje, roční souhrn a rozpis podle měn',
        'Hlavní obrazovka aplikace Recurred s nadcházejícími platbami a předplatnými'
      ],
      steps: [
        {
          title: 'Nastavte základní měnu',
          text: 'Recurred začne s měnou vašeho zařízení. Kdykoli ji změníte v Nastavení.'
        },
        {
          title: 'Přidejte každé předplatné tak, jak ho platíte',
          text: 'Vyberte jeho měnu ze 160, aby cena přesně odpovídala výpisu.'
        },
        {
          title: 'Sledujte jeden součet',
          text: 'Měsíční a roční součty, kalendář i úspory z Optimizeru se zobrazují ve vaší základní měně.'
        }
      ],
      sections: [
        {
          title: 'Aktuální kurzy, i bez připojení',
          body: [
            'Recurred aktualizuje směnné kurzy z vlastní kurzové služby Recurred, jakmile jsou den staré. Bez připojení používá poslední známé kurzy a upozorní vás, když zastarají.'
          ],
          bullets: [
            'Rozpis toho, co platíte v jednotlivých měnách',
            'Funguje stejně v každé zemi, bez napojení na banku',
            'Samotný Recurred mluví 24 jazyky'
          ]
        },
        {
          title: 'Pro všechny, kdo žijí napříč hranicemi',
          body: [
            'Kdo žije nebo studuje v zahraničí, nebo platí za služby ve dvou zemích, dostane jedno poctivé číslo místo neustálého přepočítávání v hlavě.'
          ]
        }
      ],
      limits:
        'Recurred převádí měny jen pro zobrazení a součty. Nepřevádí peníze a neukazuje poplatky, které banka účtuje za zahraniční platby.',
      faq: [
        {
          q: 'Převádí se součet do mé měny?',
          a: 'Ano. Všechny součty, grafy a úspory se zobrazují ve vaší základní měně, zatímco každé předplatné si ponechává svou.'
        },
        {
          q: 'Odkud jsou směnné kurzy?',
          a: 'Z vlastní kurzové služby Recurred. Aktualizují se, jakmile jsou den staré, a stahují se jen kurzy: nic o vás se neodesílá.'
        },
        {
          q: 'Kolik měn je podporováno?',
          a: 'Sto šedesát, od amerického dolaru a eura po ukrajinskou hřivnu a indickou rupii.'
        },
        {
          q: 'Funguje i mimo Spojené státy?',
          a: 'Ano. Nepotřebuje napojení na banku, takže funguje stejně v každé zemi, ve 24 jazycích.'
        }
      ]
    },
    widgets: {
      metaTitle: 'Widgety předplatných pro iPhone: Na řadě a Tento měsíc',
      metaDescription:
        'Nejbližší platby a výdaje tohoto měsíce přímo na ploše. Co ukazují widgety Na řadě a Tento měsíc od Recurred, jejich velikosti a jak je přidat.',
      name: 'Widgety',
      h1: 'Widgety předplatných pro vaši plochu',
      intro:
        'Widgety aplikace Recurred ukazují, co se brzy zaplatí a jak si vede měsíc, bez otevření aplikace. Widget Na řadě je k dispozici v malé a střední velikosti, Tento měsíc ve střední.',
      card: 'Nejbližší platby a výdaje měsíce přímo na ploše.',
      alts: [
        'Widget Na řadě s nejbližšími třemi platbami a jejich cenami',
        'Widget Tento měsíc s přehledem, kolik je zatím zaplaceno',
        'Hlavní obrazovka aplikace Recurred s nadcházejícími platbami a předplatnými'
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
          title: 'Umístěte ho',
          text: 'Klepněte na Přidat widget a přetáhněte ho, kam chcete. Aktualizuje se sám.'
        }
      ],
      sections: [
        {
          title: 'Na řadě: co se zaplatí nejdřív',
          body: [
            'Malý widget shromáždí vše, co je splatné v nejbližší den plateb, i s částkou. Střední ukáže další tři platby s názvy a cenami.'
          ]
        },
        {
          title: 'Tento měsíc: jak si vede měsíc',
          body: [
            'Widget Tento měsíc ukazuje, kolik z výdajů tohoto měsíce už odešlo a kolik vás nejspíš bude stát příští měsíc.'
          ],
          bullets: [
            'Světlá, tmavá i tónovaná plocha',
            'Částky ve vaší základní měně',
            'Také na iPadu a na ploše Macu'
          ]
        }
      ],
      limits:
        'Widgety pro zamčenou obrazovku zatím nejsou a widgety slouží k prohlížení, ne k úpravám: změny děláte v aplikaci.',
      faq: [
        {
          q: 'Co ukazují widgety Recurred?',
          a: 'Widget Na řadě ukazuje blížící se platby s částkami. Widget Tento měsíc ukazuje, kolik je tento měsíc zaplaceno, a odhad na příští měsíc.'
        },
        {
          q: 'Jaké velikosti jsou k dispozici?',
          a: 'Widget Na řadě je v malé a střední velikosti, widget Tento měsíc ve střední.'
        },
        {
          q: 'Jsou widgety i pro zamčenou obrazovku?',
          a: 'Zatím ne. Oba widgety jsou pro plochu na iPhonu, iPadu i Macu.'
        },
        {
          q: 'Jsou widgety zdarma?',
          a: 'Ano, jsou součástí aplikace, kterou stáhnete zdarma.'
        }
      ]
    },
    'iphone-duo': {
      metaTitle: 'Správce předplatných pro iPhone Duo | Recurred',
      metaDescription:
        'Recurred je navržený pro iPhone Duo, s rozvržením pro složený i otevřený stav: celý vnější displej a dva sloupce rozdělené v ohybu. Zdarma v App Storu.',
      name: 'iPhone Duo',
      h1: 'Správce předplatných navržený pro iPhone Duo',
      intro:
        'Většina aplikací se na iPhonu Duo jen roztáhne. Recurred má rozvržení pro každou polohu: celý vnější displej, když je složený, a dva sloupce, které se po otevření potkají přesně v pantu.',
      card: 'Vlastní rozvržení pro složený i otevřený stav, se sloupci rozdělenými v ohybu.',
      alts: [
        'Recurred na otevřeném iPhonu Duo s přehledem měsíce a nadcházejícími platbami ve dvou sloupcích',
        'Recurred na složeném iPhonu Duo přes celý vnější displej',
        'Platební kalendář, který ukazuje, ve který den se platí každé předplatné'
      ],
      steps: [
        {
          title: 'Používejte ho složený',
          text: 'Vnější displej dostane celou aplikaci, rozvrženou vedle systémového sloupce, s panelem nástrojů po straně.'
        },
        {
          title: 'Rozložte ho a uvidíte víc',
          text: 'Domů, Analýza i detail předplatného se rozdělí do dvou sloupců, které se potkají přesně v ohybu.'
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
            'Po otevření dá Recurred přehled měsíce vedle toho, co je na řadě, a seznam vedle detailu. Nic neleží přes ohyb, takže se obě poloviny čtou pohodlně.'
          ]
        },
        {
          title: 'Složený a bez plýtvání místem',
          body: [
            'Vnější displej je úzký a vysoký, se systémovým sloupcem podél jedné strany. Recurred se rozvrhne kolem něj, takže tlačítka a částky zůstanou mimo hodiny a kameru.'
          ]
        },
        {
          title: 'Stejný seznam na všech zařízeních',
          body: ['Vše, co přidáte na iPhonu Duo, máte i na iPadu a Macu, přes váš vlastní iCloud.']
        }
      ],
      limits:
        'Rozvržení pro iPhone Duo vyžadují verzi iOS, se kterou se iPhone Duo dodává. Na ostatních iPhonech používá Recurred běžné rozvržení pro iPhone.',
      faq: [
        {
          q: 'Je Recurred optimalizovaný pro iPhone Duo?',
          a: 'Ano. Má vlastní rozvržení pro vnější displej složeného telefonu i pro vnitřní displej otevřeného, včetně dvou sloupců rozdělených v ohybu.'
        },
        {
          q: 'Co se změní, když ho rozložím?',
          a: 'Domů, Analýza a detaily předplatných se rozprostřou do dvou sloupců, po jednom na každé straně pantu, takže vidíte víc najednou.'
        },
        {
          q: 'Synchronizují se data mezi iPhonem Duo a dalšími zařízeními?',
          a: 'Ano, přes váš vlastní soukromý iCloud, bez zakládání účtu.'
        },
        {
          q: 'Je na iPhonu Duo zdarma?',
          a: 'Ano. Je to stejná aplikace zdarma jako na každém jiném iPhonu, iPadu a Macu.'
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
        'Recurred je na každém zařízení nativní aplikace, ne roztažená aplikace z telefonu. Přidejte předplatné na iPhonu a na Macu i iPadu už ho máte, přes váš vlastní iCloud.',
      card: 'Nativní aplikace pro Mac, iPad, iPhone i iPhone Duo, synchronizovaná přes iCloud.',
      alts: [
        'Recurred jako nativní aplikace pro Mac s přehledem měsíce, nadcházejícími platbami a všemi předplatnými',
        'Recurred na iPadu s přehledem a předplatnými vedle sebe',
        'Recurred na otevřeném iPhonu Duo se dvěma sloupci'
      ],
      steps: [
        {
          title: 'Stáhněte jednou',
          text: 'Jedna stránka v App Storu pokrývá iPhone, iPad i Mac, zdarma.'
        },
        {
          title: 'Zapněte synchronizaci s iCloudem',
          text: 'Na každém zařízení přihlášeném ke stejnému účtu Apple. Účet Recurred nepotřebujete.'
        },
        {
          title: 'Používejte, co máte po ruce',
          text: 'Změny na jednom zařízení se objeví na ostatních.'
        }
      ],
      sections: [
        {
          title: 'Skutečná aplikace pro Mac',
          body: [
            'V macOS 15 nebo novějším běží Recurred jako nativní aplikace pro Mac v okně, jehož velikost můžete měnit, se součty, kalendářem a seznamem rozloženými po obrazovce. Součástí jsou i widgety na plochu.'
          ]
        },
        {
          title: 'Víc místa na iPadu',
          body: [
            'Na iPadu jsou přehled, nadcházející platby a předplatná vedle sebe a detail předplatného se otevře vedle seznamu.'
          ],
          bullets: [
            'iPadOS 18 nebo novější',
            'Funguje v oknech Split View i Stage Manageru',
            'Stejný seznam i nastavení přes iCloud'
          ]
        },
        {
          title: 'A na iPhonu Duo',
          body: [
            'Složený i otevřený dostane iPhone Duo vlastní rozvržení, se dvěma sloupci rozdělenými v ohybu.'
          ]
        }
      ],
      limits:
        'Synchronizace vyžaduje iCloud na každém zařízení se stejným účtem Apple. Verze pro Android, Windows ani web neexistuje.',
      faq: [
        {
          q: 'Existuje skutečná aplikace pro Mac?',
          a: 'Ano. Recurred je nativní aplikace pro Mac se systémem macOS 15 nebo novějším, ne aplikace pro iPad spuštěná na Macu.'
        },
        {
          q: 'Funguje synchronizace s iCloudem mezi iPhonem, iPadem a Macem?',
          a: 'Ano. Zapněte synchronizaci na každém zařízení se stejným účtem Apple a seznam zůstane sladěný přes váš soukromý iCloud.'
        },
        {
          q: 'Musím ho kupovat znovu pro každé zařízení?',
          a: 'Ne. Je to jedno stažení zdarma z App Storu pro iPhone, iPad i Mac.'
        },
        {
          q: 'Existuje verze pro Android nebo Windows?',
          a: 'Ne. Recurred je postavený jen pro zařízení Apple, aby byl na každém z nich plně nativní.'
        }
      ]
    }
  }
} satisfies FeaturesCopy
