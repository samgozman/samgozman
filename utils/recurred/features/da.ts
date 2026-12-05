import type { FeaturesCopy } from './types'

export default {
  hub: {
    metaTitle: 'Recurreds funktioner: styr på abonnementer og regninger',
    metaDescription:
      'Betalingskalender, påmindelser om prøveperioder, forfaldne regninger, valutaer, widgets og Optimizer. iPhone, iPad, Mac og iPhone Duo. Intet bank-login.',
    h1: 'Alt, hvad Recurred kan, én funktion ad gangen',
    intro:
      'Recurred samler dine abonnementer og regninger i én privat liste, minder dig om dem, før pengene trækkes, og viser, hvad der er værd at opsige. Vælg en funktion for at se, hvordan den virker.',
    faq: [
      {
        q: 'Er Recurred gratis?',
        a: 'Ja. Recurred er gratis at hente og uden reklamer, og du skal ikke have et abonnement for at holde styr på dine abonnementer.'
      },
      {
        q: 'Skal Recurred bruge mit bank-login?',
        a: 'Nej. Du tilføjer selv det, du betaler for: med en sætning, fra en liste over populære tjenester eller fra en CSV-fil. Der er ingen bankforbindelse og ingen konto at oprette.'
      },
      {
        q: 'Hvilke enheder fungerer den på?',
        a: 'iPhone med iOS 18 eller nyere, iPhone Duo foldet eller åben, iPad med iPadOS 18 eller nyere og Mac med macOS 15 eller nyere. Én download dækker dem alle, og de holdes synkroniseret via din iCloud.'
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
    ctaTitle: 'Prøv den på dine egne abonnementer.'
  },
  pages: {
    'free-trial-reminders': {
      metaTitle: 'Påmindelse om gratis prøveperiode på iPhone | Recurred',
      metaDescription:
        'Få besked, før en gratis prøveperiode går over til betaling, og se den første betaling i kalenderen. Ingen konto, intet bank-login. Gratis i App Store.',
      name: 'Påmindelser om prøveperioder',
      h1: 'Påmindelser om gratis prøveperioder, før den første betaling trækkes',
      intro:
        'Tilføj en gratis prøveperiode med den dato, hvor den slutter, så minder Recurred dig om den, før den bliver til et betalt abonnement. Du beslutter i god tid, om du vil beholde den, og den første betaling står i kalenderen uanset hvad.',
      card: 'En påmindelse, før en prøveperiode bliver til en betaling, lige så tidligt du vil.',
      alts: [
        'Et abonnement tilføjes i Recurred med populære tjenester at vælge imellem',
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
          text: 'Opsig hos tjenesten, før pengene trækkes, eller behold den, og lad Recurred følge den som et betalt abonnement fra da af.'
        }
      ],
      sections: [
        {
          title: 'Derfor er en app bedre end en alarm i kalenderen',
          body: [
            'En påmindelse i Kalender eller Påmindelser findes kun, hvis du husker at oprette den, og den ved intet om prisen. Prøveperioder, du har startet på en hjemmeside, i et fitnesscenter eller i en anden butik, dukker slet ikke op i indstillingerne på din iPhone.',
            'I Recurred står prøveperioden ved siden af alt andet, du betaler for, med slutdatoen, prisen bagefter og en påmindelse på det tidspunkt af dagen, du vælger.'
          ],
          bullets: [
            'Viser hver prøveperiode som “Prøveperioden slutter i morgen” eller “om 3 dage”, så den springer i øjnene',
            'Viser den første betaling efter prøveperioden i betalingskalenderen',
            'Fungerer til prøveperioder fra App Store og til alle andre tjenester'
          ]
        },
        {
          title: 'Den første betaling står allerede i kalenderen',
          body: [
            'En prøveperiode, der bliver til et betalt abonnement, begynder at trække penge den dag, den slutter. Den betaling vises i betalingskalenderen og i månedens total, så du ser den komme, før den rammer.'
          ]
        },
        {
          title: 'Også på hjemmeskærmen',
          body: [
            'Widgetten Næste viser de betalinger, der snart trækkes, uden at du åbner appen, også den første betaling efter en prøveperiode.'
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
          a: 'Ja, når du har slået påmindelsen til for et abonnement. Du vælger, hvor mange dage før, og ét tidspunkt på dagen for alle påmindelser i Indstillinger.'
        },
        {
          q: 'Hvad sker der i Recurred, når prøveperioden slutter?',
          a: 'En prøveperiode, der er tilføjet som en del af et abonnement, bliver til det betalte abonnement og fornyes fortsat på din liste, indtil du afslutter det. En selvstændig prøveperiode slutter bare.'
        }
      ]
    },
    'payment-calendar': {
      metaTitle: 'Betalingskalender for abonnementer på iPhone | Recurred',
      metaDescription:
        'Alle fornyelser og regninger i én kalender med månedens total i din valuta. Se måneder frem, tilføj widgets, synkronisér via iCloud. Intet bank-login.',
      name: 'Betalingskalender',
      h1: 'En betalingskalender til alle dine abonnementer og regninger',
      intro:
        'Recurred sætter hver betaling på den dag, den trækkes, med månedens total, det, der stadig er på vej, og det, der er forfaldent, omregnet til din valuta. Bladr frem for at se, hvilke måneder der bliver dyre.',
      card: 'Hver betaling på sin dag, med månedens total og månederne forude.',
      alts: [
        'Betalingskalender med hvert abonnements ikon på den dag, det trækkes',
        'Widgetten Denne måned, der viser, hvor meget af måneden der er betalt',
        'Recurred på Mac med måneden og alle abonnementer i ét vindue'
      ],
      steps: [
        {
          title: 'Tilføj det, du betaler',
          text: 'Abonnementer, husleje, el og vand og forsikringer, hver med sin pris, sit betalingsinterval og sin næste dato.'
        },
        {
          title: 'Åbn kalenderen',
          text: 'Hver dag viser ikonerne for det, der trækkes den dag, og øverst ser du månedens total samt de kommende og forfaldne beløb.'
        },
        {
          title: 'Kig fremad',
          text: 'Bladr til en hvilken som helst måned op til to år frem for at se, hvornår årlige abonnementer og regninger hober sig op.'
        }
      ],
      sections: [
        {
          title: 'Se de dyre måneder komme',
          body: [
            'Årlige abonnementer er nemme at glemme, indtil tre af dem lander i samme uge. I kalenderen står de på deres rigtige dage, måneder i forvejen, ved siden af alle de månedlige betalinger.'
          ],
          bullets: [
            'Månedlige, årlige, ugentlige og tilpassede betalingsintervaller',
            'Regninger, du betaler manuelt, med de forfaldne markeret',
            'Beløb i hvert abonnements egen valuta, totaler i din'
          ]
        },
        {
          title: 'Måneden på et øjeblik, uden at åbne appen',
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
          q: 'Kan jeg se alle mine abonnementers fornyelser i én kalender?',
          a: 'Ja. Hvert abonnement og hver regning vises på den dag, det trækkes, og øverst i måneden ser du totalen, det, der stadig mangler, og alt forfaldent.'
        },
        {
          q: 'Kommer regninger som husleje også med i kalenderen?',
          a: 'Ja. Angiv, at du betaler en regning manuelt, så vises den i kalenderen ligesom dine abonnementer, og den markeres, hvis dagen går, uden at den er betalt.'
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
        'Husleje, el og andre regninger ved siden af dine abonnementer. Få påmindelser, se det forfaldne, og registrér det reelle beløb. Intet bank-login.',
      name: 'Påmindelser om regninger',
      h1: 'Regningspåmindelser, der ved, når du ikke har betalt',
      intro:
        'Ikke alle regninger trækkes automatisk. Angiv, at du betaler husleje, el eller en faktura manuelt, så minder Recurred dig om den, før den forfalder, siger til, når dagen er gået, uden at den er betalt, og registrerer, hvad du faktisk betalte.',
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
          text: 'Når du markerer den som betalt, indtaster du det reelle beløb, hvis det har ændret sig. Recurred gemmer det i regningens prishistorik.'
        }
      ],
      sections: [
        {
          title: 'Forfalden er en status, ikke et gæt',
          body: [
            'En glemt regning forsvinder ikke bare i stilhed. Hver ubetalt betaling bliver på listen over forfaldne, indtil du markerer den som betalt, og Recurred giver dig et skub dagen efter forfaldsdagen.'
          ]
        },
        {
          title: 'Regninger, der svinger fra måned til måned',
          body: [
            'El og vand koster sjældent det samme to gange. Registrér det reelle beløb, når du betaler, så følger dine totaler og din historik det, du faktisk har brugt, i stedet for et skøn.'
          ],
          bullets: [
            'Én liste til abonnementer og regninger',
            'En påmindelse, før hver regning forfalder, så tidligt du vil',
            'Alle beløb omregnet til én total i din valuta'
          ]
        },
        {
          title: 'Det, der forfalder, på din hjemmeskærm',
          body: [
            'Widgetten Næste viser de næste betalinger og deres beløb, også regninger, uden at du åbner appen.'
          ]
        }
      ],
      limits:
        'Recurred betaler ikke regninger og forbinder sig ikke til din bank eller dine forsyningsselskaber. Den minder dig om dem og fører regnskabet, og du betaler regningen der, hvor du plejer.',
      faq: [
        {
          q: 'Kan jeg holde styr på regninger, der svinger fra måned til måned, f.eks. el?',
          a: 'Ja. Når du markerer regningen som betalt, indtaster du, hvad den faktisk kostede. Recurred gemmer beløbet for den måned og holder dine totaler præcise.'
        },
        {
          q: 'Hvad sker der, hvis jeg glemmer en regning?',
          a: 'Den bliver på listen over forfaldne, indtil du markerer den som betalt, og Recurred giver dig et skub dagen efter forfaldsdagen.'
        },
        {
          q: 'Skal jeg forbinde min bank for at holde styr på regninger?',
          a: 'Nej. Recurred forbinder sig aldrig til din bank. Du tilføjer hver regning én gang og bekræfter selv betalingerne.'
        },
        {
          q: 'Kan den minde mig om huslejen?',
          a: 'Ja. Tilføj Husleje med forfaldsdagen, slå påmindelsen til, og vælg, hvor mange dage før du vil have den.'
        }
      ]
    },
    'no-bank-login': {
      metaTitle: 'Abonnementsoversigt uden bank-login og konto | Recurred',
      metaDescription:
        'Styr på abonnementer uden bankforbindelse og uden konto. Dine data bliver på din enhed og i din iCloud. Tilføj med en sætning, et tryk eller en CSV-fil.',
      name: 'Intet bank-login',
      h1: 'En abonnementsoversigt, der aldrig beder om adgang til din bank',
      intro:
        'Recurred har ingen bankforbindelse og ingen konto. Dine abonnementer bliver på din enhed og i din egen iCloud, og de bliver aldrig sendt til os. Alligevel tager det minutter at tilføje dem, ikke en hel aften.',
      card: 'Ingen bankforbindelse, ingen konto, og din liste forlader aldrig dine enheder og din iCloud.',
      alts: [
        'Abonnementer, som Recurred har udfyldt ud fra en sætning, der beskriver dem',
        'Et abonnement tilføjes i Recurred med populære tjenester at vælge imellem',
        'Recurred på iPad med oversigten og abonnementerne side om side'
      ],
      steps: [
        {
          title: 'Beskriv, hvad du betaler',
          text: 'Skriv eller indtal det med dine egne ord, f.eks. “Netflix 129 kr. om måneden, fitness 299 kr. den 1.”. Apple Intelligence udfylder detaljerne på din enhed.'
        },
        {
          title: 'Eller vælg og importér',
          text: 'Vælg blandt 1.329 indbyggede tjenester, søg efter enhver virksomhed, og brug dens rigtige logo, eller importér en CSV-fil.'
        },
        {
          title: 'Synkronisér privat',
          text: 'Slå iCloud-synkronisering til, så vises din liste på dine andre enheder via din egen private iCloud.'
        }
      ],
      sections: [
        {
          title: 'Hvad en bankforbindelse koster dig',
          body: [
            'Apps med bankforbindelse finder abonnementer ved at læse dine transaktioner, og det betyder, at en tredjepart får adgang til dine konti. Recurred går den anden vej: du fortæller én gang, hvad du betaler, og intet om din økonomi forlader nogensinde dine hænder.',
            'Der er én ærlig ulempe: Recurred kan ikke finde et abonnement, du har glemt. Et hurtigt kig på din iPhone under Indstillinger, dit navn og Abonnementer, og på sidste måneds kontoudtog fanger de fleste.'
          ]
        },
        {
          title: 'Her ligger dine data',
          body: [
            'Alt, hvad du tilføjer, gemmes på din enhed. Med iCloud-synkronisering slået til synkroniseres det via din egen private iCloud mellem din iPhone, iPad og Mac. Der er ingen Recurred-konto og ingen Recurred-server, der opbevarer din liste.'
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
          a: 'Nej. Uden adgang til banken kan den ikke det. Men det går hurtigt at tilføje dem, når du beskriver dem i én sætning, vælger fra den indbyggede liste eller importerer en CSV-fil.'
        },
        {
          q: 'Hvor gemmes mine data, og skal jeg have en konto for at synkronisere?',
          a: 'På din enhed og i din egen private iCloud, hvis du slår synkronisering til. Du skal ikke have en konto, og dine abonnementer bliver aldrig sendt til os.'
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
        'Registrér i en uge til et par måneder, hvor ofte du bruger hver tjeneste. Optimizer viser, hvad du kan opsige, og hvad du sparer om året. Intet bank-login.',
      name: 'Optimizer',
      h1: 'Find de abonnementer, du kan opsige, og se, hvad du sparer',
      intro:
        'Alle siger, at du skal opsige det, du ikke bruger, men ingen siger, hvordan du finder ud af det. Med Optimizer registrerer du dit reelle forbrug i en fast periode. Så sorterer den dine abonnementer efter det og viser, hvad du sparer om året ved at skære resten fra.',
      card: 'Registrér dit reelle forbrug i et stykke tid, og se, hvad du kan skære fra, og hvad du sparer om året.',
      alts: [
        'Optimizer-oversigt med den årlige besparelse fra opsagte abonnementer',
        'Søjler med månedlige udgifter og årsoversigten i Recurred'
      ],
      steps: [
        {
          title: 'Vælg abonnementer og en periode',
          text: 'Vælg, hvad du vil gennemgå, og følg det i 1 eller 2 uger, 1, 3 eller 6 måneder eller et år.'
        },
        {
          title: 'Registrér de dage, du bruger dem',
          text: 'Tryk på I dag, eller tryk på dage i kalenderen. Vil du have det, kan du få en daglig eller ugentlig påmindelse om at registrere.'
        },
        {
          title: 'Se resultatet',
          text: 'Hver tjeneste vurderes efter, hvor ofte du brugte den. Dem, du knap eller aldrig brugte, er dem, du skal skære fra.'
        },
        {
          title: 'Skær fra, og gem rapporten',
          text: 'Markér, hvad du opsiger, for at se den årlige besparelse, og gem rapporten, så du kan se tilbage på den.'
        }
      ],
      sections: [
        {
          title: 'Bygget på det, du gjorde, ikke det, du husker',
          body: [
            'En måned senere tror de fleste, at de bruger en tjeneste mere, end de gør. Når du registrerer dagene, efterhånden som de går, har du noget at beslutte ud fra, og Optimizer klarer sorteringen.'
          ],
          bullets: [
            'Ofte, af og til eller sjældent brugt, på et øjeblik',
            'Abonnementer, du aldrig åbnede, vises først',
            'Besparelsen vist pr. år i din valuta'
          ]
        },
        {
          title: 'Se forskellen i din årlige total',
          body: [
            'Når du afslutter et abonnement, falder dine månedlige søjler og årlige totaler i Analyse med det, så besparelsen kan ses og ikke bare loves.'
          ]
        }
      ],
      limits:
        'Recurred holder ikke øje med, hvordan du bruger dine apps, og opsiger ikke noget for dig. Du registrerer selv dit forbrug og opsiger hos hver tjeneste.',
      faq: [
        {
          q: 'Hvordan ved jeg, hvilke abonnementer jeg ikke bruger?',
          a: 'Følg dem i en fast periode i Optimizer, og registrér hver dag, du bruger dem. Til sidst viser den, hvilke du knap har rørt.'
        },
        {
          q: 'Kan Recurred opsige abonnementer for mig?',
          a: 'Nej. Den viser, hvad du kan opsige, og hvad du ville spare. Du opsiger hos selve tjenesten og markerer derefter abonnementet som afsluttet i Recurred.'
        },
        {
          q: 'Hvor længe skal jeg registrere, før jeg beslutter mig?',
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
        'Giv hvert abonnement sin egen valuta, og se én total i din. 160 valutaer, opdaterede kurser og 24 sprog. Intet bank-login, og den virker i alle lande.',
      name: 'Alle valutaer',
      h1: 'Hold styr på abonnementer i alle valutaer, og se én total',
      intro:
        'Betaler du for én tjeneste i dollars, en anden i euro og huslejen i kroner? Recurred holder hvert abonnement i den valuta, du betaler i, og lægger det hele sammen i din egen.',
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
          text: 'Vælg dets valuta blandt 160, så prisen svarer præcis til dit kontoudtog.'
        },
        {
          title: 'Se én samlet total',
          text: 'Totaler for måned og år, kalenderen og Optimizers besparelser vises alle i din basisvaluta.'
        }
      ],
      sections: [
        {
          title: 'Kurser, der holdes opdaterede, også offline',
          body: [
            'Når valutakurserne er en dag gamle, henter Recurred nye fra en tjeneste, som udvikleren selv driver. Uden forbindelse bruger den de seneste kurser, den har, og siger til, hvis de bliver forældede.'
          ],
          bullets: [
            'En fordeling af, hvad du betaler i hver valuta',
            'Fungerer ens i alle lande, uden bankforbindelse',
            'Selve Recurred taler 24 sprog'
          ]
        },
        {
          title: 'Lavet til dem, der lever på tværs af grænser',
          body: [
            'Expats, studerende i udlandet og alle, der betaler for tjenester i to lande, får ét ærligt tal i stedet for at regne om i hovedet hver gang.'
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
          a: 'Fra en kurstjeneste, som Recurreds udvikler driver. De opdateres, når de er en dag gamle, og der hentes kun kurser: intet om dig bliver sendt.'
        },
        {
          q: 'Hvor mange valutaer understøttes?',
          a: 'I alt 160, fra amerikanske dollar og euro til ukrainske hryvnia og indiske rupier.'
        },
        {
          q: 'Virker den i Danmark?',
          a: 'Ja. Den kræver ingen bankforbindelse, så den fungerer ens i alle lande og på 24 sprog.'
        }
      ]
    },
    widgets: {
      metaTitle: 'Abonnementswidgets til iPhone: Næste og Denne måned',
      metaDescription:
        'Se dine næste betalinger og månedens udgifter på hjemmeskærmen. Hvad widgettene Næste og Denne måned viser, deres størrelser, og hvordan du tilføjer dem.',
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
          title: 'Hold en finger på hjemmeskærmen',
          text: 'Vent, til apps begynder at vrikke, og tryk derefter på Rediger og Tilføj widget.'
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
        'Der er endnu ingen widgets til låseskærmen, og widgets er til at se på, ikke til at redigere i: ændringer laver du i appen.',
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
          q: 'Er widgettene gratis?',
          a: 'Ja, de følger med den gratis download.'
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
          text: 'Den ydre skærm får hele appen, lagt ud ved siden af systemkolonnen, med værktøjslinjen langs siden.'
        },
        {
          title: 'Fold ud for mere',
          text: 'Hjem, Analyse og detaljerne for et abonnement deles i to kolonner, der mødes præcis ved folden.'
        },
        {
          title: 'Vend den, som du vil',
          text: 'Stående eller liggende, fra venstre mod højre eller fra højre mod venstre: hver stilling har sit eget layout.'
        }
      ],
      sections: [
        {
          title: 'To kolonner, delt ved hængslet',
          body: [
            'Når den er åben, viser Recurred din måned ved siden af det, der forfalder som det næste, og din liste ved siden af detaljerne. Intet ligger hen over folden, så ingen af halvdelene er besværlige at læse.'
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
        'Layoutene til iPhone Duo kræver den iOS-version, iPhone Duo leveres med. På andre iPhones bruger Recurred sit almindelige iPhone-layout.',
      faq: [
        {
          q: 'Er Recurred optimeret til iPhone Duo?',
          a: 'Ja. Den har egne layouts til den foldede ydre skærm og den åbne indre skærm, med to kolonner, der deles ved folden.'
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
        'En native Mac-app plus iPad, iPhone og iPhone Duo, synkroniseret via din egen iCloud. Én gratis download, ingen konto at oprette, ingen bank at forbinde.',
      name: 'Mac og iPad',
      h1: 'Én abonnementsoversigt til din Mac, iPad og iPhone',
      intro:
        'Recurred er en native app på hver enhed, ikke en telefonapp, der er strakt ud. Tilføj et abonnement på din iPhone, så er det allerede på din Mac og iPad via din egen iCloud.',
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
          text: 'Ændringer på én enhed vises på de andre.'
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
            'Fungerer i Split View og i vinduer i Stage Manager',
            'Samme liste og indstillinger via iCloud'
          ]
        },
        {
          title: 'Og på iPhone Duo',
          body: [
            'Foldet eller åben får iPhone Duo sine egne layouts med to kolonner, der deles ved folden.'
          ]
        }
      ],
      limits:
        'Synkronisering kræver iCloud på hver enhed med den samme Apple-konto. Der findes ingen version til Android, Windows eller nettet.',
      faq: [
        {
          q: 'Findes der en rigtig Mac-app?',
          a: 'Ja. Recurred er en native Mac-app til macOS 15 eller nyere, ikke en iPad-app, der kører på Mac.'
        },
        {
          q: 'Virker iCloud-synkronisering mellem iPhone, iPad og Mac?',
          a: 'Ja. Slå synkronisering til på hver enhed med den samme Apple-konto, så holdes din liste synkroniseret via din private iCloud.'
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
