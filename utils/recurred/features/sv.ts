import type { FeaturesCopy } from './types'

export default {
  hub: {
    metaTitle: 'Recurreds funktioner: koll på prenumerationer och räkningar',
    metaDescription:
      'Betalningskalender, provperiodspåminnelser, förfallna räkningar, alla valutor, widgetar och Optimizer. iPhone, iPad, Mac och iPhone Duo. Ingen bankkoppling.',
    h1: 'Allt Recurred gör, en funktion i taget',
    intro:
      'Recurred samlar dina prenumerationer och räkningar i en privat lista, påminner dig innan pengarna dras och visar vad som är värt att säga upp. Välj en funktion och se hur den fungerar.',
    faq: [
      {
        q: 'Är Recurred gratis?',
        a: 'Ja. Recurred är gratis att hämta och utan reklam, och ingen prenumeration krävs för att hålla koll på dina prenumerationer.'
      },
      {
        q: 'Behöver Recurred min bankinloggning?',
        a: 'Nej. Du lägger själv till det du betalar för, med en mening, från en lista med populära tjänster eller från en CSV-fil. Det finns ingen bankkoppling och inget konto att skapa.'
      },
      {
        q: 'Vilka enheter fungerar Recurred på?',
        a: 'iPhone med iOS 18 eller senare, iPhone Duo ihopfälld eller öppen, iPad med iPadOS 18 eller senare och Mac med macOS 15 eller senare. En nedladdning räcker för alla, och ditt iCloud håller dem i synk.'
      },
      {
        q: 'Vilka språk finns Recurred på?',
        a: 'Recurred är översatt till 24 språk och fungerar med 160 valutor.'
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
      metaTitle: 'Påminnelse innan gratis provperiod slutar | Recurred',
      metaDescription:
        'Få en påminnelse innan en gratis provperiod övergår till betald och se första betalningen i kalendern. Inget konto, ingen bankkoppling. Gratis i App Store.',
      name: 'Påminnelser om provperioder',
      h1: 'Påminnelse innan provperioden slutar och första betalningen dras',
      intro:
        'Lägg till en gratis provperiod med datumet då den slutar, så påminner Recurred dig innan den övergår till betald. Du hinner bestämma om du vill behålla den, och den första betalningen står i kalendern oavsett.',
      card: 'En påminnelse innan en provperiod blir en betalning, så tidigt du behöver.',
      alts: [
        'Lägga till en prenumeration i Recurred, med populära tjänster att välja bland',
        'Betalningskalender som visar vilken dag varje prenumeration dras',
        'Widgeten Härnäst med de kommande betalningarna och deras priser'
      ],
      steps: [
        {
          title: 'Lägg till provperioden',
          text: 'Välj tjänsten eller skriv dess namn, och ange dagen då provperioden slutar och vad den kostar efteråt.'
        },
        {
          title: 'Välj när du vill bli påmind',
          text: 'Slå på påminnelsen: samma dag eller 1, 2, 3, 7, 14, 30 eller 90 dagar innan.'
        },
        {
          title: 'Bestäm i tid',
          text: 'Säg upp den hos tjänsten innan pengarna dras, eller behåll den och låt Recurred följa den som betald prenumeration från och med då.'
        }
      ],
      sections: [
        {
          title: 'Därför slår en påminnelseapp ett kalenderlarm',
          body: [
            'En påminnelse i Kalender eller Påminnelser finns bara om du kommer ihåg att skapa den, och den vet ingenting om priset. Provperioder som du startat på en webbplats, på gymmet eller i en annan butik syns aldrig i inställningarna på din iPhone.',
            'I Recurred ligger provperioden bredvid allt annat du betalar för, med slutdatum, priset som följer och en påminnelse vid den tid på dagen som du väljer.'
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
            'En provperiod som övergår till betald börjar debiteras den dag den slutar. Den betalningen syns i betalningskalendern och i månadens summa, så att du ser den komma innan den dras.'
          ]
        },
        {
          title: 'Även på hemskärmen',
          body: [
            'Widgeten Härnäst visar betalningarna som snart dras utan att du öppnar appen, även den första betalningen efter en provperiod.'
          ]
        }
      ],
      limits:
        'Recurred hittar inte dina provperioder åt dig och säger inte upp dem. Appen har ingen åtkomst till dina konton, så du lägger själv till varje provperiod och säger upp den hos tjänsten.',
      faq: [
        {
          q: 'Hur långt innan ska jag säga upp en gratis provperiod?',
          a: 'De flesta prenumerationer i App Store förnyas om du inte säger upp dem minst 24 timmar innan provperioden slutar, och andra tjänster har egna regler. En påminnelse 1 till 3 dagar före slutdatumet ger dig marginal i båda fallen.'
        },
        {
          q: 'Var ser jag när mina provperioder i App Store slutar?',
          a: 'Öppna Inställningar på din iPhone, tryck på ditt namn och sedan på Prenumerationer. I Recurred samlar du dem på ett ställe med provperioder från webbplatser och andra butiker.'
        },
        {
          q: 'Påminner Recurred mig automatiskt?',
          a: 'Ja, när du har slagit på påminnelsen för en prenumeration. Du väljer hur många dagar innan, och en tid på dagen för alla påminnelser i inställningarna.'
        },
        {
          q: 'Vad händer i Recurred när provperioden slutar?',
          a: 'En provperiod som du lagt till som en del av en prenumeration blir den betalda prenumerationen och fortsätter att förnyas i din lista tills du avslutar den. En fristående provperiod tar helt enkelt slut.'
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
        'Betalningskalender med varje prenumerations ikon på dagen den dras',
        'Widgeten Den här månaden som visar hur mycket av månaden som har betalats',
        'Recurred på Mac med månaden och alla prenumerationer i ett fönster'
      ],
      steps: [
        {
          title: 'Lägg till det du betalar',
          text: 'Prenumerationer, hyra, el och vatten, försäkringar: var och en med pris, faktureringsperiod och nästa datum.'
        },
        {
          title: 'Öppna kalendern',
          text: 'Varje dag visar ikonerna för det som dras då, och överst syns månadens summa, kommande och förfallna belopp.'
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
            'Årsprenumerationer är lätta att glömma tills tre av dem dras samma vecka. I kalendern ligger de på sina riktiga dagar, månader i förväg, bredvid alla månadsbetalningar.'
          ],
          bullets: [
            'Månatliga, årliga, veckovisa och egna faktureringsperioder',
            'Räkningar du betalar manuellt, med de förfallna markerade',
            'Belopp i varje prenumerations egen valuta, summor i din'
          ]
        },
        {
          title: 'Månaden i korthet, utan att öppna appen',
          body: [
            'Widgeten Den här månaden visar hur mycket som redan har gått ut den här månaden och vad nästa månad ser ut att kosta.'
          ]
        },
        {
          title: 'Samma kalender på alla enheter',
          body: [
            'På iPad och Mac får kalendern plats bredvid din lista och dina summor. Allt hålls i synk via ditt eget iCloud.'
          ]
        }
      ],
      limits:
        'Recurred läser inte dina bank- eller kortutdrag. Kalendern visar det du lägger till, så den är bara så komplett som din lista.',
      faq: [
        {
          q: 'Kan jag se alla förnyelser av mina prenumerationer i en kalender?',
          a: 'Ja. Varje prenumeration och räkning syns på dagen den dras, och överst summeras månaden: totalen, det som är kvar och allt som har förfallit.'
        },
        {
          q: 'Kommer räkningar som hyra med i kalendern?',
          a: 'Ja. Markera en räkning som betalas manuellt så syns den i kalendern som vilken prenumeration som helst, och den flaggas när dagen passerar utan betalning.'
        },
        {
          q: 'Hur långt fram kan jag se?',
          a: 'Upp till två år åt båda hållen, en månad i taget.'
        },
        {
          q: 'Synkas den mellan iPhone och Mac?',
          a: 'Ja, via ditt eget privata iCloud. Det finns inget konto att skapa.'
        }
      ]
    },
    'bill-reminders': {
      metaTitle: 'Påminnelse om räkningar och förfallna fakturor | Recurred',
      metaDescription:
        'Hyra, el och andra räkningar bredvid dina prenumerationer. Få påminnelser, se det förfallna och notera vad varje räkning kostade. Ingen bankkoppling.',
      name: 'Påminnelser om räkningar',
      h1: 'Påminnelser om räkningar som vet när du inte har betalat',
      intro:
        'Vissa räkningar dras inte automatiskt. Markera hyra, el eller en faktura som betalas manuellt, så påminner Recurred dig innan den förfaller, säger till när dagen passerar utan betalning och noterar vad du faktiskt betalade.',
      card: 'Hyra, el och vatten bredvid dina prenumerationer, med förfallna räkningar flaggade.',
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
          title: 'Förfallen är en status, inte en gissning',
          body: [
            'En missad räkning försvinner inte i tysthet. Varje obetald räkning ligger kvar i listan över förfallna tills du markerar den som betald, och Recurred skickar en påminnelse dagen efter förfallodagen.'
          ]
        },
        {
          title: 'Räkningar som ändras varje månad',
          body: [
            'El och vatten kostar sällan samma sak två gånger. Notera det faktiska beloppet när du betalar, så följer dina summor och din historik det du verkligen har lagt ut i stället för en uppskattning.'
          ],
          bullets: [
            'En lista för prenumerationer och räkningar',
            'En påminnelse innan varje räkning förfaller, så tidigt du vill',
            'Alla belopp omräknade till en summa i din valuta'
          ]
        },
        {
          title: 'Det som förfaller, på hemskärmen',
          body: [
            'Widgeten Härnäst visar de kommande betalningarna och deras belopp, räkningar inräknade, utan att du öppnar appen.'
          ]
        }
      ],
      limits:
        'Recurred betalar inga räkningar och kopplas inte till din bank eller dina konton hos elbolag och andra leverantörer. Appen påminner dig och håller reda på betalningarna; du betalar räkningen där du brukar.',
      faq: [
        {
          q: 'Kan jag hålla koll på räkningar som ändras varje månad, som el?',
          a: 'Ja. När du markerar räkningen som betald anger du vad den faktiskt kostade. Recurred sparar beloppet för den månaden och håller dina summor korrekta.'
        },
        {
          q: 'Vad händer om jag missar en räkning?',
          a: 'Den ligger kvar i listan över förfallna tills du markerar den som betald, och Recurred påminner dig dagen efter förfallodagen.'
        },
        {
          q: 'Måste jag koppla min bank för att hålla koll på räkningar?',
          a: 'Nej. Recurred kopplas aldrig till din bank. Du lägger till varje räkning en gång och bekräftar betalningarna själv.'
        },
        {
          q: 'Kan appen påminna mig om hyran?',
          a: 'Ja. Lägg till Hyra med förfallodagen, slå på påminnelsen och välj hur många dagar innan du vill få den.'
        }
      ]
    },
    'no-bank-login': {
      metaTitle: 'Prenumerationskoll utan bankinloggning | Recurred',
      metaDescription:
        'Håll koll på prenumerationer utan bankkoppling och konto. Allt stannar på enheten och i ditt iCloud. Lägg till med en mening, ett tryck eller en CSV-fil.',
      name: 'Ingen bankinloggning',
      h1: 'Håll koll på prenumerationer utan att koppla din bank',
      intro:
        'Recurred har ingen bankkoppling och inget konto. Dina prenumerationer stannar på din enhet och i ditt eget iCloud, och de skickas aldrig till oss. Att lägga till dem tar ändå minuter, inte en hel kväll.',
      card: 'Ingen bankkoppling, inget konto, och din lista lämnar aldrig dina enheter och ditt iCloud.',
      alts: [
        'Prenumerationer som Recurred har fyllt i utifrån en mening som beskriver dem',
        'Lägga till en prenumeration i Recurred, med populära tjänster att välja bland',
        'Recurred på iPad med översikten och prenumerationerna sida vid sida'
      ],
      steps: [
        {
          title: 'Beskriv det du betalar',
          text: 'Skriv eller diktera med egna ord, till exempel ”Netflix 15,49 i månaden, gymmet 40 den 1:a”. Apple Intelligence fyller i uppgifterna på din enhet.'
        },
        {
          title: 'Eller välj och importera',
          text: 'Välj bland 1 329 inbyggda tjänster, sök efter vilket företag som helst och få dess riktiga logotyp, eller importera en CSV-fil.'
        },
        {
          title: 'Håll allt i synk, privat',
          text: 'Slå på iCloud-synkning så dyker din lista upp på dina andra enheter, via ditt eget privata iCloud.'
        }
      ],
      sections: [
        {
          title: 'Vad en bankkoppling skulle kosta dig',
          body: [
            'Bankkopplade appar hittar prenumerationer genom att läsa dina transaktioner, vilket betyder att du ger en tredje part åtkomst till dina konton. Recurred går den andra vägen: du berättar en gång vad du betalar, och inga ekonomiska uppgifter lämnar någonsin dina händer.',
            'Baksidan, ärligt talat: Recurred kan inte upptäcka en prenumeration som du har glömt. Ta en snabb titt i Inställningar, under ditt namn och Prenumerationer på din iPhone, och på förra månadens kontoutdrag, så hittar du de flesta.'
          ]
        },
        {
          title: 'Var dina data finns',
          body: [
            'Allt du lägger till sparas på din enhet. Med iCloud-synkning påslagen går det via ditt eget privata iCloud mellan din iPhone, iPad och Mac. Det finns inget Recurred-konto och ingen Recurred-server som lagrar din lista.'
          ],
          bullets: [
            'Ingen reklam, ingen spårning',
            'Anonym användningsdata bara om du själv väljer det',
            'Att söka efter en logotyp på webben skickar bara namnet du skriver, och det kan du stänga av'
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
        'Utan åtkomst till banken kan Recurred inte hitta prenumerationer automatiskt eller märka en betalning som du inte har lagt till. Det är du som har koll på listan.',
      faq: [
        {
          q: 'Finns det en app som håller koll på prenumerationer utan åtkomst till banken?',
          a: 'Ja. Recurred bygger helt på det du själv lägger till, utan bankkoppling och utan konto.'
        },
        {
          q: 'Hittar Recurred mina prenumerationer automatiskt?',
          a: 'Nej. Utan åtkomst till banken går det inte. Men att beskriva dem i en mening, välja från den inbyggda listan eller importera en CSV-fil gör det snabbt att lägga till dem.'
        },
        {
          q: 'Var sparas mina data, och behöver jag ett konto för att synka?',
          a: 'På din enhet, och i ditt eget privata iCloud om du slår på synkning. Inget konto behövs, och dina prenumerationer skickas aldrig till oss.'
        },
        {
          q: 'Kan jag importera mina prenumerationer från ett kalkylark?',
          a: 'Ja. Importera en CSV-fil med kolumner för namn, pris, valuta, faktureringsperiod, startdatum och kategori. Recurred kan också ge dig en färdig prompt för att göra om vilken lista som helst till en sådan fil med ett AI-verktyg.'
        }
      ]
    },
    optimizer: {
      metaTitle: 'Hitta prenumerationer att säga upp med Optimizer | Recurred',
      metaDescription:
        'Logga hur ofta du använder varje tjänst i en vecka eller några månader. Optimizer visar vad du kan säga upp och vad du kan spara per år. Ingen bankkoppling.',
      name: 'Optimizer',
      h1: 'Se vilka prenumerationer du kan säga upp, och vad du sparar',
      intro:
        'Alla säger att du ska säga upp det du inte använder, men ingen säger hur du vet vad det är. Med Optimizer loggar du hur du faktiskt använder dem under en vald period. Sedan sorteras prenumerationerna efter användning, och du ser vad du sparar per år på att stryka resten.',
      card: 'Logga verklig användning ett tag och se sedan vad du kan stryka och vad du sparar per år.',
      alts: [
        'Optimizer-sammanfattning med den årliga besparingen från avslutade prenumerationer',
        'Staplar med månadens utgifter och årsöversikten i Recurred'
      ],
      steps: [
        {
          title: 'Välj prenumerationer och en period',
          text: 'Välj vad du vill granska och följ det i 1 eller 2 veckor, 1, 3 eller 6 månader eller ett år.'
        },
        {
          title: 'Logga dagarna du använder dem',
          text: 'Tryck på Idag eller på dagar i kalendern. Om du vill kan du få en daglig eller veckovis påminnelse om att logga.'
        },
        {
          title: 'Se resultatet',
          text: 'Varje tjänst bedöms efter hur ofta du använde den. De som knappt eller aldrig används är de du kan stryka.'
        },
        {
          title: 'Stryk och spara rapporten',
          text: 'Markera vad du säger upp för att se den årliga besparingen, och spara rapporten så att du kan titta tillbaka på den.'
        }
      ],
      sections: [
        {
          title: 'Byggt på vad du gjorde, inte vad du minns',
          body: [
            'En månad senare tror de flesta att de använder en tjänst mer än de gör. När du loggar dagarna medan de händer får du underlag att bestämma utifrån, och Optimizer sköter sorteringen.'
          ],
          bullets: [
            'Se direkt vad du använder ofta, ibland eller sällan',
            'Prenumerationer du aldrig öppnade flaggas först',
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
          a: 'Följ dem under en vald period i Optimizer och logga varje dag du använder dem. När perioden är slut ser du vilka du knappt har rört.'
        },
        {
          q: 'Kan Recurred säga upp prenumerationer åt mig?',
          a: 'Nej. Appen visar vad du kan säga upp och vad du skulle spara; du säger upp hos tjänsten och markerar den sedan som avslutad i Recurred.'
        },
        {
          q: 'Hur länge ska jag följa användningen innan jag bestämmer mig?',
          a: 'En månad räcker för de flesta streamingtjänster och appar. För ett gym eller en årsprenumeration ger tre månader en mer rättvis bild.'
        },
        {
          q: 'Följer Optimizer min mobilanvändning automatiskt?',
          a: 'Nej. Recurred ser aldrig vad du gör i andra appar. Du trycker själv på dagarna du använde varje tjänst.'
        }
      ]
    },
    'multi-currency': {
      metaTitle: 'Prenumerationer i flera valutor, en summa | Recurred',
      metaDescription:
        'Ge varje prenumeration sin egen valuta och se en summa i din. 160 valutor, uppdaterade växelkurser, 24 språk. Ingen bankinloggning, fungerar i alla länder.',
      name: 'Valfri valuta',
      h1: 'Håll koll på prenumerationer i alla valutor, se en summa',
      intro:
        'Betalar du en tjänst i dollar, en annan i euro och hyran i kronor? Recurred behåller varje prenumeration i valutan du betalar i och räknar ihop allt i din egen.',
      card: 'Varje prenumeration i sin egen valuta, varje summa i din.',
      alts: [
        'Månadens utgifter, årsöversikten och en uppdelning per valuta',
        'Recurreds startsida med kommande betalningar och prenumerationer'
      ],
      steps: [
        {
          title: 'Ställ in din basvaluta',
          text: 'Recurred utgår från valutan på din enhet. Du kan ändra den när som helst i inställningarna.'
        },
        {
          title: 'Lägg till varje prenumeration så som du betalar den',
          text: 'Välj dess valuta bland 160, så att priset stämmer exakt med ditt kontoutdrag.'
        },
        {
          title: 'Läs av en summa',
          text: 'Månads- och årssummor, kalendern och besparingarna i Optimizer visas alla i din basvaluta.'
        }
      ],
      sections: [
        {
          title: 'Växelkurser som hålls aktuella, även offline',
          body: [
            'Recurred uppdaterar växelkurserna från en tjänst som drivs av appens utvecklare när de är ett dygn gamla. Utan uppkoppling används de senaste kurserna, och appen säger till om de blir inaktuella.'
          ],
          bullets: [
            'En uppdelning av vad du betalar i varje valuta',
            'Fungerar likadant i alla länder, utan bankkoppling',
            'Recurred talar själv 24 språk'
          ]
        },
        {
          title: 'Gjord för dig som lever över gränserna',
          body: [
            'Utlandsboende, studenter utomlands och alla som betalar för tjänster i två länder får en ärlig siffra i stället för att räkna om i huvudet varje gång.'
          ]
        }
      ],
      limits:
        'Recurred räknar bara om för visning och summor. Appen flyttar inga pengar och visar inte de avgifter som din bank lägger på betalningar i utländsk valuta.',
      faq: [
        {
          q: 'Räknas summan om till min valuta?',
          a: 'Ja. Alla summor, diagram och besparingar visas i din basvaluta, medan varje prenumeration behåller sin egen.'
        },
        {
          q: 'Var kommer växelkurserna ifrån?',
          a: 'Från en kurstjänst som drivs av Recurreds utvecklare. De uppdateras när de är ett dygn gamla, och bara kurserna hämtas: inget om dig skickas.'
        },
        {
          q: 'Hur många valutor stöds?',
          a: 'Hundrasextio, från amerikanska dollar och euro till ukrainska hryvnia och indiska rupier.'
        },
        {
          q: 'Fungerar appen utanför USA?',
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
          title: 'Håll fingret mot hemskärmen',
          text: 'Vänta tills apparna börjar vicka och tryck sedan på Redigera och Lägg till widget.'
        },
        {
          title: 'Sök efter Recurred',
          text: 'Välj Härnäst eller Den här månaden och svep till den storlek du vill ha.'
        },
        {
          title: 'Placera den',
          text: 'Tryck på Lägg till widget och dra den dit du vill. Den håller sig uppdaterad av sig själv.'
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
          title: 'Den här månaden: så går månaden',
          body: [
            'Den här månaden visar hur mycket av månadens utgifter som redan har gått ut och vad nästa månad ser ut att kosta.'
          ],
          bullets: [
            'Ljusa, mörka och tonade hemskärmar',
            'Belopp i din basvaluta',
            'Finns även på iPad och på skrivbordet på Mac'
          ]
        }
      ],
      limits:
        'Det finns inga widgetar för låsskärmen än, och widgetarna är till för att titta på, inte för att redigera: ändringar gör du i appen.',
      faq: [
        {
          q: 'Vad visar Recurreds widgetar?',
          a: 'Härnäst visar betalningarna som snart dras, med beloppen. Den här månaden visar hur mycket som har betalats den här månaden och en prognos för nästa månad.'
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
          a: 'Ja, de ingår i den kostnadsfria nedladdningen.'
        }
      ]
    },
    'iphone-duo': {
      metaTitle: 'Prenumerationskoll för iPhone Duo | Recurred',
      metaDescription:
        'Recurred är byggd för iPhone Duo med egna layouter ihopfälld och öppen: hela ytterskärmen och två kolumner som delas vid vikningen. Gratis i App Store.',
      name: 'iPhone Duo',
      h1: 'En prenumerationskoll gjord för iPhone Duo',
      intro:
        'De flesta appar sträcks bara ut på iPhone Duo. Recurred har en layout för varje läge: hela ytterskärmen när den är ihopfälld, och två kolumner som möts precis vid gångjärnet när du fäller upp den.',
      card: 'Egen layout ihopfälld och öppen, med kolumner som delas vid vikningen.',
      alts: [
        'Recurred på en öppen iPhone Duo med månaden och kommande betalningar i två kolumner',
        'Recurred på en ihopfälld iPhone Duo, över hela ytterskärmen',
        'Betalningskalender som visar vilken dag varje prenumeration dras'
      ],
      steps: [
        {
          title: 'Använd den ihopfälld',
          text: 'Ytterskärmen får hela appen, placerad bredvid systemkolumnen, med verktygsfältet längs sidan.'
        },
        {
          title: 'Fäll upp för mer',
          text: 'Hem, Analys och en prenumerations detaljer delas upp i två kolumner som möts exakt vid vikningen.'
        },
        {
          title: 'Vänd den hur du vill',
          text: 'Stående eller liggande, vänster till höger eller höger till vänster: varje läge har sin egen layout.'
        }
      ],
      sections: [
        {
          title: 'Två kolumner, delade vid gångjärnet',
          body: [
            'Öppen visar Recurred din månad bredvid det som förfaller härnäst, och din lista bredvid detaljerna. Inget ligger över vikningen, så ingen av halvorna blir besvärlig att läsa.'
          ]
        },
        {
          title: 'Ihopfälld, utan slösad yta',
          body: [
            'Ytterskärmen är smal och hög, med systemkolumnen längs ena sidan. Recurred anpassar layouten runt den, så att knappar och belopp håller sig borta från klockan och kameran.'
          ]
        },
        {
          title: 'Samma lista på alla dina enheter',
          body: [
            'Allt du lägger till på iPhone Duo finns också på din iPad och Mac, via ditt eget iCloud.'
          ]
        }
      ],
      limits:
        'Layouterna för iPhone Duo kräver den iOS-version som iPhone Duo levereras med. På andra iPhone-modeller använder Recurred sin vanliga iPhone-layout.',
      faq: [
        {
          q: 'Är Recurred optimerad för iPhone Duo?',
          a: 'Ja. Appen har egna layouter för den ihopfällda ytterskärmen och den öppna innerskärmen, bland annat två kolumner som delas vid vikningen.'
        },
        {
          q: 'Vad ändras när jag fäller upp den?',
          a: 'Hem, Analys och prenumerationsdetaljer sprids ut i två kolumner, en på varje sida om gångjärnet, så att du ser mer på en gång.'
        },
        {
          q: 'Synkas mina data mellan iPhone Duo och mina andra enheter?',
          a: 'Ja, via ditt eget privata iCloud, utan något konto att skapa.'
        },
        {
          q: 'Är Recurred gratis på iPhone Duo?',
          a: 'Ja. Det är samma kostnadsfria nedladdning som på alla andra iPhone-modeller, iPad och Mac.'
        }
      ]
    },
    'mac-ipad': {
      metaTitle: 'Prenumerationskoll för Mac, iPad och iPhone | Recurred',
      metaDescription:
        'En äkta Mac-app, plus iPad, iPhone och iPhone Duo, i synk via ditt eget iCloud. En kostnadsfri nedladdning, inget konto att skapa, ingen bank att koppla.',
      name: 'Mac och iPad',
      h1: 'En prenumerationskoll för din Mac, iPad och iPhone',
      intro:
        'Recurred är en äkta app på varje enhet, inte en mobilapp som sträckts ut för att passa. Lägg till en prenumeration på din iPhone så finns den redan på din Mac och iPad, via ditt eget iCloud.',
      card: 'En äkta app på Mac, iPad, iPhone och iPhone Duo, i synk via iCloud.',
      alts: [
        'Recurred som en äkta Mac-app med månaden, kommande betalningar och alla prenumerationer',
        'Recurred på iPad med översikten och prenumerationerna sida vid sida',
        'Recurred på en öppen iPhone Duo med två kolumner'
      ],
      steps: [
        {
          title: 'Hämta en gång',
          text: 'En och samma app i App Store gäller för iPhone, iPad och Mac, utan kostnad.'
        },
        {
          title: 'Slå på iCloud-synkning',
          text: 'På varje enhet, inloggad med samma Apple-konto. Inget Recurred-konto behövs.'
        },
        {
          title: 'Använd den som är närmast',
          text: 'Ändringar på en enhet syns på de andra.'
        }
      ],
      sections: [
        {
          title: 'En riktig Mac-app',
          body: [
            'På macOS 15 eller senare körs Recurred som en äkta Mac-app i ett fönster du kan ändra storlek på, med summor, kalender och lista utspridda över skärmen. Widgetar för skrivbordet ingår.'
          ]
        },
        {
          title: 'Plats att se mer på iPad',
          body: [
            'På iPad ligger översikten, kommande betalningar och prenumerationer sida vid sida, och en prenumerations detaljer öppnas bredvid listan.'
          ],
          bullets: [
            'iPadOS 18 eller senare',
            'Fungerar i Split View och i fönster i Scenhanteraren',
            'Samma lista och inställningar via iCloud'
          ]
        },
        {
          title: 'Och på iPhone Duo',
          body: [
            'Ihopfälld eller öppen får iPhone Duo egna layouter, med två kolumner som delas vid vikningen.'
          ]
        }
      ],
      limits:
        'Synkning kräver iCloud på varje enhet med samma Apple-konto. Det finns ingen version för Android, Windows eller webben.',
      faq: [
        {
          q: 'Finns det en riktig Mac-app?',
          a: 'Ja. Recurred är en äkta Mac-app för macOS 15 eller senare, inte en iPad-app som körs på Mac.'
        },
        {
          q: 'Fungerar iCloud-synkning mellan iPhone, iPad och Mac?',
          a: 'Ja. Slå på synkning på varje enhet med samma Apple-konto, så hålls din lista i synk via ditt privata iCloud.'
        },
        {
          q: 'Måste jag köpa den igen för varje enhet?',
          a: 'Nej. Det är en kostnadsfri nedladdning från App Store för iPhone, iPad och Mac.'
        },
        {
          q: 'Finns det en version för Android eller Windows?',
          a: 'Nej. Recurred är byggd enbart för Apples enheter, för att vara helt inbyggd på var och en.'
        }
      ]
    }
  }
} satisfies FeaturesCopy
