import type { FeaturesCopy } from './types'

export default {
  hub: {
    metaTitle: 'Abonnementer og regninger på iPhone: funksjoner i Recurred',
    metaDescription:
      'Betalingskalender, varsel om prøveperioder, forfalte regninger, alle valutaer, widgeter og Optimizer. For iPhone, iPad, Mac og iPhone Duo. Uten bankpålogging.',
    h1: 'Alt Recurred kan, funksjon for funksjon',
    intro:
      'Recurred samler abonnementene og regningene dine i én privat liste, minner deg på dem før pengene trekkes, og viser hva som er verdt å si opp. Velg en funksjon for å se hvordan den fungerer.',
    faq: [
      {
        q: 'Er Recurred gratis?',
        a: 'Ja. Recurred er gratis å laste ned, uten reklame, og du trenger ikke abonnement for å holde styr på abonnementene dine.'
      },
      {
        q: 'Må jeg logge inn med banken for å bruke Recurred?',
        a: 'Nei. Du legger selv inn det du betaler for: med en setning, fra en liste over populære tjenester eller fra en CSV-fil. Det er ingen bankkobling og ingen konto å opprette.'
      },
      {
        q: 'Hvilke enheter fungerer den på?',
        a: 'iPhone med iOS 18 eller nyere, iPhone Duo lukket eller åpen, iPad med iPadOS 18 eller nyere og Mac med macOS 15 eller nyere. Én nedlasting gjelder for alle, synkronisert via din egen iCloud.'
      },
      {
        q: 'Hvilke språk finnes Recurred på?',
        a: 'Recurred er oversatt til 24 språk og fungerer med 160 valutaer.'
      }
    ]
  },
  ui: {
    features: 'Funksjoner',
    howItWorks: 'Slik fungerer det',
    limitsTitle: 'Dette gjør ikke Recurred',
    faqTitle: 'Spørsmål og svar.',
    related: 'Relaterte funksjoner',
    allFeatures: 'Se alle funksjonene',
    learnMore: 'Les mer',
    ctaTitle: 'Prøv med dine egne abonnementer.'
  },
  pages: {
    'free-trial-reminders': {
      metaTitle: 'Påminnelse om gratis prøveperiode på iPhone | Recurred',
      metaDescription:
        'Få beskjed før en gratis prøveperiode går over til betaling, og se det første trekket i kalenderen. Uten konto og bankpålogging. Gratis i App Store.',
      name: 'Påminnelse om prøveperioder',
      h1: 'Påminnelse før gratis prøveperioder går over til betaling',
      intro:
        'Legg inn en gratis prøveperiode med datoen den slutter, så minner Recurred deg på den før den går over til et betalt abonnement. Du rekker å bestemme deg, og det første trekket står i kalenderen uansett.',
      card: 'En påminnelse før prøveperioden går over til betaling, så tidlig du vil.',
      alts: [
        'Skjermen for å legge til abonnementer i Recurred, med populære tjenester å velge blant',
        'Betalingskalender som viser hvilken dag hvert abonnement trekkes',
        'Widgeten Neste med de kommende betalingene og prisene deres'
      ],
      steps: [
        {
          title: 'Legg inn prøveperioden',
          text: 'Velg tjenesten, eller skriv inn navnet, og legg inn datoen prøveperioden slutter og hva den koster etterpå.'
        },
        {
          title: 'Velg når du vil få beskjed',
          text: 'Slå på påminnelsen og velg samme dag eller 1, 2, 3, 7, 14, 30 eller 90 dager før.'
        },
        {
          title: 'Bestem deg i tide',
          text: 'Si opp hos tjenesten før pengene trekkes, eller behold den og la Recurred følge den som et betalt abonnement fra da av.'
        }
      ],
      sections: [
        {
          title: 'Hvorfor en påminnelsesapp er bedre enn en kalenderalarm',
          body: [
            'Et varsel i Kalender eller Påminnelser finnes bare hvis du husker å lage det, og det vet ingenting om prisen. Prøveperioder du startet på en nettside, på et treningssenter eller i en annen butikk, dukker aldri opp i innstillingene på iPhonen din.',
            'I Recurred ligger prøveperioden sammen med alt annet du betaler for, med sluttdato, prisen som følger, og en påminnelse på klokkeslettet du velger.'
          ],
          bullets: [
            'Viser hver prøveperiode som «Prøveperioden slutter i morgen» eller «om 3 dager», så den skiller seg ut',
            'Viser det første trekket etter prøveperioden i betalingskalenderen',
            'Fungerer for prøveperioder i App Store og for alle andre tjenester'
          ]
        },
        {
          title: 'Det første trekket står allerede i kalenderen',
          body: [
            'Når en prøveperiode går over til et betalt abonnement, kommer det første trekket den dagen prøveperioden slutter. Trekket vises i betalingskalenderen og i månedssummen, så du ser det komme i god tid.'
          ]
        },
        {
          title: 'Også på Hjem-skjermen',
          body: [
            'Widgeten Neste viser betalingene som snart trekkes, også det første trekket etter en prøveperiode, uten at du trenger å åpne appen.'
          ]
        }
      ],
      limits:
        'Recurred finner ikke prøveperiodene dine for deg og sier dem ikke opp. Appen har ingen tilgang til kontoene dine, så du legger inn hver prøveperiode selv og sier den opp hos tjenesten.',
      faq: [
        {
          q: 'Hvor tidlig bør jeg si opp en gratis prøveperiode?',
          a: 'De fleste abonnementer i App Store fornyes med mindre du sier opp minst 24 timer før prøveperioden slutter, og andre tjenester har egne regler. En påminnelse 1 til 3 dager før sluttdatoen gir deg god margin uansett.'
        },
        {
          q: 'Hvor ser jeg når prøveperiodene mine i App Store slutter?',
          a: 'På iPhone åpner du Innstillinger, trykker på navnet ditt og deretter på Abonnementer. I Recurred samler du dem med prøveperioder fra nettsider og andre butikker.'
        },
        {
          q: 'Minner Recurred meg på prøveperioden automatisk?',
          a: 'Ja, når du har slått på påminnelsen for et abonnement. Du velger hvor mange dager før, og ett klokkeslett for alle påminnelser i innstillingene i Recurred.'
        },
        {
          q: 'Hva skjer i Recurred når prøveperioden slutter?',
          a: 'En prøveperiode som er lagt inn som en del av et abonnement, går over til det betalte abonnementet og fornyes i listen din til du avslutter det. En frittstående prøveperiode tar bare slutt.'
        }
      ]
    },
    'payment-calendar': {
      metaTitle: 'Betalingskalender for abonnementer på iPhone og Mac | Recurred',
      metaDescription:
        'Alle fornyelser og regninger i én kalender, med månedssummen i din valuta. Bla frem i månedene, med widgeter og synkronisering via iCloud. Uten bankpålogging.',
      name: 'Betalingskalender',
      h1: 'En betalingskalender for alle abonnementer og regninger',
      intro:
        'Recurred setter hver betaling på dagen den trekkes, med månedens sum, hva som gjenstår og hva som har forfalt, omregnet til din valuta. Sveip fremover for å se hvilke måneder som blir dyre.',
      card: 'Hver betaling på sin dag, med månedens sum og månedene fremover.',
      alts: [
        'Betalingskalender med ikonet til hvert abonnement på dagen det trekkes',
        'Widgeten Denne måneden, som viser hvor mye av måneden som er betalt',
        'Recurred på Mac med måneden og alle abonnementer i ett vindu'
      ],
      steps: [
        {
          title: 'Legg inn det du betaler',
          text: 'Abonnementer, husleie, strøm, forsikring: hver med pris, betalingsintervall og neste dato.'
        },
        {
          title: 'Åpne kalenderen',
          text: 'Hver dag viser ikonene for det som trekkes da, og øverst ser du månedens sum, kommende og forfalte beløp.'
        },
        {
          title: 'Se fremover',
          text: 'Sveip deg inntil to år frem, og se når årsabonnementer og regninger hoper seg opp.'
        }
      ],
      sections: [
        {
          title: 'Se de dyre månedene komme',
          body: [
            'Årsabonnementer er lette å glemme helt til tre av dem trekkes samme uke. I kalenderen står de på sine faktiske dager, måneder i forveien, ved siden av alle månedlige betalinger.'
          ],
          bullets: [
            'Månedlige, årlige, ukentlige og egendefinerte betalingsintervaller',
            'Regninger du betaler selv, med de forfalte markert',
            'Beløp i hvert abonnements egen valuta, summer i din'
          ]
        },
        {
          title: 'Hele måneden med ett blikk, uten å åpne appen',
          body: [
            'Widgeten Denne måneden viser hvor mye som har gått ut så langt i måneden, og hva neste måned ser ut til å koste.'
          ]
        },
        {
          title: 'Samme kalender på alle enheter',
          body: [
            'På iPad og Mac har kalenderen plass ved siden av listen og summene. Alt holdes synkronisert via din egen iCloud.'
          ]
        }
      ],
      limits:
        'Recurred leser ikke konto- eller kortutskriftene dine. Kalenderen viser det du legger inn, så den er bare så komplett som listen din.',
      faq: [
        {
          q: 'Kan jeg se alle abonnementsfornyelsene mine i én kalender?',
          a: 'Ja. Hvert abonnement og hver regning vises på dagen det trekkes, og øverst ser du månedens sum, hva som gjenstår og alt som har forfalt.'
        },
        {
          q: 'Kommer regninger som husleie også med i kalenderen?',
          a: 'Ja. Slå på «Jeg betaler dette selv» for regningen, så vises den i kalenderen som et vanlig abonnement og markeres hvis forfallsdagen passerer uten betaling.'
        },
        {
          q: 'Hvor langt frem kan jeg se?',
          a: 'Inntil to år i begge retninger, én måned om gangen.'
        },
        {
          q: 'Synkroniseres den mellom iPhone og Mac?',
          a: 'Ja, via din egen private iCloud. Det finnes ingen konto å opprette.'
        }
      ]
    },
    'bill-reminders': {
      metaTitle: 'Regningspåminnelser og forfalte regninger på iPhone | Recurred',
      metaDescription:
        'Husleie, strøm og andre regninger ved siden av abonnementene: påminnelser, forfalte regninger og hva hver regning faktisk kostet. Uten bankpålogging.',
      name: 'Regningspåminnelser',
      h1: 'Regningspåminnelser som vet når du ikke har betalt',
      intro:
        'Noen regninger trekkes ikke av seg selv. Merk husleie, strøm eller en faktura som en regning du betaler selv, så minner Recurred deg på den før forfall, sier fra når dagen passerer uten betaling, og fører opp hva du faktisk betalte.',
      card: 'Husleie og strøm ved siden av abonnementene, med forfalte regninger markert.',
      alts: [
        'Forfalte regninger i Recurred som venter på å bli markert som betalt',
        'Hjem i Recurred med kommende betalinger og alle abonnementer',
        'Widgeten Neste med de kommende betalingene og prisene deres'
      ],
      steps: [
        {
          title: 'Legg inn regningen',
          text: 'Velg Husleie, Strøm, Vann eller en annen regning, eller skriv inn din egen, med vanlig beløp og forfallsdato.'
        },
        {
          title: 'Slå på «Jeg betaler dette selv»',
          text: 'Da venter Recurred på at du bekrefter hver betaling, i stedet for å anta at den gikk gjennom.'
        },
        {
          title: 'Bekreft hva du betalte',
          text: 'Når du markerer den som betalt, legger du inn det faktiske beløpet hvis det har endret seg. Recurred lagrer det i prishistorikken til regningen.'
        }
      ],
      sections: [
        {
          title: 'Forfalt til du har betalt',
          body: [
            'En glemt regning forsvinner ikke i det stille. Hver regning som ikke er betalt, blir stående på listen over forfalte til du markerer den som betalt, og Recurred sender en påminnelse dagen etter forfall.'
          ]
        },
        {
          title: 'Regninger som varierer fra måned til måned',
          body: [
            'Strøm og vann koster sjelden det samme to ganger. Før opp det riktige beløpet når du betaler, så viser summene og historikken det du faktisk betalte, ikke et anslag.'
          ],
          bullets: [
            'Én liste for abonnementer og regninger',
            'En påminnelse før hver regning forfaller, så tidlig du vil',
            'Alle beløp regnet om til én sum i din valuta'
          ]
        },
        {
          title: 'Det som forfaller, rett på Hjem-skjermen',
          body: [
            'Widgeten Neste viser de neste betalingene og beløpene, også regninger, uten at du åpner appen.'
          ]
        }
      ],
      limits:
        'Recurred betaler ikke regninger og kobler seg ikke til banken din eller kontoene dine hos strømselskap og andre leverandører. Appen minner deg på og fører oversikten, men selve betalingen gjør du der du pleier.',
      faq: [
        {
          q: 'Kan jeg holde styr på regninger som varierer fra måned til måned, som strøm?',
          a: 'Ja. Når du markerer regningen som betalt, legger du inn hva den faktisk kostet. Recurred lagrer beløpet for den måneden og holder summene dine riktige.'
        },
        {
          q: 'Hva skjer hvis jeg glemmer en regning?',
          a: 'Den blir stående på listen over forfalte til du markerer den som betalt, og Recurred minner deg på den dagen etter forfall.'
        },
        {
          q: 'Må jeg koble til banken for å holde styr på regninger?',
          a: 'Nei. Recurred kobler seg aldri til banken din. Du legger inn hver regning én gang og bekrefter betalingene selv.'
        },
        {
          q: 'Kan den minne meg på husleien?',
          a: 'Ja. Legg til Husleie med forfallsdagen, slå på påminnelsen og velg hvor mange dager før du vil ha den.'
        }
      ]
    },
    'no-bank-login': {
      metaTitle: 'Abonnementsoversikt uten bankpålogging | Recurred',
      metaDescription:
        'Oversikt over abonnementer uten bankkobling og konto. Dataene blir på enheten og i din iCloud. Legg dem inn med en setning, et trykk eller en CSV-fil.',
      name: 'Uten bankpålogging',
      h1: 'Abonnementsoversikt som aldri ber om bankpålogging',
      intro:
        'Recurred har ingen bankkobling og ingen konto. Abonnementene dine blir på enheten og i din egen iCloud, og de blir aldri sendt til oss. Likevel tar det minutter å legge dem inn, ikke en hel kveld.',
      card: 'Ingen bankkobling, ingen konto, og listen holder seg på enhetene dine og i iCloud.',
      alts: [
        'Abonnementer som Recurred har hentet ut av en setning som beskriver dem',
        'Legge til et abonnement i Recurred, med populære tjenester å velge blant',
        'Recurred på iPad med oversikten og abonnementene side om side'
      ],
      steps: [
        {
          title: 'Beskriv det du betaler',
          text: 'Skriv eller dikter det med vanlige ord, for eksempel «Netflix 15,49 i måneden, treningssenter 40 den 1.». Apple Intelligence fyller ut detaljene lokalt på enheten.'
        },
        {
          title: 'Eller velg og importer',
          text: 'Velg blant over 1000 innebygde tjenester, søk opp andre selskaper og få riktig logo, eller importer en CSV-fil.'
        },
        {
          title: 'Synkroniser privat',
          text: 'Slå på iCloud-synkronisering, så dukker listen opp på de andre enhetene dine, via din egen private iCloud.'
        }
      ],
      sections: [
        {
          title: 'Hva en bankkobling ville kostet deg',
          body: [
            'Abonnementsapper med bankkobling finner abonnementer ved å lese transaksjonene dine, og det betyr å gi en tredjepart tilgang til kontoene dine. Recurred går den andre veien: Du forteller appen hva du betaler, én gang, og gir aldri fra deg noen økonomiske opplysninger.',
            'Ulempen er at Recurred ikke kan finne et abonnement du har glemt. Åpne Innstillinger på iPhonen, trykk på navnet ditt og deretter Abonnementer, og se over forrige måneds kontoutskrift. Da finner du de fleste.'
          ]
        },
        {
          title: 'Hvor dataene dine ligger',
          body: [
            'Alt du legger inn, lagres på enheten din. Med iCloud-synkronisering slått på går det via din egen private iCloud mellom iPhone, iPad og Mac. Det finnes ingen Recurred-konto og ingen Recurred-server som lagrer listen din.'
          ],
          bullets: [
            'Ingen reklame og ingen sporing',
            'Anonyme bruksdata bare hvis du sier ja',
            'Søker du på nettet etter en logo, sendes bare navnet du skriver inn, og du kan slå det av'
          ]
        },
        {
          title: 'Større skjermer, samme personvern',
          body: [
            'På iPad og Mac ser du mer av listen og summene på én gang, med samme lokale lagring og samme iCloud-synkronisering.'
          ]
        }
      ],
      limits:
        'Uten banktilgang kan Recurred ikke oppdage abonnementer automatisk eller legge merke til et trekk du ikke har lagt inn. Det er du som styrer listen.',
      faq: [
        {
          q: 'Finnes det en abonnementsoversikt som ikke trenger banktilgang?',
          a: 'Ja. Recurred bygger helt på det du legger inn selv, uten bankkobling og uten konto.'
        },
        {
          q: 'Finner Recurred abonnementene mine automatisk?',
          a: 'Nei. Uten banktilgang kan den ikke det. Med én setning som beskriver dem, den innebygde listen eller en CSV-import går det likevel raskt å legge dem inn.'
        },
        {
          q: 'Hvor lagres dataene mine, og trenger jeg en konto for å synkronisere?',
          a: 'På enheten din, og i din egen private iCloud hvis du slår på synkronisering. Du trenger ingen konto, og abonnementene dine blir aldri sendt til oss.'
        },
        {
          q: 'Kan jeg importere abonnementene mine fra et regneark?',
          a: 'Ja. Importer en CSV med kolonner for navn, pris, valuta, betalingsintervall, startdato og kategori. Recurred kan også gi deg en ferdig ledetekst, så et KI-verktøy kan gjøre om hvilken som helst liste til en slik fil.'
        }
      ]
    },
    optimizer: {
      metaTitle: 'Finn abonnementer du bør si opp: Recurred Optimizer',
      metaDescription:
        'Registrer hvor ofte du bruker hvert abonnement i en uke eller noen måneder. Optimizer viser hva du bør si opp og hva du sparer i året. Uten bankpålogging.',
      name: 'Optimizer',
      h1: 'Finn ut hvilke abonnementer du bør si opp, og hva du sparer',
      intro:
        'Alle sier at du bør si opp det du ikke bruker, men ingen sier hvordan du finner det ut. Med Optimizer registrerer du selv bruken i en fast periode. Så sorteres abonnementene etter bruk, og du ser hva du sparer i året på å kutte resten.',
      card: 'Registrer bruken en stund, og se hva du bør kutte og hva du sparer i året.',
      alts: [
        'Optimizer-oppsummering med den årlige besparelsen fra oppsagte abonnementer',
        'Stolpediagram over månedlige utgifter og årsoversikten i Recurred'
      ],
      steps: [
        {
          title: 'Velg abonnementer og en periode',
          text: 'Velg hva du vil se nærmere på, og hvor lenge: 1 eller 2 uker, 1, 3 eller 6 måneder eller et år.'
        },
        {
          title: 'Registrer dagene du bruker dem',
          text: 'Trykk på I dag, eller velg dager i kalenderen. Vil du ha en daglig eller ukentlig påminnelse om å registrere, kan du slå den på.'
        },
        {
          title: 'Se resultatet',
          text: 'Hver tjeneste vurderes etter hvor ofte du brukte den. De du nesten aldri eller aldri brukte, er de du bør kutte.'
        },
        {
          title: 'Si opp og lagre rapporten',
          text: 'Marker det du sier opp, så ser du hva du sparer i året. Rapporten kan du ta vare på og se tilbake på senere.'
        }
      ],
      sections: [
        {
          title: 'Basert på hva du gjorde, ikke hva du husker',
          body: [
            'En måned senere tror de fleste at de bruker en tjeneste mer enn de gjør. Når du registrerer dagene mens de skjer, har du noe konkret å bestemme ut fra, og Optimizer tar seg av sorteringen.'
          ],
          bullets: [
            'Brukt ofte, av og til eller sjelden, med ett blikk',
            'Abonnementer du aldri åpnet, kommer først',
            'Besparelsen per år, i din valuta'
          ]
        },
        {
          title: 'Se forskjellen i årssummen',
          body: [
            'Når du avslutter et abonnement, synker de månedlige stolpene og årssummene i Analyse tilsvarende, så du ser besparelsen svart på hvitt.'
          ]
        }
      ],
      limits:
        'Recurred følger ikke med på hvordan du bruker apper, og sier ikke opp noe for deg. Du registrerer bruken selv og sier opp hos hver tjeneste.',
      faq: [
        {
          q: 'Hvordan vet jeg hvilke abonnementer jeg ikke bruker?',
          a: 'Legg dem inn i Optimizer for en fast periode, og registrer selv hver dag du bruker dem. Til slutt ser du hvilke du knapt har rørt.'
        },
        {
          q: 'Kan Recurred si opp abonnementer for meg?',
          a: 'Nei. Appen viser hva du bør si opp og hva du ville spart. Selve oppsigelsen gjør du hos tjenesten, og så markerer du abonnementet som avsluttet i Recurred.'
        },
        {
          q: 'Hvor lenge bør jeg registrere bruken før jeg bestemmer meg?',
          a: 'En måned passer for de fleste strømmetjenester og appabonnementer. For et treningssenter eller et årsabonnement gir tre måneder et mer rettferdig bilde.'
        },
        {
          q: 'Registrerer Optimizer bruken på telefonen automatisk?',
          a: 'Nei. Recurred følger aldri med på hva du gjør i andre apper. Du trykker på dagene du brukte hver tjeneste.'
        }
      ]
    },
    'multi-currency': {
      metaTitle: 'Abonnementsoversikt med flere valutaer for iPhone | Recurred',
      metaDescription:
        'Gi hvert abonnement sin egen valuta og se én sum i din. 160 valutaer, oppdaterte kurser, 24 språk. Uten bankpålogging, og fungerer i alle land.',
      name: 'Alle valutaer',
      h1: 'Abonnementer i alle valutaer, samlet i én sum',
      intro:
        'Betaler du én tjeneste i dollar, en annen i euro og husleien i kroner? Recurred fører hvert abonnement i valutaen du betaler i, og legger sammen alt i din.',
      card: 'Hvert abonnement i sin egen valuta, alle summer i din.',
      alts: [
        'Månedlige utgifter, årsoversikten og en fordeling etter valuta',
        'Hjem i Recurred med kommende betalinger og abonnementer'
      ],
      steps: [
        {
          title: 'Velg basisvaluta',
          text: 'Recurred starter med valutaen på enheten din. Du kan endre den når som helst i innstillingene i appen.'
        },
        {
          title: 'Legg inn hvert abonnement i valutaen du betaler i',
          text: 'Velg blant 160 valutaer, så prisen stemmer nøyaktig med kontoutskriften.'
        },
        {
          title: 'Se alt i én sum',
          text: 'Måneds- og årssummer, kalenderen og besparelsene i Optimizer vises alle i basisvalutaen din.'
        }
      ],
      sections: [
        {
          title: 'Oppdaterte kurser, også uten nett',
          body: [
            'Når kursene er en dag gamle, henter Recurred nye fra en tjeneste som utvikleren driver. Uten nett bruker appen de siste kursene den har, og sier fra hvis de blir for gamle.'
          ],
          bullets: [
            'En oversikt over hva du betaler i hver valuta',
            'Fungerer likt i alle land, uten bankkobling',
            'Selve appen finnes på 24 språk'
          ]
        },
        {
          title: 'Laget for et liv på tvers av landegrenser',
          body: [
            'Alle som bor i utlandet, studerer ute eller betaler for tjenester i to land, får én sum å forholde seg til i stedet for å regne om i hodet hver gang.'
          ]
        }
      ],
      limits:
        'Recurred regner bare om for visning og summer. Appen flytter ikke penger og viser ikke gebyrene banken legger på utenlandsbetalinger.',
      faq: [
        {
          q: 'Regnes summen om til min valuta?',
          a: 'Ja. Alle summer, diagrammer og besparelser vises i basisvalutaen din, mens hvert abonnement beholder sin egen.'
        },
        {
          q: 'Hvor kommer valutakursene fra?',
          a: 'Fra en valutakurstjeneste som utvikleren av Recurred driver. Kursene oppdateres når de er en dag gamle, og bare kursene hentes: Ingenting om deg blir sendt.'
        },
        {
          q: 'Hvor mange valutaer støttes?',
          a: '160, fra amerikanske dollar og euro til ukrainske hryvnja og indiske rupi.'
        },
        {
          q: 'Fungerer den utenfor USA?',
          a: 'Ja. Den trenger ingen bankforbindelse, så den fungerer likt i alle land, på 24 språk.'
        }
      ]
    },
    widgets: {
      metaTitle: 'Abonnementswidgeter for iPhone: Neste og Denne måneden',
      metaDescription:
        'Se de neste betalingene og månedens utgifter på Hjem-skjermen. Hva widgetene Neste og Denne måneden viser, størrelsene og hvordan du legger dem til.',
      name: 'Widgeter',
      h1: 'Abonnementswidgeter for Hjem-skjermen',
      intro:
        'Widgetene i Recurred viser hva som snart trekkes og hvordan måneden går, uten at du åpner appen. Neste finnes i liten og middels størrelse, Denne måneden i middels.',
      card: 'De neste betalingene og månedens utgifter, rett på Hjem-skjermen.',
      alts: [
        'Widgeten Neste med de tre neste betalingene og prisene deres',
        'Widgeten Denne måneden, som viser hvor mye som er betalt så langt',
        'Hjem i Recurred med kommende betalinger og abonnementer'
      ],
      steps: [
        {
          title: 'Trykk og hold på Hjem-skjermen',
          text: 'Vent til appene begynner å riste, og trykk på Rediger og deretter Legg til widget.'
        },
        {
          title: 'Søk etter Recurred',
          text: 'Velg Neste eller Denne måneden, og sveip til størrelsen du vil ha.'
        },
        {
          title: 'Plasser den',
          text: 'Trykk på Legg til widget og dra den dit du vil. Den holder seg oppdatert av seg selv.'
        }
      ],
      sections: [
        {
          title: 'Neste: det som trekkes først',
          body: [
            'Den lille widgeten samler alt som forfaller på neste trekkdag, med beløpet. Den middels store viser de tre neste betalingene med navn og pris.'
          ]
        },
        {
          title: 'Denne måneden: slik ligger måneden an',
          body: [
            'Denne måneden viser hvor mye av månedens utgifter som allerede har gått ut, og hva neste måned ser ut til å koste.'
          ],
          bullets: [
            'Lys, mørk og tonet Hjem-skjerm',
            'Beløp i basisvalutaen din',
            'Også på iPad og på skrivebordet på Mac'
          ]
        }
      ],
      limits:
        'Det finnes ingen widgeter for Låst skjerm ennå, og widgetene er til å se på, ikke til å redigere: Endringer gjør du i appen.',
      faq: [
        {
          q: 'Hva viser widgetene i Recurred?',
          a: 'Neste viser betalingene som snart trekkes, med beløp. Denne måneden viser hvor mye som er betalt denne måneden, og et anslag for neste måned.'
        },
        {
          q: 'Hvilke størrelser finnes?',
          a: 'Neste finnes i liten og middels størrelse, Denne måneden i middels.'
        },
        {
          q: 'Finnes det widgeter for Låst skjerm?',
          a: 'Ikke ennå. Begge widgetene er for Hjem-skjermen på iPhone og iPad, og for skrivebordet på Mac.'
        },
        {
          q: 'Er widgetene gratis?',
          a: 'Ja, de følger med den gratis nedlastingen.'
        }
      ]
    },
    'iphone-duo': {
      metaTitle: 'Abonnementsoversikt for iPhone Duo | Recurred',
      metaDescription:
        'Recurred er laget for iPhone Duo, med egne oppsett lukket og åpen: hele ytterskjermen, og to kolonner som deles ved bretten. Gratis i App Store.',
      name: 'iPhone Duo',
      h1: 'En abonnementsoversikt laget for iPhone Duo',
      intro:
        'De fleste apper blir bare strukket ut på iPhone Duo. Recurred har et eget oppsett for hver stilling: hele ytterskjermen når telefonen er lukket, og to kolonner som møtes akkurat ved hengselet når du åpner den.',
      card: 'Eget oppsett lukket og åpen, med kolonner som deles ved bretten.',
      alts: [
        'Recurred på en åpen iPhone Duo med måneden og kommende betalinger i to kolonner',
        'Recurred på en lukket iPhone Duo, over hele ytterskjermen',
        'Betalingskalender som viser hvilken dag hvert abonnement trekkes'
      ],
      steps: [
        {
          title: 'Bruk den lukket',
          text: 'Ytterskjermen får hele appen, lagt ut ved siden av systemkolonnen, med verktøylinjen langs siden.'
        },
        {
          title: 'Brett ut for mer',
          text: 'Hjem, Analyse og detaljene for et abonnement deles i to kolonner som møtes nøyaktig ved bretten.'
        },
        {
          title: 'Snu den som du vil',
          text: 'Stående eller liggende, på språk som leses fra venstre eller fra høyre: Hver stilling har sitt eget oppsett.'
        }
      ],
      sections: [
        {
          title: 'To kolonner, delt ved hengselet',
          body: [
            'Når den er åpen, legger Recurred måneden ved siden av det som forfaller snart, og listen ved siden av detaljene. Ingenting ligger på tvers av bretten, så begge halvdelene er lette å lese.'
          ]
        },
        {
          title: 'Lukket, uten bortkastet plass',
          body: [
            'Ytterskjermen er smal og høy, med systemkolonnen langs den ene siden. Recurred tilpasser oppsettet rundt den, så knapper og beløp holder seg unna klokken og kameraet.'
          ]
        },
        {
          title: 'Samme liste på alle enhetene dine',
          body: [
            'Alt du legger inn på iPhone Duo, finnes også på iPad og Mac, via din egen iCloud.'
          ]
        }
      ],
      limits:
        'Oppsettene for iPhone Duo krever iOS-versjonen iPhone Duo leveres med. På andre iPhone-modeller bruker Recurred det vanlige iPhone-oppsettet.',
      faq: [
        {
          q: 'Er Recurred tilpasset iPhone Duo?',
          a: 'Ja. Appen har egne oppsett for ytterskjermen når telefonen er lukket og innerskjermen når den er åpen, blant annet to kolonner som deles ved bretten.'
        },
        {
          q: 'Hva endrer seg når jeg bretter den ut?',
          a: 'Hjem, Analyse og abonnementsdetaljer brer seg ut i to kolonner, én på hver side av hengselet, så du ser mer på én gang.'
        },
        {
          q: 'Synkroniseres dataene mellom iPhone Duo og de andre enhetene mine?',
          a: 'Ja, via din egen private iCloud, uten noen konto å opprette.'
        },
        {
          q: 'Er den gratis på iPhone Duo?',
          a: 'Ja. Det er den samme gratis nedlastingen som på alle andre iPhone-modeller, iPad og Mac.'
        }
      ]
    },
    'mac-ipad': {
      metaTitle: 'Abonnementsoversikt for Mac, iPad og iPhone | Recurred',
      metaDescription:
        'En ekte Mac-app, i tillegg til iPad, iPhone og iPhone Duo, synkronisert via din egen iCloud. Én gratis nedlasting, ingen konto og ingen bank å koble til.',
      name: 'Mac og iPad',
      h1: 'Én abonnementsoversikt for Mac, iPad og iPhone',
      intro:
        'Recurred er en ekte app på hver enhet, ikke en telefonapp som er strukket ut. Legg til et abonnement på iPhone, så ligger det allerede på Mac og iPad, via din egen iCloud.',
      card: 'En ekte app på Mac, iPad, iPhone og iPhone Duo, synkronisert via iCloud.',
      alts: [
        'Recurred som en ekte Mac-app med måneden, kommende betalinger og alle abonnementer',
        'Recurred på iPad med oversikten og abonnementene side om side',
        'Recurred på en åpen iPhone Duo med to kolonner'
      ],
      steps: [
        {
          title: 'Last ned én gang',
          text: 'Én gratis nedlasting fra App Store gjelder for iPhone, iPad og Mac.'
        },
        {
          title: 'Slå på iCloud-synkronisering',
          text: 'På hver enhet, logget på med samme Apple-konto. Du trenger ingen Recurred-konto.'
        },
        {
          title: 'Bruk enheten du har nærmest',
          text: 'Endringer på én enhet dukker opp på de andre.'
        }
      ],
      sections: [
        {
          title: 'En ekte Mac-app',
          body: [
            'På macOS 15 eller nyere kjører Recurred som en ekte Mac-app i et vindu du kan endre størrelse på, med summer, kalender og liste fordelt over skjermen. Skrivebordswidgeter følger med.'
          ]
        },
        {
          title: 'Plass til mer på iPad',
          body: [
            'På iPad ligger oversikten, kommende betalinger og abonnementene side om side, og detaljene for et abonnement åpnes ved siden av listen.'
          ],
          bullets: [
            'iPadOS 18 eller nyere',
            'Samme liste og innstillinger via iCloud'
          ]
        },
        {
          title: 'Og på iPhone Duo',
          body: [
            'Lukket eller åpen får iPhone Duo egne oppsett, med to kolonner som deles ved bretten.'
          ]
        }
      ],
      limits:
        'Synkronisering krever iCloud på hver enhet med samme Apple-konto. Det finnes ingen versjon for Android, Windows eller nettet.',
      faq: [
        {
          q: 'Finnes det en ekte Mac-app?',
          a: 'Ja. Recurred er en ekte Mac-app for macOS 15 eller nyere, ikke en iPad-app som kjører på Mac.'
        },
        {
          q: 'Fungerer iCloud-synkronisering mellom iPhone, iPad og Mac?',
          a: 'Ja. Slå på synkronisering på hver enhet med samme Apple-konto, så holdes listen synkronisert via din private iCloud.'
        },
        {
          q: 'Må jeg kjøpe den på nytt for hver enhet?',
          a: 'Nei. Det er én gratis nedlasting fra App Store for iPhone, iPad og Mac.'
        },
        {
          q: 'Finnes det en versjon for Android eller Windows?',
          a: 'Nei. Recurred er bare laget for Apple-enheter, som en ekte app på hver av dem.'
        }
      ]
    }
  }
} satisfies FeaturesCopy
