import type { FeaturesCopy } from './types'

export default {
  hub: {
    metaTitle: 'Recurreds funktioner: koll på prenumerationer och räkningar',
    metaDescription:
      'Betalningskalender, provperiodspåminnelser, förfallna räkningar, alla valutor, widgetar och Optimizer. iPhone, iPad, Mac och iPhone Duo. Ingen bankkoppling.',
    h1: 'Allt Recurred gör, funktion för funktion',
    intro:
      'Recurred samlar dina prenumerationer och räkningar i en privat lista, påminner dig innan pengarna dras och visar vad som är värt att säga upp. Välj en funktion och se hur den fungerar.',
    faq: [
      {
        q: 'Är Recurred gratis?',
        a: 'Ja. Recurred är gratis att hämta och har ingen reklam, och du behöver ingen prenumeration för att hålla koll på dina prenumerationer.'
      },
      {
        q: 'Behöver Recurred tillgång till min bank?',
        a: 'Nej. Du lägger själv in det du betalar för, med en mening, från en lista med populära tjänster eller från en CSV-fil. Det finns ingen bankkoppling och inget konto att skapa.'
      },
      {
        q: 'Vilka enheter fungerar Recurred på?',
        a: 'iPhone med iOS 18 eller senare, iPhone Duo ihopfälld eller öppen, iPad med iPadOS 18 eller senare och Mac med macOS 15 eller senare. Du hämtar appen en gång och har den sedan på alla, synkad via ditt iCloud.'
      },
      {
        q: 'Vilka språk finns Recurred på?',
        a: 'Recurred finns på 24 språk och fungerar med 160 valutor.'
      }
    ]
  },
  ui: {
    features: 'Funktioner',
    howItWorks: 'Så fungerar det',
    limitsTitle: 'Det här gör Recurred inte',
    faqTitle: 'Frågor och svar.',
    related: 'Relaterade funktioner',
    allFeatures: 'Se alla funktioner',
    learnMore: 'Läs mer',
    ctaTitle: 'Testa med dina egna prenumerationer.'
  },
  pages: {
    'free-trial-reminders': {
      metaTitle: 'Påminnelse innan gratis provperioder går ut | Recurred',
      metaDescription:
        'Få en påminnelse innan en gratis provperiod börjar kosta pengar och se första betalningen i kalendern. Inget konto, ingen bankkoppling. Gratis i App Store.',
      name: 'Påminnelser om provperioder',
      h1: 'Få en påminnelse innan provperioden börjar kosta',
      intro:
        'Lägg in provperioden och dagen den tar slut, så påminner Recurred dig innan den börjar kosta pengar. Du hinner bestämma om du vill behålla den, och första betalningen syns i kalendern oavsett.',
      card: 'Bli påmind innan provperioden börjar kosta, så tidigt du vill.',
      alts: [
        'Recurreds vy för att lägga till en prenumeration, med populära tjänster att välja bland',
        'Betalningskalender som visar vilken dag varje prenumeration dras',
        'Widgeten Härnäst med de kommande betalningarna och deras priser'
      ],
      steps: [
        {
          title: 'Lägg till provperioden',
          text: 'Välj tjänsten eller skriv namnet, och ange när provperioden slutar och vad den kostar sedan.'
        },
        {
          title: 'Välj när du vill bli påmind',
          text: 'Slå på påminnelsen: samma dag eller 1, 2, 3, 7, 14, 30 eller 90 dagar innan.'
        },
        {
          title: 'Bestäm dig i tid',
          text: 'Säg upp den hos tjänsten innan pengarna dras. Behåller du den räknar Recurred med den som en betald prenumeration från och med då.'
        }
      ],
      sections: [
        {
          title: 'Därför slår en påminnelseapp ett kalenderlarm',
          body: [
            'En påminnelse i Kalender eller Påminnelser finns bara om du kommer ihåg att skapa den, och den vet ingenting om priset. Provperioder som du har startat på en webbplats, på gymmet eller i en annan butik syns aldrig i Inställningar på din iPhone.',
            'I Recurred ligger provperioden bredvid allt annat du betalar för, med slutdatum, priset efteråt och en påminnelse vid den tid på dagen som du väljer.'
          ],
          bullets: [
            'Visar varje provperiod som ”Provperioden slutar imorgon” eller ”om 3 dagar” så att den sticker ut',
            'Visar första betalningen efter provperioden i betalningskalendern',
            'Fungerar för provperioder i App Store och för alla andra tjänster'
          ]
        },
        {
          title: 'Första betalningen står redan i kalendern',
          body: [
            'När en provperiod går över till en betald prenumeration dras den första betalningen samma dag som provperioden slutar. Den syns i betalningskalendern och i månadens summa, så du ser den komma i förväg.'
          ]
        },
        {
          title: 'Även på hemskärmen',
          body: [
            'Widgeten Härnäst visar vad som snart dras, även första betalningen efter en provperiod, utan att du behöver öppna appen.'
          ]
        }
      ],
      limits:
        'Recurred hittar inte dina provperioder åt dig och säger inte upp dem heller. Appen kommer inte åt dina konton, så du lägger själv in varje provperiod och säger upp den hos tjänsten.',
      faq: [
        {
          q: 'Hur långt innan ska jag säga upp en gratis provperiod?',
          a: 'De flesta prenumerationer i App Store förnyas om du inte säger upp dem minst 24 timmar innan provperioden slutar, och andra tjänster har egna regler. En påminnelse 1 till 3 dagar före slutdatumet ger dig marginal oavsett.'
        },
        {
          q: 'Var ser jag när mina provperioder i App Store slutar?',
          a: 'Öppna Inställningar på din iPhone, tryck på ditt namn och sedan på Prenumerationer. I Recurred har du dem samlade tillsammans med provperioder från webbplatser och andra butiker.'
        },
        {
          q: 'Påminner Recurred mig automatiskt?',
          a: 'Ja, när du har slagit på påminnelsen för prenumerationen. Du väljer hur många dagar innan, och i Inställningar väljer du en tid på dagen som gäller för alla påminnelser.'
        },
        {
          q: 'Vad händer i Recurred när provperioden slutar?',
          a: 'Om du har lagt in provperioden som en del av en prenumeration går den över till den betalda prenumerationen och fortsätter att förnyas i listan tills du avslutar den. En fristående provperiod tar helt enkelt slut.'
        }
      ]
    },
    'payment-calendar': {
      metaTitle: 'Betalningskalender för prenumerationer | Recurred',
      metaDescription:
        'Alla förnyelser och räkningar i en kalender, med månadens summa i din valuta. Bläddra framåt, lägg till widgetar och synka via iCloud. Ingen bankinloggning.',
      name: 'Betalningskalender',
      h1: 'En betalningskalender för alla prenumerationer och räkningar',
      intro:
        'Recurred lägger varje betalning på den dag den dras, med månadens summa, vad som är kvar och vad som har förfallit, omräknat till din valuta. Svep framåt och se vilka månader som blir dyra.',
      card: 'Varje betalning på sin dag, med månadens summa och månaderna framöver.',
      alts: [
        'Betalningskalender med varje prenumerations symbol på dagen den dras',
        'Widgeten Den här månaden som visar hur mycket av månaden som har betalats',
        'Recurred på Mac med månaden och alla prenumerationer i ett fönster'
      ],
      steps: [
        {
          title: 'Lägg till det du betalar',
          text: 'Prenumerationer, hyra, el och vatten, försäkringar: var och en med pris, faktureringsperiod och nästa betalningsdag.'
        },
        {
          title: 'Öppna kalendern',
          text: 'Varje dag visar symbolerna för det som dras då, och överst ser du månadens summa, vad som är kvar att betala och vad som har förfallit.'
        },
        {
          title: 'Blicka framåt',
          text: 'Svep till vilken månad som helst upp till två år framåt och se när årsprenumerationer och räkningar hopar sig.'
        }
      ],
      sections: [
        {
          title: 'Se de dyra månaderna i förväg',
          body: [
            'Årsprenumerationer är lätta att glömma tills tre av dem dras samma vecka. I kalendern ligger de på rätt dag, månader i förväg, bredvid alla månadsbetalningar.'
          ],
          bullets: [
            'Betalning varje månad, år eller vecka, eller med eget intervall',
            'Räkningar du betalar manuellt, med de förfallna markerade',
            'Belopp i varje prenumerations egen valuta, summor i din'
          ]
        },
        {
          title: 'Månaden i korthet, utan att öppna appen',
          body: [
            'Widgeten Den här månaden visar hur mycket som har dragits hittills i månaden och vad nästa månad ser ut att kosta.'
          ]
        },
        {
          title: 'Samma kalender på alla enheter',
          body: [
            'På iPad och Mac får kalendern plats bredvid din lista och dina summor. Allt synkas via ditt eget iCloud.'
          ]
        }
      ],
      limits:
        'Recurred läser inte dina bank- eller kortutdrag. Kalendern visar bara det du har lagt in och blir aldrig mer fullständig än din lista.',
      faq: [
        {
          q: 'Kan jag se alla förnyelser av mina prenumerationer i en kalender?',
          a: 'Ja. Varje prenumeration och räkning syns på dagen den dras, och överst summeras månaden: totalen, det som är kvar och allt som har förfallit.'
        },
        {
          q: 'Kommer räkningar som hyra med i kalendern?',
          a: 'Ja. Markera en räkning som ”Betalas manuellt”, så syns den i kalendern precis som en prenumeration och flaggas om dagen passerar utan att du har betalat.'
        },
        {
          q: 'Hur långt fram kan jag se?',
          a: 'Upp till två år åt båda hållen, en månad i taget.'
        },
        {
          q: 'Synkas den mellan iPhone och Mac?',
          a: 'Ja, via ditt eget privata iCloud. Du behöver inte skapa något konto.'
        }
      ]
    },
    'bill-reminders': {
      metaTitle: 'Påminnelse om räkningar och förfallna fakturor | Recurred',
      metaDescription:
        'Hyra, el och andra räkningar bredvid dina prenumerationer. Få påminnelser, se vad som har förfallit och spara vad varje räkning kostade. Ingen bankkoppling.',
      name: 'Påminnelser om räkningar',
      h1: 'Räkningspåminnelser som märker när du inte har betalat',
      intro:
        'Alla räkningar dras inte automatiskt. Markera hyran, elen eller en faktura som ”Betalas manuellt”, så påminner Recurred innan den förfaller, säger till om dagen passerar utan betalning och sparar vad du faktiskt betalade.',
      card: 'Hyra, el och vatten bredvid dina prenumerationer, med förfallna räkningar markerade.',
      alts: [
        'Förfallna räkningar i Recurred som väntar på att markeras som betalda',
        'Recurreds startsida med kommande betalningar och alla prenumerationer',
        'Widgeten Härnäst med de kommande betalningarna och deras priser'
      ],
      steps: [
        {
          title: 'Lägg till räkningen',
          text: 'Välj Hyra, El, Vatten eller en annan räkning, eller skriv en egen, med det vanliga beloppet och förfallodagen.'
        },
        {
          title: 'Markera att du betalar den manuellt',
          text: 'Då väntar Recurred på att du bekräftar varje betalning i stället för att utgå från att den har gått igenom.'
        },
        {
          title: 'Bekräfta vad du betalade',
          text: 'När du markerar den som betald anger du det faktiska beloppet om det har ändrats. Recurred sparar det i räkningens prishistorik.'
        }
      ],
      sections: [
        {
          title: 'Ingen räkning faller mellan stolarna',
          body: [
            'Varje obetald räkning ligger kvar i listan över förfallna tills du markerar den som betald, och dagen efter förfallodagen får du en påminnelse från Recurred.'
          ]
        },
        {
          title: 'Räkningar som varierar från månad till månad',
          body: [
            'El och vatten kostar sällan exakt lika mycket två månader i rad. Skriv in det faktiska beloppet när du betalar, så bygger summorna och historiken på vad du verkligen har betalat, inte på en uppskattning.'
          ],
          bullets: [
            'Prenumerationer och räkningar i samma lista',
            'En påminnelse innan varje räkning förfaller, så tidigt du vill',
            'Alla belopp omräknade till en summa i din valuta'
          ]
        },
        {
          title: 'Det som ska betalas, direkt på hemskärmen',
          body: [
            'Widgeten Härnäst visar de kommande betalningarna och deras belopp, även räkningar, utan att du behöver öppna appen.'
          ]
        }
      ],
      limits:
        'Recurred betalar inga räkningar och kopplas inte till din bank eller dina konton hos elbolag och andra leverantörer. Appen påminner dig och håller reda på betalningarna, men själva räkningen betalar du där du brukar.',
      faq: [
        {
          q: 'Kan jag hålla koll på räkningar som varierar varje månad, till exempel el?',
          a: 'Ja. När du markerar räkningen som betald anger du vad den faktiskt kostade. Recurred sparar beloppet för den månaden, så att dina summor stämmer.'
        },
        {
          q: 'Vad händer om jag missar en räkning?',
          a: 'Den ligger kvar i listan över förfallna tills du markerar den som betald, och Recurred påminner dig dagen efter förfallodagen.'
        },
        {
          q: 'Måste jag koppla min bank för att hålla koll på räkningar?',
          a: 'Nej. Recurred kopplas aldrig till din bank. Du lägger in varje räkning en gång och bekräftar betalningarna själv.'
        },
        {
          q: 'Kan appen påminna mig om hyran?',
          a: 'Ja. Lägg till Hyra med förfallodagen, slå på påminnelsen och välj hur många dagar innan du vill få den.'
        }
      ]
    },
    'no-bank-login': {
      metaTitle: 'Håll koll på prenumerationer utan bankinloggning | Recurred',
      metaDescription:
        'Håll koll på prenumerationer utan bankkoppling och konto. Allt stannar på enheten och i ditt iCloud. Lägg in dem med en mening, ett tryck eller en CSV-fil.',
      name: 'Ingen bankinloggning',
      h1: 'Håll koll på prenumerationer utan att koppla din bank',
      intro:
        'Recurred har ingen bankkoppling och inget konto. Dina prenumerationer stannar på din enhet och i ditt eget iCloud, och de skickas aldrig till oss. Att lägga till dem tar ändå minuter, inte en hel kväll.',
      card: 'Ingen bankkoppling och inget konto. Din lista lämnar aldrig dina enheter och ditt iCloud.',
      alts: [
        'Prenumerationer som Recurred har fyllt i utifrån en mening som beskriver dem',
        'Recurreds vy för att lägga till en prenumeration, med populära tjänster att välja bland',
        'Recurred på iPad med översikten och prenumerationerna sida vid sida'
      ],
      steps: [
        {
          title: 'Beskriv vad du betalar för',
          text: 'Skriv eller diktera med egna ord, till exempel ”Netflix 15,49 i månaden, gymmet 40 den 1:a”. Apple Intelligence fyller i uppgifterna på din enhet.'
        },
        {
          title: 'Eller välj och importera',
          text: 'Välj bland över 1\u00a0000 inbyggda tjänster, sök upp vilket företag som helst för att få rätt logotyp, eller importera en CSV-fil.'
        },
        {
          title: 'Synka privat',
          text: 'Slå på iCloud-synkning så dyker din lista upp på dina andra enheter, via ditt eget privata iCloud.'
        }
      ],
      sections: [
        {
          title: 'Vad en bankkoppling skulle kosta dig',
          body: [
            'Bankkopplade appar hittar prenumerationer genom att läsa dina transaktioner, och då måste du ge en tredje part tillgång till dina konton. Recurred gör tvärtom: du berättar en gång vad du betalar för, och du lämnar aldrig ifrån dig några bankuppgifter.',
            'Nackdelen ska sägas rakt ut: Recurred kan inte hitta en prenumeration som du har glömt bort. Titta snabbt i Inställningar på din iPhone (tryck på ditt namn och sedan på Prenumerationer) och på förra månadens kontoutdrag, så hittar du de flesta.'
          ]
        },
        {
          title: 'Här sparas dina data',
          body: [
            'Allt du lägger in sparas på din enhet. Med iCloud-synkning påslagen går det via ditt eget privata iCloud mellan din iPhone, iPad och Mac. Det finns inget Recurred-konto och ingen Recurred-server som lagrar din lista.'
          ],
          bullets: [
            'Ingen reklam, ingen spårning',
            'Anonyma användningsdata bara om du själv väljer det',
            'Logotypsökning på webben skickar bara namnet du skriver, och den kan du stänga av'
          ]
        },
        {
          title: 'Större skärmar, samma integritet',
          body: [
            'På iPad och Mac ser du mer av din lista och dina summor på en gång, med samma lokala lagring och samma iCloud-synkning.'
          ]
        }
      ],
      limits:
        'Utan tillgång till banken kan Recurred inte hitta prenumerationer automatiskt eller märka en betalning som du inte har lagt in. Det är du som har koll på listan.',
      faq: [
        {
          q: 'Finns det en app som håller koll på prenumerationer utan tillgång till banken?',
          a: 'Ja. Recurred bygger helt på det du själv lägger in, utan bankkoppling och utan konto.'
        },
        {
          q: 'Hittar Recurred mina prenumerationer automatiskt?',
          a: 'Nej, inte utan tillgång till banken. Men det går snabbt att lägga in dem: beskriv dem i en mening, välj från den inbyggda listan eller importera en CSV-fil.'
        },
        {
          q: 'Var sparas mina data, och behöver jag ett konto för att synka?',
          a: 'På din enhet, och i ditt eget privata iCloud om du slår på synkning. Du behöver inget konto, och dina prenumerationer skickas aldrig till oss.'
        },
        {
          q: 'Kan jag importera mina prenumerationer från ett kalkylark?',
          a: 'Ja. Importera en CSV-fil med kolumner för namn, pris, valuta, faktureringsperiod, startdatum och kategori. Recurred kan också ge dig en färdig prompt, så att du kan göra om vilken lista som helst till en sådan fil med ett AI-verktyg.'
        }
      ]
    },
    optimizer: {
      metaTitle: 'Hitta prenumerationer att säga upp med Optimizer | Recurred',
      metaDescription:
        'Logga hur ofta du använder varje tjänst i en vecka eller några månader. Optimizer visar vad du kan säga upp och vad du sparar per år. Ingen bankkoppling.',
      name: 'Optimizer',
      h1: 'Se vilka prenumerationer du kan säga upp och vad du sparar',
      intro:
        'Alla säger att man ska säga upp det man inte använder, men ingen säger hur man vet vad det är. I Optimizer loggar du under en period hur ofta du använder varje tjänst. Sedan sorteras prenumerationerna efter användning, och du ser vad du sparar per år på att säga upp resten.',
      card: 'Logga hur du faktiskt använder tjänsterna och se vad du kan säga upp och spara per år.',
      alts: [
        'Optimizer-sammanfattning med den årliga besparingen från avslutade prenumerationer',
        'Staplar med månadens utgifter och årsöversikten i Recurred'
      ],
      steps: [
        {
          title: 'Välj prenumerationer och en period',
          text: 'Välj vad du vill granska och hur länge: 1 eller 2 veckor, 1, 3 eller 6 månader eller ett år.'
        },
        {
          title: 'Logga dagarna du använder dem',
          text: 'Tryck på Idag eller på dagar i kalendern. Om du vill kan du få en daglig eller veckovis påminnelse om att logga.'
        },
        {
          title: 'Se resultatet',
          text: 'Varje tjänst bedöms efter hur ofta du har använt den. De du knappt eller aldrig har använt är de du kan säga upp.'
        },
        {
          title: 'Säg upp och spara rapporten',
          text: 'Markera vad du säger upp så ser du den årliga besparingen, och spara rapporten så att du kan gå tillbaka till den senare.'
        }
      ],
      sections: [
        {
          title: 'Det du gjorde, inte det du minns',
          body: [
            'Efter en månad tror de flesta att de har använt en tjänst mer än de faktiskt har gjort. Loggar du dagarna löpande har du något konkret att gå på, och Optimizer sköter sorteringen.'
          ],
          bullets: [
            'Se direkt vad du använder ofta, ibland eller sällan',
            'Prenumerationer du aldrig har öppnat flaggas först',
            'Besparingen visas per år, i din valuta'
          ]
        },
        {
          title: 'Se skillnaden i din årssumma',
          body: [
            'När du avslutar en prenumeration sjunker också dina månadsstaplar och årssummor i Analys, så att besparingen syns och inte bara är ett löfte.'
          ]
        }
      ],
      limits:
        'Recurred följer inte hur du använder dina appar och säger inte upp något åt dig. Du loggar användningen själv och säger upp hos varje tjänst.',
      faq: [
        {
          q: 'Hur vet jag vilka prenumerationer jag inte använder?',
          a: 'Lägg till dem i Optimizer för en period och logga varje dag du använder dem. När perioden är slut ser du vilka du knappt har rört.'
        },
        {
          q: 'Kan Recurred säga upp prenumerationer åt mig?',
          a: 'Nej. Appen visar vad du kan säga upp och vad du skulle spara. Själva uppsägningen gör du hos tjänsten, och sedan markerar du prenumerationen som avslutad i Recurred.'
        },
        {
          q: 'Hur länge ska jag logga innan jag bestämmer mig?',
          a: 'En månad räcker för de flesta streamingtjänster och appar. För ett gym eller en årsprenumeration ger tre månader en mer rättvis bild.'
        },
        {
          q: 'Följer Optimizer min mobilanvändning automatiskt?',
          a: 'Nej. Recurred ser aldrig vad du gör i andra appar. Du trycker själv på dagarna du använde varje tjänst.'
        }
      ]
    },
    'multi-currency': {
      metaTitle: 'Håll koll på prenumerationer i flera valutor | Recurred',
      metaDescription:
        'Ge varje prenumeration sin egen valuta och se en summa i din. 160 valutor, aktuella växelkurser, 24 språk. Ingen bankinloggning, fungerar i alla länder.',
      name: 'Alla valutor',
      h1: 'Prenumerationer i alla valutor, samlade i en summa',
      intro:
        'Betalar du för en tjänst i dollar, en annan i euro och hyran i din egen valuta? Recurred behåller varje prenumeration i valutan du betalar i och räknar ihop allt i din.',
      card: 'Varje prenumeration i sin egen valuta, alla summor i din.',
      alts: [
        'Månadens utgifter, årsöversikten och en uppdelning per valuta',
        'Recurreds startsida med kommande betalningar och prenumerationer'
      ],
      steps: [
        {
          title: 'Ställ in din basvaluta',
          text: 'Recurred utgår från valutan på din enhet. Du kan ändra den när som helst i Inställningar.'
        },
        {
          title: 'Lägg in prenumerationerna i rätt valuta',
          text: 'Välj bland 160 valutor, så stämmer priset exakt med ditt kontoutdrag.'
        },
        {
          title: 'Se en enda summa',
          text: 'Månads- och årssummor, kalendern och besparingarna i Optimizer visas alla i din basvaluta.'
        }
      ],
      sections: [
        {
          title: 'Aktuella växelkurser, även offline',
          body: [
            'När växelkurserna är ett dygn gamla hämtar Recurred nya från en tjänst som appens utvecklare driver. Utan uppkoppling används de senaste kurserna, och appen säger till om de blir inaktuella.'
          ],
          bullets: [
            'En uppdelning av vad du betalar i varje valuta',
            'Fungerar likadant i alla länder, utan bankkoppling',
            'Recurred finns på 24 språk'
          ]
        },
        {
          title: 'För dig som har livet i flera länder',
          body: [
            'Utlandsboende, studenter utomlands och alla som betalar för tjänster i två länder får en siffra att lita på i stället för att räkna om i huvudet varje gång.'
          ]
        }
      ],
      limits:
        'Recurred räknar bara om beloppen för visning och summor. Appen flyttar inga pengar och visar inte de avgifter som din bank tar för betalningar i utländsk valuta.',
      faq: [
        {
          q: 'Räknas summan om till min valuta?',
          a: 'Ja. Alla summor, diagram och besparingar visas i din basvaluta, medan varje prenumeration behåller sin egen.'
        },
        {
          q: 'Var kommer växelkurserna ifrån?',
          a: 'Från en kurstjänst som Recurreds utvecklare driver. De uppdateras när de är ett dygn gamla, och det enda som hämtas är kurserna. Inget om dig skickas.'
        },
        {
          q: 'Hur många valutor stöds?',
          a: '160, från amerikanska dollar och euro till ukrainska hryvnia och indiska rupier.'
        },
        {
          q: 'Fungerar appen i alla länder?',
          a: 'Ja. Den behöver ingen bankkoppling, så den fungerar likadant i alla länder, på 24 språk.'
        }
      ]
    },
    widgets: {
      metaTitle: 'Widgetar för prenumerationer på iPhone | Recurred',
      metaDescription:
        'Kommande betalningar och månadens utgifter på hemskärmen. Vad widgetarna Härnäst och Den här månaden visar, deras storlekar och hur du lägger till dem.',
      name: 'Widgetar',
      h1: 'Widgetar för dina prenumerationer på hemskärmen',
      intro:
        'Recurreds widgetar visar vad som snart dras och hur månaden går, utan att du öppnar appen. Härnäst finns i liten och mellanstor storlek, Den här månaden i mellanstor.',
      card: 'Dina kommande betalningar och månadens utgifter, direkt på hemskärmen.',
      alts: [
        'Widgeten Härnäst med de tre kommande betalningarna och deras priser',
        'Widgeten Den här månaden som visar hur mycket som har betalats hittills',
        'Recurreds startsida med kommande betalningar och prenumerationer'
      ],
      steps: [
        {
          title: 'Håll fingret på hemskärmen',
          text: 'Vänta tills apparna börjar vicka och tryck sedan på Redigera och Lägg till widget.'
        },
        {
          title: 'Sök efter Recurred',
          text: 'Välj Härnäst eller Den här månaden och svep till den storlek du vill ha.'
        },
        {
          title: 'Placera den',
          text: 'Tryck på Lägg till widget och dra den dit du vill. Den uppdateras av sig själv.'
        }
      ],
      sections: [
        {
          title: 'Härnäst: det som dras först',
          body: [
            'Den lilla widgeten samlar allt som dras på nästa betalningsdag, med beloppet. Den mellanstora visar de tre närmaste betalningarna med namn och pris.'
          ]
        },
        {
          title: 'Den här månaden: hur månaden ser ut',
          body: [
            'Den här månaden visar hur mycket av månadens utgifter som redan har dragits och vad nästa månad ser ut att kosta.'
          ],
          bullets: [
            'Ljusa, mörka och tonade hemskärmar',
            'Belopp i din basvaluta',
            'Finns även på iPad och på skrivbordet på Mac'
          ]
        }
      ],
      limits:
        'Det finns inga widgetar för låsskärmen än, och widgetarna är till för att titta på, inte för att redigera. Ändringar gör du i appen.',
      faq: [
        {
          q: 'Vad visar Recurreds widgetar?',
          a: 'Härnäst visar betalningarna som snart dras, med beloppen. Den här månaden visar hur mycket som har betalats hittills i månaden och en prognos för nästa månad.'
        },
        {
          q: 'Vilka storlekar finns?',
          a: 'Härnäst finns i liten och mellanstor storlek, Den här månaden i mellanstor.'
        },
        {
          q: 'Finns det widgetar för låsskärmen?',
          a: 'Inte än. Båda widgetarna är för hemskärmen på iPhone och iPad, och för skrivbordet på Mac.'
        },
        {
          q: 'Är widgetarna gratis?',
          a: 'Ja, de ingår när du hämtar appen gratis.'
        }
      ]
    },
    'iphone-duo': {
      metaTitle: 'Prenumerationskoll för iPhone Duo | Recurred',
      metaDescription:
        'Recurred är byggd för iPhone Duo med egna layouter ihopfälld och öppen: hela ytterskärmen och två kolumner som delas vid vecket. Gratis i App Store.',
      name: 'iPhone Duo',
      h1: 'Prenumerationskoll gjord för iPhone Duo',
      intro:
        'De flesta appar sträcks bara ut på iPhone Duo. Recurred har en layout för varje läge: hela ytterskärmen när den är ihopfälld, och två kolumner som möts precis vid gångjärnet när du fäller upp den.',
      card: 'Egen layout ihopfälld och öppen, med kolumner som delas vid vecket.',
      alts: [
        'Recurred på en öppen iPhone Duo med månaden och kommande betalningar i två kolumner',
        'Recurred på en ihopfälld iPhone Duo, över hela ytterskärmen',
        'Betalningskalender som visar vilken dag varje prenumeration dras'
      ],
      steps: [
        {
          title: 'Använd den ihopfälld',
          text: 'Hela appen får plats på ytterskärmen, bredvid systemkolumnen och med verktygsfältet längs sidan.'
        },
        {
          title: 'Fäll upp för mer',
          text: 'Hem, Analys och detaljvyn för en prenumeration delas upp i två kolumner som möts exakt vid vecket.'
        },
        {
          title: 'Vänd den hur du vill',
          text: 'Stående eller liggande, och även på språk som skrivs från höger till vänster: varje läge har sin egen layout.'
        }
      ],
      sections: [
        {
          title: 'Två kolumner, delade vid gångjärnet',
          body: [
            'När telefonen är uppfälld visar Recurred månadsöversikten bredvid det som ska betalas härnäst, och listan bredvid detaljerna. Inget hamnar över vecket, så båda halvorna är lätta att läsa.'
          ]
        },
        {
          title: 'Ihopfälld, utan bortslösad yta',
          body: [
            'Ytterskärmen är smal och hög, med systemkolumnen längs ena sidan. Recurred anpassar layouten efter den, så att knappar och belopp inte hamnar under klockan eller kameran.'
          ]
        },
        {
          title: 'Samma lista på alla dina enheter',
          body: [
            'Allt du lägger in på iPhone Duo finns också på din iPad och Mac, via ditt eget iCloud.'
          ]
        }
      ],
      limits:
        'Layouterna för iPhone Duo kräver den iOS-version som iPhone Duo levereras med. På andra iPhone-modeller använder Recurred sin vanliga iPhone-layout.',
      faq: [
        {
          q: 'Är Recurred anpassad för iPhone Duo?',
          a: 'Ja. Appen har egna layouter för den ihopfällda ytterskärmen och den öppna innerskärmen, bland annat två kolumner som delas vid vecket.'
        },
        {
          q: 'Vad ändras när jag fäller upp den?',
          a: 'Hem, Analys och prenumerationsdetaljer sprids ut i två kolumner, en på varje sida om gångjärnet, så att du ser mer på en gång.'
        },
        {
          q: 'Synkas mina data mellan iPhone Duo och mina andra enheter?',
          a: 'Ja, via ditt eget privata iCloud, och du behöver inte skapa något konto.'
        },
        {
          q: 'Är Recurred gratis på iPhone Duo?',
          a: 'Ja. Du hämtar samma app gratis, precis som på alla andra iPhone-modeller, iPad och Mac.'
        }
      ]
    },
    'mac-ipad': {
      metaTitle: 'Prenumerationsapp för Mac, iPad och iPhone | Recurred',
      metaDescription:
        'En riktig Mac-app som också finns på iPad, iPhone och iPhone Duo och synkas via ditt eget iCloud. Gratis att hämta, inget konto, ingen bankkoppling.',
      name: 'Mac och iPad',
      h1: 'Samma prenumerationskoll på Mac, iPad och iPhone',
      intro:
        'Recurred är en riktig app på varje enhet, inte en mobilapp som sträckts ut för att passa. Lägg till en prenumeration på din iPhone så finns den redan på din Mac och iPad, via ditt eget iCloud.',
      card: 'En riktig app på Mac, iPad, iPhone och iPhone Duo, som synkas via iCloud.',
      alts: [
        'Recurred som en riktig Mac-app med månaden, kommande betalningar och alla prenumerationer',
        'Recurred på iPad med översikten och prenumerationerna sida vid sida',
        'Recurred på en öppen iPhone Duo med två kolumner'
      ],
      steps: [
        {
          title: 'Hämta en gång',
          text: 'Samma app i App Store fungerar på iPhone, iPad och Mac, och den kostar inget att hämta.'
        },
        {
          title: 'Slå på iCloud-synkning',
          text: 'På varje enhet där du är inloggad med samma Apple-konto. Du behöver inget Recurred-konto.'
        },
        {
          title: 'Använd den enhet som ligger närmast',
          text: 'Ändringar på en enhet syns på de andra.'
        }
      ],
      sections: [
        {
          title: 'En riktig Mac-app',
          body: [
            'På macOS 15 eller senare körs Recurred som en riktig Mac-app i ett fönster som du kan ändra storlek på, med summor, kalender och lista utspridda över skärmen. Widgetar för skrivbordet ingår.'
          ]
        },
        {
          title: 'Mer plats på iPad',
          body: [
            'På iPad ligger översikten, kommande betalningar och prenumerationer sida vid sida, och detaljerna för en prenumeration öppnas bredvid listan.'
          ],
          bullets: [
            'iPadOS 18 eller senare',
            'Samma lista och inställningar via iCloud'
          ]
        },
        {
          title: 'Och på iPhone Duo',
          body: [
            'Ihopfälld eller öppen får iPhone Duo egna layouter, med två kolumner som delas vid vecket.'
          ]
        }
      ],
      limits:
        'Synkning kräver iCloud på varje enhet med samma Apple-konto. Det finns ingen version för Android, Windows eller webben.',
      faq: [
        {
          q: 'Finns det en riktig Mac-app?',
          a: 'Ja. Recurred är en riktig Mac-app för macOS 15 eller senare, inte en iPad-app som körs på Mac.'
        },
        {
          q: 'Fungerar iCloud-synkning mellan iPhone, iPad och Mac?',
          a: 'Ja. Slå på synkning på varje enhet med samma Apple-konto, så synkas din lista via ditt privata iCloud.'
        },
        {
          q: 'Måste jag köpa den igen för varje enhet?',
          a: 'Nej. Du hämtar appen gratis en gång i App Store och har den på iPhone, iPad och Mac.'
        },
        {
          q: 'Finns det en version för Android eller Windows?',
          a: 'Nej. Recurred är byggd enbart för Apples enheter, som en riktig app på var och en.'
        }
      ]
    }
  }
} satisfies FeaturesCopy
