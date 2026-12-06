import type { FeaturesCopy } from './types'

export default {
  hub: {
    metaTitle: 'Recurreds funktioner: styr på abonnementer og regninger',
    metaDescription:
      'Betalingskalender, påmindelser om prøveperioder, forfaldne regninger, alle valutaer, widgets og Optimizer. iPhone, iPad, Mac og iPhone Duo. Uden bankadgang.',
    h1: 'Alt, hvad Recurred kan – én funktion ad gangen',
    intro:
      'Recurred samler dine abonnementer og regninger i én privat liste, minder dig om dem, før pengene trækkes, og viser, hvad der er værd at opsige. Vælg en funktion, og se, hvordan den virker.',
    faq: [
      {
        q: 'Er Recurred gratis?',
        a: 'Ja. Recurred er gratis at hente og uden reklamer, og du skal ikke have et abonnement for at holde styr på dine abonnementer.'
      },
      {
        q: 'Skal Recurred have adgang til min bank?',
        a: 'Nej. Du tilføjer selv det, du betaler for, med en enkelt sætning, fra en liste over populære tjenester eller fra en CSV-fil. Recurred kobler sig ikke på din bank, og du skal ikke oprette en konto.'
      },
      {
        q: 'Hvilke enheder kan Recurred bruges på?',
        a: 'iPhone med iOS 18 eller nyere, iPhone Duo foldet eller åben, iPad med iPadOS 18 eller nyere og Mac med macOS 15 eller nyere. Én download dækker dem alle, og de synkroniseres via din iCloud.'
      },
      {
        q: 'Hvilke sprog findes Recurred på?',
        a: 'Recurred er oversat til 24 sprog og fungerer med 160 valutaer.'
      }
    ]
  },
  ui: {
    features: 'Funktioner',
    howItWorks: 'Sådan virker det',
    limitsTitle: 'Det kan Recurred ikke',
    faqTitle: 'Spørgsmål og svar.',
    related: 'Relaterede funktioner',
    allFeatures: 'Se alle funktioner',
    learnMore: 'Læs mere',
    ctaTitle: 'Prøv den med dine egne abonnementer.'
  },
  pages: {
    'free-trial-reminders': {
      metaTitle: 'Påmindelse om gratis prøveperiode på iPhone | Recurred',
      metaDescription:
        'Få besked, før en gratis prøveperiode går over til betaling, og se den første betaling i kalenderen. Ingen konto, ingen bankadgang. Gratis i App Store.',
      name: 'Påmindelser om prøveperioder',
      h1: 'Påmindelser om gratis prøveperioder, før der trækkes penge',
      intro:
        'Tilføj prøveperioden med slutdato, så minder Recurred dig om den, før den bliver til et betalt abonnement. Du når at beslutte dig, og den første betaling står i kalenderen uanset hvad.',
      card: 'En påmindelse, før prøveperioden bliver til en betaling – så tidligt, du vil.',
      alts: [
        'Nyt abonnement i Recurred med populære tjenester at vælge imellem',
        'Betalingskalender, der viser, hvilken dag hvert abonnement trækkes',
        'Widgetten Næste med de kommende betalinger og deres priser'
      ],
      steps: [
        {
          title: 'Tilføj prøveperioden',
          text: 'Vælg tjenesten, eller skriv dens navn, og angiv den dag, prøveperioden slutter, og hvad den koster bagefter.'
        },
        {
          title: 'Vælg, hvornår du vil have besked',
          text: 'Slå påmindelsen til: samme dag eller 1, 2, 3, 7, 14, 30 eller 90 dage før.'
        },
        {
          title: 'Beslut dig i god tid',
          text: 'Opsig den hos tjenesten, før pengene trækkes. Eller behold den, så fører Recurred den videre som et betalt abonnement.'
        }
      ],
      sections: [
        {
          title: 'Derfor er en app bedre end en alarm i kalenderen',
          body: [
            'En påmindelse i Kalender eller Påmindelser findes kun, hvis du husker at oprette den, og den ved intet om prisen. Prøveperioder, du har startet på en hjemmeside, i et fitnesscenter eller i en anden butik, dukker slet ikke op i indstillingerne på din iPhone.',
            'I Recurred står prøveperioden sammen med alt andet, du betaler for, med slutdato, prisen bagefter og en påmindelse på det tidspunkt, du vælger.'
          ],
          bullets: [
            'Viser hver prøveperiode som “Prøveperioden slutter i morgen” eller “om 3 dage”, så den springer i øjnene',
            'Viser den første betaling efter prøveperioden i betalingskalenderen',
            'Virker med prøveperioder fra App Store og alle andre steder'
          ]
        },
        {
          title: 'Den første betaling står allerede i kalenderen',
          body: [
            'En prøveperiode, der bliver til et betalt abonnement, begynder at trække penge den dag, den slutter. Den betaling står i betalingskalenderen og i månedens total, så du kan se den komme, før den rammer.'
          ]
        },
        {
          title: 'Også på hjemmeskærmen',
          body: [
            'Widgetten Næste viser de betalinger, der snart trækkes, også den første betaling efter en prøveperiode, uden at du skal åbne appen.'
          ]
        }
      ],
      limits:
        'Recurred finder ikke dine prøveperioder for dig og opsiger dem ikke. Appen har ingen adgang til dine konti, så du tilføjer selv hver prøveperiode og opsiger den hos tjenesten.',
      faq: [
        {
          q: 'Hvor tidligt skal jeg opsige en gratis prøveperiode?',
          a: 'De fleste abonnementer i App Store fornyes, medmindre du opsiger mindst 24 timer, før prøveperioden slutter, og andre tjenester har deres egne regler. En påmindelse 1 til 3 dage før slutdatoen giver dig luft uanset hvad.'
        },
        {
          q: 'Hvor kan jeg se, hvornår mine prøveperioder i App Store slutter?',
          a: 'På iPhone åbner du Indstillinger, trykker på dit navn og derefter på Abonnementer. I Recurred samler du dem med prøveperioder fra hjemmesider og andre butikker.'
        },
        {
          q: 'Minder Recurred mig om det automatisk?',
          a: 'Ja, når du har slået påmindelsen til for et abonnement. Du vælger selv, hvor mange dage i forvejen, og i Indstillinger vælger du ét tidspunkt på dagen for alle påmindelser.'
        },
        {
          q: 'Hvad sker der i Recurred, når prøveperioden slutter?',
          a: 'Er prøveperioden tilføjet som en del af et abonnement, går den over til det betalte abonnement, som så fortsætter på din liste, indtil du afslutter det. En selvstændig prøveperiode slutter bare.'
        }
      ]
    },
    'payment-calendar': {
      metaTitle: 'Betalingskalender til abonnementer på iPhone og Mac | Recurred',
      metaDescription:
        'Alle fornyelser og regninger i én kalender med månedens total i din valuta, flere måneder frem. Med widgets og synkronisering via iCloud. Uden bankadgang.',
      name: 'Betalingskalender',
      h1: 'En betalingskalender til alle dine abonnementer og regninger',
      intro:
        'Recurred viser hver betaling på den dag, den trækkes. Øverst ser du månedens total, de kommende og de forfaldne beløb, omregnet til din valuta. Bladr frem, og se, hvilke måneder der bliver dyre.',
      card: 'Hver betaling på sin dag med månedens total og månederne forude.',
      alts: [
        'Betalingskalender med hvert abonnements ikon på den dag, det trækkes',
        'Widgetten Denne måned, der viser, hvor meget af måneden der er betalt',
        'Recurred på Mac med måneden og alle abonnementer i ét vindue'
      ],
      steps: [
        {
          title: 'Tilføj det, du betaler',
          text: 'Abonnementer, husleje, el og varme, forsikringer: hver med pris, betalingsinterval og næste dato.'
        },
        {
          title: 'Åbn kalenderen',
          text: 'Hver dag viser ikonerne for det, der trækkes, og øverst står månedens total med kommende og forfaldne beløb.'
        },
        {
          title: 'Kig fremad',
          text: 'Bladr op til to år frem, og se, hvornår årsabonnementer og regninger hober sig op.'
        }
      ],
      sections: [
        {
          title: 'Se de dyre måneder komme',
          body: [
            'Årsabonnementer er nemme at glemme, indtil tre af dem trækkes i samme uge. I kalenderen står de på de rigtige dage, flere måneder i forvejen, sammen med alle de månedlige betalinger.'
          ],
          bullets: [
            'Månedlige, årlige, ugentlige og egne betalingsintervaller',
            'Regninger, du betaler manuelt, med de forfaldne markeret',
            'Beløb i hvert abonnements egen valuta, totaler i din'
          ]
        },
        {
          title: 'Månedens overblik uden at åbne appen',
          body: [
            'Widgetten Denne måned viser, hvor meget der allerede er trukket denne måned, og hvad næste måned ser ud til at koste.'
          ]
        },
        {
          title: 'Den samme kalender på alle enheder',
          body: [
            'På iPad og Mac er der plads til kalenderen ved siden af din liste og dine totaler. Alt holdes synkroniseret via din egen iCloud.'
          ]
        }
      ],
      limits:
        'Recurred læser ikke dine bank- eller kortudtog. Kalenderen viser det, du tilføjer, så den er kun så komplet som din liste.',
      faq: [
        {
          q: 'Kan jeg se alle fornyelser af mine abonnementer i én kalender?',
          a: 'Ja. Hvert abonnement og hver regning står på den dag, det trækkes, og øverst ser du månedens total, de kommende beløb og det, der er forfaldent.'
        },
        {
          q: 'Kommer regninger som husleje også med i kalenderen?',
          a: 'Ja. Sæt en regning til “Betales manuelt”, så vises den i kalenderen ligesom dine abonnementer og bliver markeret, hvis dagen går, uden at den er betalt.'
        },
        {
          q: 'Hvor langt frem kan jeg se?',
          a: 'Op til to år i begge retninger, en måned ad gangen.'
        },
        {
          q: 'Synkroniseres den mellem iPhone og Mac?',
          a: 'Ja, via din egen private iCloud. Der er ingen konto at oprette.'
        }
      ]
    },
    'bill-reminders': {
      metaTitle: 'App til påmindelse om regninger på iPhone | Recurred',
      metaDescription:
        'Hold styr på husleje, el og andre regninger sammen med dine abonnementer. Få påmindelser, se forfaldne regninger, og gem det faktiske beløb. Uden bankadgang.',
      name: 'Påmindelser om regninger',
      h1: 'Påmindelser om regninger, der ved, om du har betalt',
      intro:
        'Ikke alle regninger bliver trukket automatisk. Markér husleje, el eller en faktura som “Betales manuelt”, så minder Recurred dig om den, før den forfalder, siger til, hvis dagen går uden betaling, og gemmer det beløb, du faktisk betalte.',
      card: 'Husleje, el og vand ved siden af dine abonnementer, med forfaldne regninger markeret.',
      alts: [
        'Forfaldne regninger i Recurred, der venter på at blive markeret som betalt',
        'Fanen Hjem i Recurred med kommende betalinger og alle abonnementer',
        'Widgetten Næste med de kommende betalinger og deres priser'
      ],
      steps: [
        {
          title: 'Tilføj regningen',
          text: 'Vælg Husleje, El, Vand eller en anden regning, eller skriv din egen, med det sædvanlige beløb og forfaldsdatoen.'
        },
        {
          title: 'Markér, at du betaler manuelt',
          text: 'Så forventer Recurred, at du bekræfter hver betaling, i stedet for at gå ud fra, at den er gået igennem.'
        },
        {
          title: 'Bekræft, hvad du betalte',
          text: 'Når du markerer den som betalt, skriver du det faktiske beløb ind, hvis det har ændret sig. Recurred gemmer det i regningens prishistorik.'
        }
      ],
      sections: [
        {
          title: 'Intet gætteri om, hvad der er betalt',
          body: [
            'En glemt regning forsvinder ikke bare stille og roligt. Hver ubetalt regning bliver stående på listen over forfaldne, indtil du markerer den som betalt, og dagen efter forfaldsdagen giver Recurred dig et lille puf.'
          ]
        },
        {
          title: 'Regninger, der svinger fra måned til måned',
          body: [
            'El og vand koster sjældent det samme to gange. Skriv det faktiske beløb ind, når du betaler, så viser dine totaler og din historik det, du rent faktisk har betalt, og ikke et skøn.'
          ],
          bullets: [
            'Én liste til abonnementer og regninger',
            'En påmindelse, før hver regning forfalder – så tidligt, du vil',
            'Alle beløb omregnet til én total i din valuta'
          ]
        },
        {
          title: 'Det, der forfalder, på din hjemmeskærm',
          body: [
            'Widgetten Næste viser de næste betalinger og deres beløb, også regninger, uden at du skal åbne appen.'
          ]
        }
      ],
      limits:
        'Recurred betaler ikke regninger og kobler sig hverken på din bank eller dine forsyningsselskaber. Den minder dig om regningerne og holder styr på, hvad du har betalt. Selve betalingen klarer du, som du plejer.',
      faq: [
        {
          q: 'Kan jeg holde styr på regninger, der svinger fra måned til måned, f.eks. el?',
          a: 'Ja. Når du markerer regningen som betalt, skriver du, hvad den faktisk kostede. Recurred gemmer beløbet for den måned, så dine totaler passer.'
        },
        {
          q: 'Hvad sker der, hvis jeg glemmer en regning?',
          a: 'Den bliver stående på listen over forfaldne, indtil du markerer den som betalt, og dagen efter forfaldsdagen giver Recurred dig et puf.'
        },
        {
          q: 'Skal jeg give adgang til min bank for at holde styr på regninger?',
          a: 'Nej. Recurred kobler sig aldrig på din bank. Du tilføjer hver regning én gang og bekræfter selv betalingerne.'
        },
        {
          q: 'Kan den minde mig om huslejen?',
          a: 'Ja. Tilføj Husleje med forfaldsdagen, slå påmindelsen til, og vælg, hvor mange dage i forvejen du vil have den.'
        }
      ]
    },
    'no-bank-login': {
      metaTitle: 'Abonnementsoversigt uden adgang til din bank | Recurred',
      metaDescription:
        'Styr på abonnementer uden bankforbindelse og uden konto. Dine data bliver på din enhed og i din iCloud. Tilføj med en sætning, et tryk eller en CSV-fil.',
      name: 'Uden bankadgang',
      h1: 'En abonnementsoversigt, der aldrig beder om adgang til din bank',
      intro:
        'Recurred har ingen bankforbindelse og ingen konto. Dine abonnementer bliver på din enhed og i din egen iCloud og sendes aldrig til os. Alligevel tager det minutter at tilføje dem, ikke en hel aften.',
      card: 'Ingen bankforbindelse, ingen konto, og din liste forlader aldrig dine enheder og din iCloud.',
      alts: [
        'Abonnementer, som Recurred har udfyldt ud fra en enkelt sætning',
        'Nyt abonnement i Recurred med populære tjenester at vælge imellem',
        'Recurred på iPad med oversigten og abonnementerne side om side'
      ],
      steps: [
        {
          title: 'Beskriv, hvad du betaler',
          text: 'Skriv eller indtal det med dine egne ord, f.eks. “Netflix 15,49 om måneden, fitness 40 den 1.”, så udfylder Apple Intelligence resten på din enhed.'
        },
        {
          title: 'Eller vælg og importér',
          text: 'Vælg blandt over 1.000 indbyggede tjenester, søg et hvilket som helst firma frem med dets rigtige logo, eller importér en CSV-fil.'
        },
        {
          title: 'Synkronisér privat via iCloud',
          text: 'Slå iCloud-synkronisering til, så dukker listen op på dine andre enheder via din egen private iCloud.'
        }
      ],
      sections: [
        {
          title: 'Hvad en bankforbindelse koster dig',
          body: [
            'Apps med bankforbindelse finder abonnementer ved at læse dine transaktioner, og det betyder, at en tredjepart får adgang til dine konti. Recurred går den anden vej: Du fortæller én gang, hvad du betaler, og dine økonomiske oplysninger bliver hos dig.',
            'Ærligt talt er der én ulempe: Recurred kan ikke finde et abonnement, du har glemt. Kig under Indstillinger, dit navn og Abonnementer på din iPhone, og tjek sidste måneds kontoudtog, så har du fanget de fleste.'
          ]
        },
        {
          title: 'Her ligger dine data',
          body: [
            'Alt, hvad du tilføjer, gemmes på din enhed. Har du slået iCloud-synkronisering til, synkroniseres det mellem din iPhone, iPad og Mac via din egen private iCloud. Der er ingen Recurred-konto og ingen Recurred-server, der opbevarer din liste.'
          ],
          bullets: [
            'Ingen reklamer eller sporing',
            'Anonyme brugsdata kun, hvis du selv siger ja',
            'Søger du på nettet efter et logo, sendes kun det navn, du skriver, og det kan du slå fra'
          ]
        },
        {
          title: 'Større skærme, samme privatliv',
          body: [
            'På iPad og Mac ser du mere af din liste og dine totaler på én gang, med den samme lokale lagring og den samme iCloud-synkronisering.'
          ]
        }
      ],
      limits:
        'Uden adgang til banken kan Recurred ikke finde abonnementer automatisk eller opdage en betaling, du ikke har tilføjet. Det er dig, der har styr på listen.',
      faq: [
        {
          q: 'Findes der en abonnementsoversigt, der ikke kræver adgang til banken?',
          a: 'Ja. Recurred fungerer udelukkende ud fra det, du selv tilføjer, uden bankforbindelse og uden konto.'
        },
        {
          q: 'Finder Recurred mine abonnementer automatisk?',
          a: 'Nej, det kan den ikke uden adgang til banken. Men det går hurtigt at tilføje dem, når du beskriver dem i én sætning, vælger fra den indbyggede liste eller importerer en CSV-fil.'
        },
        {
          q: 'Hvor gemmes mine data, og skal jeg have en konto for at synkronisere?',
          a: 'På din enhed og i din egen private iCloud, hvis du slår synkronisering til. Du skal ikke have en konto, og dine abonnementer sendes aldrig til os.'
        },
        {
          q: 'Kan jeg importere mine abonnementer fra et regneark?',
          a: 'Ja. Importér en CSV-fil med kolonner for navn, pris, valuta, betalingsinterval, startdato og kategori. Recurred kan også give dig en færdig prompt, så et AI-værktøj kan lave enhver liste om til den fil.'
        }
      ]
    },
    optimizer: {
      metaTitle: 'Find abonnementer, du kan opsige: Recurred Optimizer',
      metaDescription:
        'Notér i en uge eller et par måneder, hvor ofte du bruger hvert abonnement. Optimizer viser, hvad du kan opsige, og hvad du sparer om året. Uden bankadgang.',
      name: 'Optimizer',
      h1: 'Find de abonnementer, du kan opsige, og se, hvad du sparer',
      intro:
        'Alle siger, at du skal opsige det, du ikke bruger, men ingen siger, hvordan du finder ud af det. I Optimizer noterer du i en periode, hvad du faktisk bruger. Så sorterer den dine abonnementer efter brug og viser, hvad du sparer om året ved at droppe resten.',
      card: 'Notér dit forbrug i en periode, og se så, hvad du kan skære fra, og hvad du sparer om året.',
      alts: [
        'Optimizer-oversigt med den årlige besparelse fra opsagte abonnementer',
        'Søjler med månedlige udgifter og årsoversigten i Recurred'
      ],
      steps: [
        {
          title: 'Vælg abonnementer og en periode',
          text: 'Vælg, hvad du vil se nærmere på, og en periode på 1 eller 2 uger, 1, 3 eller 6 måneder eller et år.'
        },
        {
          title: 'Notér de dage, du bruger dem',
          text: 'Tryk på I dag, eller vælg dagene i kalenderen. Hvis du vil, kan du få en daglig eller ugentlig påmindelse om at notere.'
        },
        {
          title: 'Se resultatet',
          text: 'Hver tjeneste bliver vurderet efter, hvor ofte du brugte den. Dem, du næsten aldrig eller slet ikke brugte, er dem, der skal ud.'
        },
        {
          title: 'Skær ned, og gem rapporten',
          text: 'Markér, hvad du opsiger, så du kan se den årlige besparelse, og gem rapporten til senere.'
        }
      ],
      sections: [
        {
          title: 'Ud fra det, du faktisk gjorde, ikke det, du husker',
          body: [
            'Når der er gået en måned, tror de fleste, at de bruger en tjeneste mere, end de gør. Noterer du dagene løbende, har du noget konkret at beslutte ud fra, og Optimizer klarer sorteringen.'
          ],
          bullets: [
            'Se med det samme, hvad du bruger ofte, af og til eller sjældent',
            'Abonnementer, du aldrig åbnede, vises først',
            'Besparelsen pr. år i din valuta'
          ]
        },
        {
          title: 'Se forskellen i dine årlige udgifter',
          body: [
            'Når du afslutter et abonnement, falder både månedssøjlerne og årets totaler i Analyse, så du kan se besparelsen og ikke bare få den lovet.'
          ]
        }
      ],
      limits:
        'Recurred holder ikke øje med, hvordan du bruger dine apps, og opsiger ikke noget for dig. Du noterer selv dit forbrug og opsiger hos hver tjeneste.',
      faq: [
        {
          q: 'Hvordan ved jeg, hvilke abonnementer jeg ikke bruger?',
          a: 'Tilføj dem til Optimizer i en fast periode, og notér hver dag, du bruger dem. Til sidst kan du se, hvilke du knap har rørt.'
        },
        {
          q: 'Kan Recurred opsige abonnementer for mig?',
          a: 'Nej. Den viser, hvad du kan opsige, og hvad du ville spare. Du opsiger hos selve tjenesten og markerer derefter abonnementet som afsluttet i Recurred.'
        },
        {
          q: 'Hvor længe skal jeg notere mit forbrug, før jeg beslutter mig?',
          a: 'En måned passer til de fleste streaming- og app-abonnementer. Til et fitnesscenter eller et årsabonnement giver tre måneder et mere retvisende billede.'
        },
        {
          q: 'Registrerer Optimizer automatisk, hvordan jeg bruger min telefon?',
          a: 'Nej. Recurred holder aldrig øje med, hvad du gør i andre apps. Du trykker selv på de dage, du brugte hver tjeneste.'
        }
      ]
    },
    'multi-currency': {
      metaTitle: 'Abonnementsoversigt i flere valutaer til iPhone | Recurred',
      metaDescription:
        'Giv hvert abonnement sin egen valuta, og se ét samlet beløb i din. 160 valutaer, opdaterede kurser og 24 sprog. Uden bankadgang, og den virker i alle lande.',
      name: 'Alle valutaer',
      h1: 'Hold styr på abonnementer i alle valutaer med ét samlet beløb',
      intro:
        'Betaler du for én tjeneste i dollars, en anden i euro og huslejen i kroner? Recurred gemmer hvert abonnement i den valuta, du betaler i, og lægger det hele sammen i din egen.',
      card: 'Hvert abonnement i sin egen valuta, alle totaler i din.',
      alts: [
        'Månedlige udgifter, årsoversigten og en fordeling pr. valuta',
        'Fanen Hjem i Recurred med kommende betalinger og abonnementer'
      ],
      steps: [
        {
          title: 'Vælg din basisvaluta',
          text: 'Recurred starter med din enheds valuta. Du kan altid ændre den i Indstillinger.'
        },
        {
          title: 'Tilføj hvert abonnement i den valuta, du betaler i',
          text: 'Vælg mellem 160 valutaer, så prisen stemmer præcis med dit kontoudtog.'
        },
        {
          title: 'Se ét samlet beløb',
          text: 'Månedens og årets totaler, kalenderen og besparelserne i Optimizer vises alle i din basisvaluta.'
        }
      ],
      sections: [
        {
          title: 'Opdaterede kurser, også offline',
          body: [
            'Når valutakurserne er en dag gamle, henter Recurred nye fra en tjeneste, som udvikleren selv driver. Uden forbindelse bruger den de seneste kurser, den har, og siger til, hvis de bliver forældede.'
          ],
          bullets: [
            'En fordeling af, hvad du betaler i hver valuta',
            'Fungerer ens i alle lande, uden bankforbindelse',
            'Selve appen findes på 24 sprog'
          ]
        },
        {
          title: 'Til dig, der lever på tværs af grænser',
          body: [
            'Expats, studerende i udlandet og alle, der betaler for tjenester i to lande, får ét tal, der passer, i stedet for at regne om i hovedet hver gang.'
          ]
        }
      ],
      limits:
        'Recurred omregner kun til visning og totaler. Den flytter ingen penge og viser ikke de gebyrer, din bank lægger på betalinger i udlandet.',
      faq: [
        {
          q: 'Bliver totalen omregnet til min valuta?',
          a: 'Ja. Alle totaler, grafer og besparelser vises i din basisvaluta, mens hvert abonnement beholder sin egen.'
        },
        {
          q: 'Hvor kommer valutakurserne fra?',
          a: 'Fra en kurstjeneste, som Recurreds udvikler driver. De opdateres, når de er en dag gamle, og der hentes kun kurser: Intet om dig bliver sendt.'
        },
        {
          q: 'Hvor mange valutaer understøttes?',
          a: 'I alt 160, fra amerikanske dollar og euro til ukrainske hryvnia og indiske rupier.'
        },
        {
          q: 'Virker Recurred i Danmark?',
          a: 'Ja. Den kræver ingen bankforbindelse, så den fungerer ens i alle lande og på 24 sprog.'
        }
      ]
    },
    widgets: {
      metaTitle: 'Widgets til abonnementer på iPhone: Næste og Denne måned',
      metaDescription:
        'Næste betalinger og månedens udgifter på hjemmeskærmen: hvad Recurreds widgets Næste og Denne måned viser, deres størrelser, og hvordan du tilføjer dem.',
      name: 'Widgets',
      h1: 'Widgets til dine abonnementer på hjemmeskærmen',
      intro:
        'Recurreds widgets viser, hvad der snart trækkes, og hvordan måneden går, uden at du åbner appen. Næste findes i lille og mellemstor, Denne måned i mellemstor.',
      card: 'Dine næste betalinger og månedens udgifter direkte på hjemmeskærmen.',
      alts: [
        'Widgetten Næste med de tre kommende betalinger og deres priser',
        'Widgetten Denne måned, der viser, hvor meget der er betalt indtil videre',
        'Fanen Hjem i Recurred med kommende betalinger og abonnementer'
      ],
      steps: [
        {
          title: 'Hold fingeren på hjemmeskærmen',
          text: 'Vent, indtil apps begynder at vrikke, og tryk derefter på Rediger og Tilføj widget.'
        },
        {
          title: 'Søg efter Recurred',
          text: 'Vælg Næste eller Denne måned, og skub til den størrelse, du vil have.'
        },
        {
          title: 'Placér den',
          text: 'Tryk på Tilføj widget, og træk den derhen, hvor du vil have den. Den holder sig selv opdateret.'
        }
      ],
      sections: [
        {
          title: 'Næste: det, der trækkes først',
          body: [
            'Den lille widget samler alt, der forfalder på den næste betalingsdag, med beløbet. Den mellemstore viser de tre næste betalinger med navne og priser.'
          ]
        },
        {
          title: 'Denne måned: sådan går måneden',
          body: [
            'Denne måned viser, hvor meget af månedens udgifter der allerede er trukket, og hvad næste måned ser ud til at koste.'
          ],
          bullets: [
            'Lys, mørk og tonet hjemmeskærm',
            'Beløb i din basisvaluta',
            'Også på iPad og på skrivebordet på Mac'
          ]
        }
      ],
      limits:
        'Der er endnu ingen widgets til låseskærmen, og widgets er til at se på, ikke til at redigere i: Ændringer laver du i appen.',
      faq: [
        {
          q: 'Hvad viser Recurreds widgets?',
          a: 'Næste viser de betalinger, der snart trækkes, med beløb. Denne måned viser, hvor meget der er betalt i denne måned, og en prognose for næste måned.'
        },
        {
          q: 'Hvilke størrelser findes der?',
          a: 'Næste findes i lille og mellemstor, Denne måned i mellemstor.'
        },
        {
          q: 'Findes der widgets til låseskærmen?',
          a: 'Ikke endnu. Begge widgets er til hjemmeskærmen på iPhone og iPad og til skrivebordet på Mac.'
        },
        {
          q: 'Koster widgets ekstra?',
          a: 'Nej, de følger med den gratis download.'
        }
      ]
    },
    'iphone-duo': {
      metaTitle: 'Abonnementsoversigt til iPhone Duo | Recurred',
      metaDescription:
        'Recurred er bygget til iPhone Duo med sit eget layout, foldet og åben: hele den ydre skærm og to kolonner, der deles ved folden. Gratis i App Store.',
      name: 'iPhone Duo',
      h1: 'En abonnementsoversigt lavet til iPhone Duo',
      intro:
        'De fleste apps bliver bare strakt ud på iPhone Duo. Recurred har et layout til hver stilling: hele den ydre skærm, når den er foldet, og to kolonner, der mødes præcis ved hængslet, når du åbner den.',
      card: 'Eget layout, både foldet og åben, med kolonner, der deles ved folden.',
      alts: [
        'Recurred på en åben iPhone Duo med måneden og kommende betalinger i to kolonner',
        'Recurred på en foldet iPhone Duo, der bruger hele den ydre skærm',
        'Betalingskalender, der viser, hvilken dag hvert abonnement trækkes'
      ],
      steps: [
        {
          title: 'Brug den foldet',
          text: 'Den ydre skærm får hele appen ved siden af systemkolonnen, med værktøjslinjen langs kanten.'
        },
        {
          title: 'Fold ud for mere',
          text: 'Hjem, Analyse og detaljerne for et abonnement deles i to kolonner, der mødes præcis ved folden.'
        },
        {
          title: 'Vend den, som du vil',
          text: 'Stående eller liggende, fra venstre mod højre eller fra højre mod venstre: Hver stilling har sit eget layout.'
        }
      ],
      sections: [
        {
          title: 'To kolonner, delt ved hængslet',
          body: [
            'Når den er åben, viser Recurred din måned ved siden af det, der snart skal betales, og din liste ved siden af detaljerne. Intet ligger hen over folden, så begge halvdele er lette at læse.'
          ]
        },
        {
          title: 'Foldet, uden spildt plads',
          body: [
            'Den ydre skærm er smal og høj med systemkolonnen ned langs den ene side. Recurred lægger sig uden om den, så knapper og beløb holder sig fri af uret og kameraet.'
          ]
        },
        {
          title: 'Samme liste på alle dine enheder',
          body: [
            'Alt, hvad du tilføjer på iPhone Duo, er også på din iPad og Mac via din egen iCloud.'
          ]
        }
      ],
      limits:
        'Layoutet til iPhone Duo kræver den iOS-version, telefonen leveres med. På andre iPhones bruger Recurred sit almindelige iPhone-layout.',
      faq: [
        {
          q: 'Er Recurred optimeret til iPhone Duo?',
          a: 'Ja. Den har sit eget layout til både den foldede ydre skærm og den åbne indre skærm, med to kolonner, der deles ved folden.'
        },
        {
          q: 'Hvad ændrer sig, når jeg folder den ud?',
          a: 'Hjem, Analyse og detaljerne for et abonnement breder sig ud i to kolonner, én på hver side af hængslet, så du ser mere på én gang.'
        },
        {
          q: 'Synkroniseres mine data mellem iPhone Duo og mine andre enheder?',
          a: 'Ja, via din egen private iCloud, og du skal ikke oprette en konto.'
        },
        {
          q: 'Er den gratis på iPhone Duo?',
          a: 'Ja. Det er den samme gratis download som på alle andre iPhones, iPads og Mac-computere.'
        }
      ]
    },
    'mac-ipad': {
      metaTitle: 'Abonnementsoversigt til Mac, iPad og iPhone | Recurred',
      metaDescription:
        'En native app til Mac, iPad, iPhone og iPhone Duo, synkroniseret via din egen iCloud. Én gratis download, ingen konto og ingen bankforbindelse.',
      name: 'Mac og iPad',
      h1: 'Én abonnementsoversigt til din Mac, iPad og iPhone',
      intro:
        'Recurred er en native app på hver enhed, ikke en telefonapp, der er strakt ud. Tilføj et abonnement på din iPhone, så ligger det allerede på din Mac og iPad via din egen iCloud.',
      card: 'En native app på Mac, iPad, iPhone og iPhone Duo, synkroniseret via iCloud.',
      alts: [
        'Recurred som native Mac-app med måneden, kommende betalinger og alle abonnementer',
        'Recurred på iPad med oversigten og abonnementerne side om side',
        'Recurred på en åben iPhone Duo med to kolonner'
      ],
      steps: [
        {
          title: 'Hent den én gang',
          text: 'Én app i App Store dækker iPhone, iPad og Mac, og den er gratis.'
        },
        {
          title: 'Slå iCloud-synkronisering til',
          text: 'På hver enhed, hvor du er logget ind med den samme Apple-konto. Du skal ikke have en Recurred-konto.'
        },
        {
          title: 'Brug den, der er lige ved hånden',
          text: 'Ændringer på én enhed dukker op på de andre.'
        }
      ],
      sections: [
        {
          title: 'En rigtig Mac-app',
          body: [
            'På macOS 15 eller nyere kører Recurred som en native Mac-app i et vindue, du kan ændre størrelsen på, med dine totaler, din kalender og din liste fordelt over skærmen. Widgets til skrivebordet følger med.'
          ]
        },
        {
          title: 'Plads til mere på iPad',
          body: [
            'På iPad står oversigten, de kommende betalinger og abonnementerne side om side, og detaljerne for et abonnement åbnes ved siden af listen.'
          ],
          bullets: [
            'iPadOS 18 eller nyere',
            'Samme liste og indstillinger via iCloud'
          ]
        },
        {
          title: 'Og på iPhone Duo',
          body: [
            'Foldet eller åben får iPhone Duo sit eget layout med to kolonner, der deles ved folden.'
          ]
        }
      ],
      limits:
        'Synkronisering kræver iCloud på hver enhed med den samme Apple-konto. Der findes ingen version til Android eller Windows og ingen webversion.',
      faq: [
        {
          q: 'Findes der en rigtig Mac-app?',
          a: 'Ja. Recurred er en native Mac-app til macOS 15 eller nyere, ikke en iPad-app, der kører på Mac.'
        },
        {
          q: 'Virker iCloud-synkronisering mellem iPhone, iPad og Mac?',
          a: 'Ja. Slå synkronisering til på hver enhed med den samme Apple-konto, så synkroniseres din liste via din private iCloud.'
        },
        {
          q: 'Skal jeg købe den igen til hver enhed?',
          a: 'Nej. Det er én gratis download fra App Store til iPhone, iPad og Mac.'
        },
        {
          q: 'Findes der en version til Android eller Windows?',
          a: 'Nej. Recurred er kun bygget til Apple-enheder, så den kan være helt native på hver af dem.'
        }
      ]
    }
  }
} satisfies FeaturesCopy
