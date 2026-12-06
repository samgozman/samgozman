import type { FeaturesCopy } from './types'

export default {
  hub: {
    metaTitle: 'Funkcje Recurred: menedżer subskrypcji i rachunków',
    metaDescription:
      'Kalendarz płatności, przypomnienia o okresach próbnych, zaległe rachunki, waluty, widżety i Optimizer. iPhone, iPad, Mac, iPhone Duo. Bez dostępu do banku.',
    h1: 'Wszystko, co robi Recurred, funkcja po funkcji',
    intro:
      'Recurred zbiera subskrypcje i rachunki na jednej prywatnej liście, przypomina, zanim pieniądze zejdą z konta, i podpowiada, z czego warto zrezygnować. Wybierz funkcję i zobacz, jak działa.',
    faq: [
      {
        q: 'Czy Recurred jest darmowy?',
        a: 'Tak. Pobierasz go za darmo i nie ma w nim reklam, a żeby pilnować subskrypcji, nie musisz wykupywać kolejnej.'
      },
      {
        q: 'Czy Recurred wymaga logowania do banku?',
        a: 'Nie. Płatności dodajesz samodzielnie: opisujesz je jednym zdaniem (w językach obsługiwanych przez Apple Intelligence), wybierasz z listy popularnych usług albo importujesz plik CSV. Nie trzeba łączyć banku ani zakładać konta.'
      },
      {
        q: 'Na jakich urządzeniach działa Recurred?',
        a: 'Na iPhonie z iOS 18 lub nowszym, na iPhonie Duo (złożonym i rozłożonym), na iPadzie z iPadOS 18 lub nowszym oraz na Macu z macOS 15 lub nowszym. Wystarczy raz pobrać aplikację, a Twój iCloud zsynchronizuje dane na wszystkich urządzeniach.'
      },
      {
        q: 'W jakich językach jest dostępny Recurred?',
        a: 'Recurred jest przetłumaczony na 24 języki i obsługuje 160 walut.'
      }
    ]
  },
  ui: {
    features: 'Funkcje',
    howItWorks: 'Jak to działa',
    limitsTitle: 'Czego Recurred nie robi',
    faqTitle: 'Pytania i odpowiedzi.',
    related: 'Powiązane funkcje',
    allFeatures: 'Zobacz wszystkie funkcje',
    learnMore: 'Dowiedz się więcej',
    ctaTitle: 'Wypróbuj na własnych subskrypcjach.'
  },
  pages: {
    'free-trial-reminders': {
      metaTitle: 'Przypomnienia o końcu okresu próbnego na iPhone’a | Recurred',
      metaDescription:
        'Recurred przypomni Ci, zanim darmowy okres próbny przejdzie w płatną subskrypcję, i pokaże pierwszą płatność w kalendarzu. Bez konta i logowania do banku.',
      name: 'Przypomnienia o okresie próbnym',
      h1: 'Przypomnienia o końcu okresu próbnego, zanim zapłacisz',
      intro:
        'Dodaj okres próbny z datą zakończenia, a Recurred przypomni Ci o nim, zanim przejdzie w płatną subskrypcję. Zdążysz zdecydować, czy ją zostawić, a pierwsza płatność już czeka w kalendarzu.',
      card: 'Przypomnienie przed końcem okresu próbnego, tak wcześnie, jak chcesz.',
      alts: [
        'Dodawanie subskrypcji w Recurred z popularnymi usługami do wyboru',
        'Kalendarz płatności: każda subskrypcja w dniu, w którym pobierana jest opłata',
        'Widżet „Następne” z najbliższymi płatnościami i ich kwotami'
      ],
      steps: [
        {
          title: 'Dodaj okres próbny',
          text: 'Wybierz usługę lub wpisz jej nazwę, a potem podaj, kiedy kończy się okres próbny i ile będzie kosztować później.'
        },
        {
          title: 'Ustal, kiedy ma przyjść przypomnienie',
          text: 'Włącz przypomnienie w dniu końca okresu próbnego albo 1, 2, 3, 7, 14, 30 lub 90 dni wcześniej.'
        },
        {
          title: 'Zdecyduj w porę',
          text: 'Anuluj subskrypcję u dostawcy, zanim zostanie pobrana opłata. Jeśli ją zostawisz, Recurred będzie ją dalej śledzić jako płatną.'
        }
      ],
      sections: [
        {
          title: 'Dlaczego aplikacja, a nie alert w kalendarzu',
          body: [
            'Alert w Kalendarzu czy Przypomnieniach zadziała tylko wtedy, gdy nie zapomnisz go ustawić, a o cenie i tak nic nie wie. A okresów próbnych rozpoczętych na stronie internetowej, na siłowni czy w innym sklepie w ogóle nie znajdziesz w ustawieniach iPhone’a.',
            'W Recurred okres próbny jest na liście razem ze wszystkim, za co płacisz: z datą zakończenia, ceną po jego końcu i przypomnieniem o wybranej przez Ciebie godzinie.'
          ],
          bullets: [
            'Wyraźna etykieta „Okres próbny kończy się jutro” albo „za 3 dni”',
            'Pierwsza płatność po okresie próbnym widoczna w kalendarzu płatności',
            'Działa z okresami próbnymi z App Store i z każdego innego serwisu'
          ]
        },
        {
          title: 'Pierwsza płatność już w Twoim kalendarzu',
          body: [
            'Gdy okres próbny przechodzi w płatną subskrypcję, pierwsza opłata przypada w dniu jego zakończenia. Widać ją w kalendarzu płatności i w sumie za miesiąc, więc Cię nie zaskoczy.'
          ]
        },
        {
          title: 'Także na ekranie początkowym',
          body: [
            'Widżet „Następne” pokazuje nadchodzące płatności, łącznie z pierwszą po okresie próbnym, bez otwierania aplikacji.'
          ]
        }
      ],
      limits:
        'Recurred nie wyszuka za Ciebie okresów próbnych ani ich nie anuluje. Nie ma dostępu do Twoich kont, więc każdy okres próbny dodajesz samodzielnie, a anulujesz go u dostawcy.',
      faq: [
        {
          q: 'Kiedy anulować darmowy okres próbny?',
          a: 'Subskrypcje z App Store zwykle odnawiają się, jeśli nie anulujesz ich najpóźniej 24 godziny przed końcem okresu próbnego. Inne serwisy mają własne zasady. Przypomnienie na 1–3 dni przed końcem daje zapas w obu przypadkach.'
        },
        {
          q: 'Gdzie sprawdzić, kiedy kończą się okresy próbne z App Store?',
          a: 'Na iPhonie otwórz Ustawienia, stuknij w swoje imię i nazwisko, a potem w Subskrypcje. W Recurred masz je w jednym miejscu z okresami próbnymi ze stron internetowych i innych sklepów.'
        },
        {
          q: 'Czy Recurred przypomina automatycznie?',
          a: 'Tak, jeśli włączysz przypomnienie przy danej subskrypcji. Wybierasz, ile dni wcześniej ma przyjść, a godzinę, o której przychodzą wszystkie przypomnienia, ustalasz w Ustawieniach.'
        },
        {
          q: 'Co się dzieje w Recurred, gdy okres próbny się skończy?',
          a: 'Jeśli okres próbny dodano jako część subskrypcji, zamienia się w płatną subskrypcję i odnawia się na liście, dopóki jej nie zakończysz. Samodzielny okres próbny po prostu się kończy.'
        }
      ]
    },
    'payment-calendar': {
      metaTitle: 'Kalendarz płatności subskrypcji na iPhone’a i Maca | Recurred',
      metaDescription:
        'Wszystkie odnowienia i rachunki w jednym kalendarzu, z sumą za miesiąc w Twojej walucie i podglądem kolejnych miesięcy. Widżety, iCloud. Bez dostępu do banku.',
      name: 'Kalendarz płatności',
      h1: 'Kalendarz płatności za subskrypcje i rachunki',
      intro:
        'Recurred pokazuje każdą płatność w dniu, w którym przypada, a nad kalendarzem sumę za miesiąc, nadchodzące kwoty i zaległości, przeliczone na Twoją walutę. Przesuń dalej, a zobaczysz, które miesiące będą drogie.',
      card: 'Każda płatność pod właściwą datą, z sumą za miesiąc i podglądem kolejnych miesięcy.',
      alts: [
        'Kalendarz płatności z ikoną każdej subskrypcji w dniu jej płatności',
        'Widżet „Ten miesiąc” pokazujący, ile już zapłacono w tym miesiącu',
        'Recurred na Macu: miesiąc i wszystkie subskrypcje w jednym oknie'
      ],
      steps: [
        {
          title: 'Dodaj to, za co płacisz',
          text: 'Subskrypcje, czynsz, media, ubezpieczenie: każdą pozycję z ceną, cyklem rozliczeniowym i datą następnej płatności.'
        },
        {
          title: 'Otwórz kalendarz',
          text: 'Przy każdym dniu widać ikony tego, za co wtedy płacisz, a w nagłówku sumę za miesiąc, kwoty nadchodzące i te po terminie.'
        },
        {
          title: 'Zajrzyj w kolejne miesiące',
          text: 'Przewiń do dowolnego miesiąca, nawet dwa lata naprzód, i sprawdź, kiedy nakładają się na siebie roczne subskrypcje i rachunki.'
        }
      ],
      sections: [
        {
          title: 'Drogie miesiące widać z daleka',
          body: [
            'O rocznych subskrypcjach łatwo zapomnieć, dopóki trzy nie przypadną na ten sam tydzień. W kalendarzu widać je pod właściwymi datami, wiele miesięcy wcześniej, obok wszystkich miesięcznych płatności.'
          ],
          bullets: [
            'Cykle miesięczne, roczne, tygodniowe i własne',
            'Rachunki płacone ręcznie, zaległe wyraźnie oznaczone',
            'Kwoty w walucie każdej subskrypcji, sumy w Twojej'
          ]
        },
        {
          title: 'Miesiąc w skrócie, bez otwierania aplikacji',
          body: [
            'Widżet „Ten miesiąc” pokazuje, ile już wydano w tym miesiącu i ile może kosztować następny.'
          ]
        },
        {
          title: 'Ten sam kalendarz na każdym urządzeniu',
          body: [
            'Na iPadzie i Macu jest dość miejsca, by kalendarz stał obok listy i podsumowań. Wszystko synchronizuje się przez Twój iCloud.'
          ]
        }
      ],
      limits:
        'Recurred nie odczytuje wyciągów z banku ani z karty. Kalendarz pokazuje tylko to, co dodasz: czego nie ma na liście, nie będzie też w kalendarzu.',
      faq: [
        {
          q: 'Czy mogę zobaczyć wszystkie odnowienia subskrypcji w jednym kalendarzu?',
          a: 'Tak. Każda subskrypcja i każdy rachunek pojawia się w dniu płatności, a w nagłówku miesiąca widać sumę, to, co jeszcze do zapłaty, i zaległości.'
        },
        {
          q: 'Czy w kalendarzu widać też rachunki, np. czynsz?',
          a: 'Tak. Włącz przy rachunku opcję „Płacę ręcznie”, a pojawi się w kalendarzu jak każda subskrypcja. Gdy termin minie bez zapłaty, rachunek zostanie wyraźnie oznaczony.'
        },
        {
          q: 'Jak daleko do przodu można zajrzeć?',
          a: 'Do dwóch lat w przód i wstecz, miesiąc po miesiącu.'
        },
        {
          q: 'Czy kalendarz synchronizuje się między iPhone’em a Makiem?',
          a: 'Tak, przez Twój prywatny iCloud. Nie trzeba zakładać konta.'
        }
      ]
    },
    'bill-reminders': {
      metaTitle: 'Przypomnienia o rachunkach na iPhone’a | Recurred',
      metaDescription:
        'Czynsz, media i inne rachunki obok subskrypcji. Recurred przypomni o terminie, oznaczy zaległości i zapisze faktyczne kwoty. Bez logowania do banku.',
      name: 'Przypomnienia o rachunkach',
      h1: 'Przypomnienia o rachunkach i zaległych płatnościach',
      intro:
        'Nie wszystko schodzi z konta automatycznie. Przy czynszu, prądzie czy fakturze włącz opcję „Płacę ręcznie”, a Recurred przypomni o terminie, da znać, gdy minie bez zapłaty, i zapisze, ile faktycznie zapłacono.',
      card: 'Czynsz i media obok subskrypcji, a zaległe rachunki wyraźnie oznaczone.',
      alts: [
        'Zaległe rachunki w Recurred, które czekają na oznaczenie jako opłacone',
        'Ekran Start w Recurred z nadchodzącymi płatnościami i wszystkimi subskrypcjami',
        'Widżet „Następne” z najbliższymi płatnościami i ich kwotami'
      ],
      steps: [
        {
          title: 'Dodaj rachunek',
          text: 'Wybierz Czynsz, Prąd, Wodę lub inny rachunek albo wpisz własny, a potem podaj, ile zwykle płacisz i do kiedy.'
        },
        {
          title: 'Włącz „Płacę ręcznie”',
          text: 'Od tej pory Recurred czeka, aż potwierdzisz każdą płatność, i nie zakłada, że poszła sama.'
        },
        {
          title: 'Potwierdź zapłatę',
          text: 'Oznacz rachunek jako opłacony, a jeśli kwota była inna, wpisz faktyczną. Recurred zapisze ją w historii cen.'
        }
      ],
      sections: [
        {
          title: 'Zaległy rachunek zostaje na liście',
          body: [
            'Przegapiony rachunek nie znika po cichu. Czeka na liście płatności po terminie, dopóki nie oznaczysz go jako opłaconego, a dzień po terminie Recurred wysyła przypomnienie.'
          ]
        },
        {
          title: 'Rachunki, które co miesiąc są inne',
          body: [
            'Rachunek za prąd czy wodę rzadko wynosi dwa razy z rzędu tyle samo. Wpisz faktyczną kwotę przy płatności, a sumy i historia pokażą prawdziwe wydatki zamiast szacunków.'
          ],
          bullets: [
            'Jedna lista na subskrypcje i rachunki',
            'Przypomnienie przed terminem każdego rachunku, tak wcześnie, jak chcesz',
            'Wszystkie kwoty przeliczone na jedną sumę w Twojej walucie'
          ]
        },
        {
          title: 'Najbliższe płatności na ekranie początkowym',
          body: [
            'Widżet „Następne” pokazuje najbliższe płatności z kwotami, również rachunki, bez otwierania aplikacji.'
          ]
        }
      ],
      limits:
        'Recurred nie opłaca rachunków i nie łączy się z bankiem ani z kontami u dostawców mediów. Przypomina i prowadzi historię, a rachunek płacisz tam, gdzie zawsze.',
      faq: [
        {
          q: 'Czy da się śledzić rachunki, które co miesiąc są inne, np. za prąd?',
          a: 'Tak. Kiedy oznaczysz rachunek jako opłacony, wpisz, ile faktycznie wyniósł. Recurred zapisze tę kwotę przy danym miesiącu, więc sumy się zgadzają.'
        },
        {
          q: 'Co się stanie, jeśli przegapię rachunek?',
          a: 'Zostanie na liście płatności po terminie, dopóki nie oznaczysz go jako opłaconego, a dzień po terminie Recurred Ci o nim przypomni.'
        },
        {
          q: 'Czy muszę połączyć konto bankowe, żeby śledzić rachunki?',
          a: 'Nie. Recurred nigdy nie łączy się z bankiem. Każdy rachunek dodajesz raz, a płatności potwierdzasz samodzielnie.'
        },
        {
          q: 'Czy Recurred przypomni mi o czynszu?',
          a: 'Tak. Dodaj Czynsz z dniem płatności, włącz przypomnienie i wybierz, ile dni wcześniej ma przyjść.'
        }
      ]
    },
    'no-bank-login': {
      metaTitle: 'Menedżer subskrypcji bez logowania do banku | Recurred',
      metaDescription:
        'Śledź subskrypcje bez łączenia z bankiem i bez konta. Dane zostają na urządzeniu i w iCloud. Subskrypcje dodasz jednym zdaniem, stuknięciem lub z CSV.',
      name: 'Bez logowania do banku',
      h1: 'Menedżer subskrypcji bez dostępu do banku',
      intro:
        'Recurred nie łączy się z bankiem i nie wymaga konta. Subskrypcje zostają na Twoim urządzeniu i w Twoim iCloud, nigdy nie trafiają do nas. A dodanie ich zajmie kilka minut, nie cały wieczór.',
      card: 'Bez łączenia z bankiem i bez konta. Lista nie opuszcza Twoich urządzeń ani iCloud.',
      alts: [
        'Subskrypcje uzupełnione przez Recurred na podstawie zdania, które je opisuje',
        'Dodawanie subskrypcji w Recurred z popularnymi usługami do wyboru',
        'Recurred na iPadzie z podsumowaniem i listą subskrypcji obok siebie'
      ],
      steps: [
        {
          title: 'Opisz, za co płacisz',
          text: 'Napisz lub podyktuj to własnymi słowami, np. „Netflix 15,49 miesięcznie, siłownia 40, płatne 1. dnia miesiąca”. Apple Intelligence uzupełni szczegóły na Twoim urządzeniu (w językach, które obsługuje).'
        },
        {
          title: 'Albo wybierz i zaimportuj',
          text: 'Wybierz jedną z ponad 1000 wbudowanych usług, wyszukaj dowolną firmę z jej prawdziwym logo albo zaimportuj plik CSV.'
        },
        {
          title: 'Prywatna synchronizacja',
          text: 'Włącz synchronizację iCloud, a lista pojawi się na Twoich pozostałych urządzeniach. Wszystko idzie przez Twój prywatny iCloud.'
        }
      ],
      sections: [
        {
          title: 'Ile kosztuje połączenie z bankiem',
          body: [
            'Aplikacje podłączone do banku wyszukują subskrypcje w Twoich transakcjach, a to oznacza, że ktoś z zewnątrz dostaje dostęp do Twoich kont. Recurred działa inaczej: raz wpisujesz, za co płacisz, i żadne dane finansowe nie trafiają w cudze ręce.',
            'Jest jednak jedno „ale”: Recurred nie znajdzie subskrypcji, o której już nie pamiętasz. Większość z nich wyłapiesz, sprawdzając na iPhonie Ustawienia > imię i nazwisko > Subskrypcje oraz przeglądając wyciąg z zeszłego miesiąca.'
          ]
        },
        {
          title: 'Gdzie są Twoje dane',
          body: [
            'Wszystko, co dodasz, jest przechowywane na Twoim urządzeniu. Po włączeniu synchronizacji iCloud dane przechodzą między iPhone’em, iPadem a Makiem przez Twój prywatny iCloud. Nie ma konta Recurred ani serwera Recurred, na którym leżałaby Twoja lista.'
          ],
          bullets: [
            'Bez reklam i śledzenia',
            'Anonimowe dane o użyciu tylko za Twoją zgodą',
            'Wyszukiwanie logo w sieci wysyła tylko wpisaną nazwę i można je wyłączyć'
          ]
        },
        {
          title: 'Większe ekrany, ta sama prywatność',
          body: [
            'Na iPadzie i Macu widzisz naraz więcej z listy i podsumowań, a dane są przechowywane i synchronizowane dokładnie tak samo.'
          ]
        }
      ],
      limits:
        'Bez dostępu do banku Recurred nie wykryje subskrypcji automatycznie ani nie zauważy płatności, której nie dodano. Lista jest w Twoich rękach.',
      faq: [
        {
          q: 'Czy jest aplikacja do śledzenia subskrypcji bez dostępu do banku?',
          a: 'Tak. Recurred działa wyłącznie na podstawie tego, co dodajesz samodzielnie, bez łączenia z bankiem i bez konta.'
        },
        {
          q: 'Czy Recurred sam znajdzie moje subskrypcje?',
          a: 'Nie, bez dostępu do banku to niemożliwe. Za to dodawanie idzie szybko: wystarczy opisać subskrypcje jednym zdaniem (w językach obsługiwanych przez Apple Intelligence), wybrać je z wbudowanej listy albo zaimportować plik CSV.'
        },
        {
          q: 'Gdzie są przechowywane moje dane i czy do synchronizacji potrzebne jest konto?',
          a: 'Na Twoim urządzeniu, a jeśli włączysz synchronizację, także w Twoim prywatnym iCloud. Konto nie jest potrzebne, a Twoje subskrypcje nigdy do nas nie trafiają.'
        },
        {
          q: 'Czy mogę zaimportować subskrypcje z arkusza kalkulacyjnego?',
          a: 'Tak. Zaimportuj plik CSV z kolumnami: nazwa, cena, waluta, cykl rozliczeniowy, data rozpoczęcia i kategoria. Recurred podsunie Ci też gotowy prompt, dzięki któremu dowolne narzędzie AI zamieni Twoją listę w taki plik.'
        }
      ]
    },
    optimizer: {
      metaTitle: 'Które subskrypcje anulować? Optimizer w Recurred na iPhone’a',
      metaDescription:
        'Przez tydzień lub kilka miesięcy zapisuj, jak często używasz subskrypcji. Optimizer pokaże, co anulować i ile zaoszczędzisz rocznie. Bez logowania do banku.',
      name: 'Optimizer',
      h1: 'Sprawdź, które subskrypcje anulować i ile zaoszczędzisz',
      intro:
        'Każdy radzi anulować nieużywane subskrypcje, ale nikt nie mówi, jak je rozpoznać. W Optimizerze przez wybrany czas zapisujesz, kiedy z nich korzystasz, a potem widzisz, które są zbędne i ile rocznie zaoszczędzisz bez nich.',
      card: 'Przez jakiś czas zapisuj, z czego korzystasz, a potem sprawdź, co anulować i ile zaoszczędzisz rocznie.',
      alts: [
        'Podsumowanie Optimizera z roczną oszczędnością dzięki anulowanym subskrypcjom',
        'Słupki miesięcznych wydatków i podsumowanie roczne w Recurred'
      ],
      steps: [
        {
          title: 'Wybierz subskrypcje i okres',
          text: 'Wybierz, co chcesz sprawdzić, i ustaw okres: 1 lub 2 tygodnie, 1, 3 lub 6 miesięcy albo rok.'
        },
        {
          title: 'Zaznaczaj dni, w których z nich korzystasz',
          text: 'Stuknij Dzisiaj albo zaznacz dni w kalendarzu. Jeśli chcesz, Recurred będzie Ci o tym przypominać codziennie lub co tydzień.'
        },
        {
          title: 'Sprawdź wynik',
          text: 'Każda usługa dostaje ocenę zależnie od tego, jak często z niej korzystasz. Do anulowania nadają się te, po które sięgasz rzadko lub wcale.'
        },
        {
          title: 'Zrezygnuj i zachowaj raport',
          text: 'Zaznacz, co anulujesz, a zobaczysz roczną oszczędność. Raport zostaje, więc możesz do niego wrócić.'
        }
      ],
      sections: [
        {
          title: 'Liczy się to, co robisz, a nie to, co pamiętasz',
          body: [
            'Po miesiącu większość z nas jest przekonana, że korzysta z usługi częściej niż w rzeczywistości. Gdy zapisujesz dni na bieżąco, masz twarde dane do decyzji, a uporządkowaniem zajmie się Optimizer.'
          ],
          bullets: [
            'Podział na często, średnio i rzadko używane',
            'Nieużywane subskrypcje na samej górze',
            'Roczna oszczędność w Twojej walucie'
          ]
        },
        {
          title: 'Różnica widoczna w rocznej sumie',
          body: [
            'Gdy zakończysz subskrypcję, miesięczne słupki i roczne sumy w Analityce spadną, więc oszczędność widać czarno na białym.'
          ]
        }
      ],
      limits:
        'Recurred nie obserwuje, jak korzystasz z aplikacji, i niczego za Ciebie nie anuluje. Użycie zapisujesz samodzielnie, a subskrypcje anulujesz u poszczególnych dostawców.',
      faq: [
        {
          q: 'Jak sprawdzić, z których subskrypcji nie korzystam?',
          a: 'Dodaj je do Optimizera na wybrany czas i zaznaczaj każdy dzień, w którym z nich korzystasz. Na koniec zobaczysz, po które prawie nie sięgasz.'
        },
        {
          q: 'Czy Recurred może anulować subskrypcje za mnie?',
          a: 'Nie. Pokazuje, co anulować i ile na tym zaoszczędzisz. Samą subskrypcję anulujesz u dostawcy, a potem oznaczasz ją w Recurred jako zakończoną.'
        },
        {
          q: 'Jak długo zbierać dane, zanim zdecyduję?',
          a: 'Przy większości serwisów streamingowych i subskrypcji aplikacji wystarczy miesiąc. W przypadku siłowni albo subskrypcji rocznej lepiej dać sobie trzy miesiące, wtedy obraz będzie pełniejszy.'
        },
        {
          q: 'Czy Optimizer sam śledzi, jak korzystam z telefonu?',
          a: 'Nie. Recurred nigdy nie sprawdza, co robisz w innych aplikacjach. To Ty zaznaczasz dni, w których korzystasz z każdej usługi.'
        }
      ]
    },
    'multi-currency': {
      metaTitle: 'Menedżer subskrypcji w wielu walutach na iPhone’a | Recurred',
      metaDescription:
        'Każda subskrypcja we własnej walucie, jedna suma w Twojej. 160 walut, aktualne kursy, 24 języki. Bez logowania do banku, działa w każdym kraju.',
      name: 'Wiele walut',
      h1: 'Subskrypcje w dowolnej walucie, jedna suma w Twojej',
      intro:
        'Płacisz za jedną usługę w dolarach, za inną w euro, a czynsz w złotych? Recurred zapisuje każdą subskrypcję w walucie, w której za nią płacisz, a wszystko sumuje w Twojej.',
      card: 'Każda subskrypcja we własnej walucie, wszystkie sumy w Twojej.',
      alts: [
        'Miesięczne wydatki, podsumowanie roczne i podział według walut',
        'Ekran Start w Recurred z nadchodzącymi płatnościami i subskrypcjami'
      ],
      steps: [
        {
          title: 'Ustaw walutę bazową',
          text: 'Na start Recurred bierze walutę z ustawień urządzenia. Zmienisz ją w każdej chwili w Ustawieniach.'
        },
        {
          title: 'Dodaj subskrypcję w walucie, w której płacisz',
          text: 'Wybierz jedną ze 160 walut, żeby cena co do grosza zgadzała się z wyciągiem.'
        },
        {
          title: 'Jedna suma w Twojej walucie',
          text: 'Sumy za miesiąc i rok, kalendarz i oszczędności w Optimizerze widzisz w swojej walucie bazowej.'
        }
      ],
      sections: [
        {
          title: 'Aktualne kursy, także offline',
          body: [
            'Recurred pobiera kursy wymiany z serwisu prowadzonego przez jego twórcę i odświeża je, gdy mają już dobę. Bez internetu korzysta z ostatnio pobranych kursów i informuje, gdy się zdezaktualizują.'
          ],
          bullets: [
            'Podział wydatków na waluty',
            'Działa tak samo w każdym kraju, bez łączenia z bankiem',
            'Recurred jest dostępny w 24 językach'
          ]
        },
        {
          title: 'Dla tych, którzy żyją na dwa kraje',
          body: [
            'Emigranci, studenci za granicą i wszyscy, którzy płacą za usługi w dwóch krajach, widzą jedną konkretną sumę i nie muszą za każdym razem przeliczać w pamięci.'
          ]
        }
      ],
      limits:
        'Recurred przelicza kwoty tylko na potrzeby wyświetlania i sum. Nie przesyła pieniędzy i nie pokazuje opłat, które Twój bank dolicza do płatności zagranicznych.',
      faq: [
        {
          q: 'Czy Recurred przelicza sumę na moją walutę?',
          a: 'Tak. Wszystkie sumy, wykresy i oszczędności widzisz w swojej walucie bazowej, a każda subskrypcja zachowuje własną.'
        },
        {
          q: 'Skąd pochodzą kursy wymiany?',
          a: 'Z serwisu kursów walut prowadzonego przez twórcę Recurred. Kursy odświeżają się, gdy mają już dobę. Aplikacja pobiera tylko kursy i nie wysyła żadnych informacji o Tobie.'
        },
        {
          q: 'Ile walut obsługuje Recurred?',
          a: '160, od dolara amerykańskiego i euro po hrywnę ukraińską i rupię indyjską.'
        },
        {
          q: 'Czy działa poza Polską?',
          a: 'Tak. Nie wymaga połączenia z bankiem, więc działa tak samo w każdym kraju, w 24 językach.'
        }
      ]
    },
    widgets: {
      metaTitle: 'Widżety subskrypcji na iPhone’a: Następne i Ten miesiąc',
      metaDescription:
        'Najbliższe płatności i wydatki z tego miesiąca na ekranie początkowym. Co pokazują widżety „Następne” i „Ten miesiąc”, jakie mają rozmiary i jak je dodać.',
      name: 'Widżety',
      h1: 'Widżety subskrypcji na ekran początkowy',
      intro:
        'Widżety Recurred pokazują, co zaraz zejdzie z konta i jak wygląda ten miesiąc, bez otwierania aplikacji. „Następne” jest mały lub średni, „Ten miesiąc” – średni.',
      card: 'Najbliższe płatności i wydatki z tego miesiąca prosto na ekranie początkowym.',
      alts: [
        'Widżet „Następne” z trzema najbliższymi płatnościami i ich kwotami',
        'Widżet „Ten miesiąc” pokazujący, ile już zapłacono',
        'Ekran Start w Recurred z nadchodzącymi płatnościami i subskrypcjami'
      ],
      steps: [
        {
          title: 'Dotknij i przytrzymaj ekran początkowy',
          text: 'Poczekaj, aż aplikacje zaczną się poruszać, i stuknij w Edycja, a następnie w Dodaj widżet.'
        },
        {
          title: 'Wyszukaj Recurred',
          text: 'Wybierz „Następne” lub „Ten miesiąc” i przesuwaj palcem, aż znajdziesz odpowiedni rozmiar.'
        },
        {
          title: 'Umieść widżet',
          text: 'Stuknij w Dodaj widżet i przeciągnij go w dowolne miejsce. Widżet sam się aktualizuje.'
        }
      ],
      sections: [
        {
          title: '„Następne”: najbliższe płatności',
          body: [
            'Mały widżet pokazuje wszystko, co przypada na najbliższy dzień płatności, wraz z kwotą. Średni wymienia trzy najbliższe płatności z nazwami i kwotami.'
          ]
        },
        {
          title: '„Ten miesiąc”: wydatki na bieżąco',
          body: [
            'Widżet „Ten miesiąc” pokazuje, jaką część wydatków w tym miesiącu już zapłacono i ile może kosztować następny.'
          ],
          bullets: [
            'Jasny, ciemny i jednobarwny ekran początkowy',
            'Kwoty w Twojej walucie bazowej',
            'Także na iPadzie i na biurku Maca'
          ]
        }
      ],
      limits:
        'Widżetów na ekran blokady jeszcze nie ma, a te na ekranie początkowym służą tylko do podglądu: zmiany wprowadzasz w aplikacji.',
      faq: [
        {
          q: 'Co pokazują widżety Recurred?',
          a: '„Następne” pokazuje najbliższe płatności z kwotami. „Ten miesiąc” podaje, ile już zapłacono w tym miesiącu, i prognozuje wydatki na kolejny.'
        },
        {
          q: 'W jakich rozmiarach są widżety?',
          a: 'Widżet „Następne” jest dostępny w rozmiarze małym i średnim, a „Ten miesiąc” w średnim.'
        },
        {
          q: 'Czy są widżety na ekran blokady?',
          a: 'Jeszcze nie. Oba widżety są przeznaczone na ekran początkowy iPhone’a i iPada oraz na biurko Maca.'
        },
        {
          q: 'Czy widżety są darmowe?',
          a: 'Tak, są w aplikacji, którą pobierasz za darmo.'
        }
      ]
    },
    'iphone-duo': {
      metaTitle: 'Menedżer subskrypcji na iPhone’a Duo | Recurred',
      metaDescription:
        'Recurred ma osobne układy dla złożonego i rozłożonego iPhone’a Duo: cały ekran zewnętrzny i dwie kolumny rozdzielone na zgięciu. Za darmo w App Store.',
      name: 'iPhone Duo',
      h1: 'Menedżer subskrypcji stworzony dla iPhone’a Duo',
      intro:
        'Większość aplikacji na iPhonie Duo po prostu się rozciąga. Recurred ma własne układy: po złożeniu zajmuje cały ekran zewnętrzny, a po rozłożeniu dzieli się na dwie kolumny stykające się dokładnie na zawiasie.',
      card: 'Osobny układ po złożeniu i po rozłożeniu, z kolumnami rozdzielonymi na zgięciu.',
      alts: [
        'Recurred na rozłożonym iPhonie Duo z miesiącem i nadchodzącymi płatnościami w dwóch kolumnach',
        'Recurred na złożonym iPhonie Duo, na całym ekranie zewnętrznym',
        'Kalendarz płatności: każda subskrypcja w dniu, w którym pobierana jest opłata'
      ],
      steps: [
        {
          title: 'Korzystaj po złożeniu',
          text: 'Na ekranie zewnętrznym masz całą aplikację, ułożoną obok kolumny systemowej, z paskiem narzędzi z boku.'
        },
        {
          title: 'Rozłóż i zobacz więcej',
          text: 'Start, Analityka i szczegóły subskrypcji dzielą się na dwie kolumny, które stykają się dokładnie na zgięciu.'
        },
        {
          title: 'Obracaj, jak chcesz',
          text: 'Pionowo czy poziomo, od lewej do prawej czy od prawej do lewej: każde ułożenie ma własny układ.'
        }
      ],
      sections: [
        {
          title: 'Dwie kolumny, podział na zawiasie',
          body: [
            'Po rozłożeniu Recurred pokazuje Twój miesiąc obok najbliższych płatności, a listę obok szczegółów. Nic nie wypada na zgięciu, więc obie połowy czyta się wygodnie.'
          ]
        },
        {
          title: 'Po złożeniu bez straty miejsca',
          body: [
            'Ekran zewnętrzny jest wąski i wysoki, z kolumną systemową wzdłuż jednego boku. Recurred układa się wokół niej, więc przyciski i kwoty nie nachodzą na zegar ani aparat.'
          ]
        },
        {
          title: 'Ta sama lista na wszystkich urządzeniach',
          body: [
            'Wszystko, co dodasz na iPhonie Duo, jest też na iPadzie i Macu, przez Twój iCloud.'
          ]
        }
      ],
      limits:
        'Układy dla iPhone’a Duo wymagają wersji iOS, z którą iPhone Duo trafia do sprzedaży. Na innych iPhone’ach Recurred używa zwykłego układu dla iPhone’a.',
      faq: [
        {
          q: 'Czy Recurred jest zoptymalizowany pod iPhone’a Duo?',
          a: 'Tak. Ma osobne układy dla ekranu zewnętrznego po złożeniu i wewnętrznego po rozłożeniu, w tym dwie kolumny rozdzielone na zgięciu.'
        },
        {
          q: 'Co się zmienia po rozłożeniu?',
          a: 'Start, Analityka i szczegóły subskrypcji rozkładają się na dwie kolumny, po jednej z każdej strony zawiasu, więc widzisz więcej naraz.'
        },
        {
          q: 'Czy dane synchronizują się między iPhone’em Duo a innymi urządzeniami?',
          a: 'Tak, przez Twój prywatny iCloud, bez zakładania konta.'
        },
        {
          q: 'Czy Recurred na iPhone’a Duo jest darmowy?',
          a: 'Tak. Pobierasz go za darmo, tak samo jak na każdego innego iPhone’a, iPada i Maca.'
        }
      ]
    },
    'mac-ipad': {
      metaTitle: 'Menedżer subskrypcji na Maca, iPada i iPhone’a | Recurred',
      metaDescription:
        'Natywna aplikacja na Maca, a do tego iPad, iPhone i iPhone Duo, zsynchronizowane przez iCloud. Pobierasz raz i za darmo, bez konta i łączenia z bankiem.',
      name: 'Mac i iPad',
      h1: 'Jeden menedżer subskrypcji na Maca, iPada i iPhone’a',
      intro:
        'Recurred to natywna aplikacja na każdym urządzeniu, a nie rozciągnięta aplikacja z telefonu. Subskrypcja dodana na iPhonie od razu pojawia się na Macu i iPadzie, dzięki Twojemu iCloud.',
      card: 'Natywna aplikacja na Maca, iPada, iPhone’a i iPhone’a Duo, zsynchronizowana przez iCloud.',
      alts: [
        'Recurred jako natywna aplikacja na Maca z miesiącem, nadchodzącymi płatnościami i wszystkimi subskrypcjami',
        'Recurred na iPadzie z podsumowaniem i listą subskrypcji obok siebie',
        'Recurred na rozłożonym iPhonie Duo z dwiema kolumnami'
      ],
      steps: [
        {
          title: 'Pobierz raz',
          text: 'Jedna aplikacja w App Store na iPhone’a, iPada i Maca, za darmo.'
        },
        {
          title: 'Włącz synchronizację iCloud',
          text: 'Na każdym urządzeniu zalogowanym na to samo Konto Apple. Nie musisz zakładać konta w Recurred.'
        },
        {
          title: 'Korzystaj z tego, co masz pod ręką',
          text: 'Zmiany na jednym urządzeniu pojawiają się na pozostałych.'
        }
      ],
      sections: [
        {
          title: 'Prawdziwa aplikacja na Maca',
          body: [
            'W systemie macOS 15 lub nowszym Recurred działa jako natywna aplikacja w oknie, którego rozmiar możesz zmieniać, a sumy, kalendarz i lista mieszczą się obok siebie na ekranie. Do tego widżety na biurko.'
          ]
        },
        {
          title: 'Więcej miejsca na iPadzie',
          body: [
            'Na iPadzie podsumowanie, nadchodzące płatności i subskrypcje są obok siebie, a szczegóły subskrypcji otwierają się obok listy.'
          ],
          bullets: [
            'iPadOS 18 lub nowszy',
            'Ta sama lista i ustawienia dzięki iCloud'
          ]
        },
        {
          title: 'A także na iPhonie Duo',
          body: [
            'Na złożonym i rozłożonym iPhonie Duo Recurred ma osobne układy, z dwiema kolumnami rozdzielonymi na zgięciu.'
          ]
        }
      ],
      limits:
        'Synchronizacja wymaga iCloud na każdym urządzeniu z tym samym Kontem Apple. Nie ma wersji na Androida, Windowsa ani w przeglądarce.',
      faq: [
        {
          q: 'Czy Recurred ma prawdziwą aplikację na Maca?',
          a: 'Tak. Recurred to natywna aplikacja na Maca dla macOS 15 lub nowszego, a nie aplikacja z iPada uruchomiona na Macu.'
        },
        {
          q: 'Czy synchronizacja iCloud działa między iPhone’em, iPadem a Makiem?',
          a: 'Tak. Włącz synchronizację na każdym urządzeniu z tym samym Kontem Apple, a lista będzie wszędzie taka sama dzięki Twojemu prywatnemu iCloud.'
        },
        {
          q: 'Czy muszę kupować aplikację osobno na każde urządzenie?',
          a: 'Nie. Pobierasz ją raz, za darmo, z App Store na iPhone’a, iPada i Maca.'
        },
        {
          q: 'Czy jest wersja na Androida lub Windowsa?',
          a: 'Nie. Recurred powstaje wyłącznie na urządzenia Apple, by na każdym być w pełni natywną aplikacją.'
        }
      ]
    }
  }
} satisfies FeaturesCopy
