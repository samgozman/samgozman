import type { FeaturesCopy } from './types'

export default {
  hub: {
    metaTitle: 'Funkcje Recurred: menedżer subskrypcji i rachunków',
    metaDescription:
      'Kalendarz płatności, okresy próbne, zaległe rachunki, dowolna waluta, widżety i Optimizer. iPhone, iPad, Mac i iPhone Duo. Bez logowania do banku.',
    h1: 'Wszystko, co robi Recurred, funkcja po funkcji',
    intro:
      'Recurred trzyma subskrypcje i rachunki na jednej prywatnej liście, przypomina, zanim pieniądze znikną z konta, i pokazuje, co warto anulować. Wybierz funkcję, by zobaczyć, jak działa.',
    faq: [
      {
        q: 'Czy Recurred jest bezpłatny?',
        a: 'Tak. Recurred pobierzesz bezpłatnie i nie ma w nim reklam. Nie potrzebujesz subskrypcji, żeby pilnować subskrypcji.'
      },
      {
        q: 'Czy Recurred wymaga logowania do banku?',
        a: 'Nie. To, za co płacisz, dodajesz samodzielnie: jednym zdaniem w języku obsługiwanym przez Apple Intelligence, z listy popularnych usług albo z pliku CSV. Nie łączysz banku i nie zakładasz konta.'
      },
      {
        q: 'Na jakich urządzeniach działa Recurred?',
        a: 'Na iPhonie z iOS 18 lub nowszym, na iPhonie Duo złożonym i otwartym, na iPadzie z iPadOS 18 lub nowszym oraz na Macu z macOS 15 lub nowszym. Jedno pobranie wystarczy na wszystkie, a Twój iCloud synchronizuje je ze sobą.'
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
      metaTitle: 'Przypomnienie o końcu okresu próbnego na iPhone’a | Recurred',
      metaDescription:
        'Przypomnienie, zanim darmowy okres próbny zmieni się w płatny plan, i pierwsza płatność w kalendarzu. Bez konta i logowania do banku. Za darmo w App Store.',
      name: 'Przypomnienia o okresie próbnym',
      h1: 'Przypomnienie o końcu okresu próbnego, zanim zapłacisz',
      intro:
        'Dodaj darmowy okres próbny z datą jego końca, a Recurred przypomni Ci o nim, zanim zmieni się w płatny plan. Zdążysz zdecydować, czy go zatrzymać, a pierwsza płatność i tak czeka w kalendarzu.',
      card: 'Przypomnienie, zanim okres próbny stanie się płatnością, tak wcześnie, jak potrzebujesz.',
      alts: [
        'Dodawanie subskrypcji w Recurred z popularnymi usługami do wyboru',
        'Kalendarz płatności pokazujący, w którym dniu płatna jest każda subskrypcja',
        'Widżet „Następne” z najbliższymi płatnościami i ich cenami'
      ],
      steps: [
        {
          title: 'Dodaj okres próbny',
          text: 'Wybierz usługę albo wpisz jej nazwę, a potem podaj dzień końca okresu próbnego i cenę, która obowiązuje po nim.'
        },
        {
          title: 'Wybierz, kiedy dostać przypomnienie',
          text: 'Włącz przypomnienie: w tym samym dniu albo 1, 2, 3, 7, 14, 30 lub 90 dni wcześniej.'
        },
        {
          title: 'Zdecyduj na czas',
          text: 'Anuluj w usłudze, zanim pobierze opłatę, albo zostań przy niej, a Recurred będzie ją odtąd śledzić jako płatny plan.'
        }
      ],
      sections: [
        {
          title: 'Dlaczego aplikacja, a nie alarm w kalendarzu',
          body: [
            'Alert w Kalendarzu czy Przypomnieniach istnieje tylko wtedy, gdy pamiętasz, żeby go utworzyć, i nic nie wie o cenie. Okresy próbne rozpoczęte na stronie internetowej, na siłowni albo w innym sklepie w ogóle nie pojawiają się w ustawieniach iPhone’a.',
            'W Recurred okres próbny stoi obok wszystkiego, za co płacisz: z datą końca, ceną, która po nim obowiązuje, i przypomnieniem o wybranej przez Ciebie porze dnia.'
          ],
          bullets: [
            'Każdy okres próbny z dopiskiem „Okres próbny kończy się jutro” lub „za 3 dni”, żeby rzucał się w oczy',
            'Pierwsza płatność po okresie próbnym widoczna w kalendarzu płatności',
            'Działa z okresami próbnymi z App Store i z każdej innej usługi'
          ]
        },
        {
          title: 'Pierwsza płatność już w Twoim kalendarzu',
          body: [
            'Okres próbny, który zmienia się w płatny plan, zaczyna naliczać opłaty w dniu, w którym się kończy. Ta płatność pojawia się w kalendarzu płatności i w sumie miesiąca, więc widzisz ją, zanim nadejdzie.'
          ]
        },
        {
          title: 'Także na ekranie początkowym',
          body: [
            'Widżet „Następne” pokazuje najbliższe płatności bez otwierania aplikacji, w tym pierwszą płatność po okresie próbnym.'
          ]
        }
      ],
      limits:
        'Recurred nie wyszukuje za Ciebie okresów próbnych ani ich nie anuluje. Nie ma dostępu do Twoich kont, więc każdy okres próbny dodajesz samodzielnie i anulujesz go w danej usłudze.',
      faq: [
        {
          q: 'Kiedy anulować darmowy okres próbny?',
          a: 'Większość subskrypcji z App Store odnawia się, jeśli nie anulujesz ich co najmniej 24 godziny przed końcem okresu próbnego, a inne usługi mają własne zasady. Przypomnienie od 1 do 3 dni przed końcem daje zapas w każdym przypadku.'
        },
        {
          q: 'Gdzie sprawdzić, kiedy kończą się okresy próbne z App Store?',
          a: 'Na iPhonie otwórz Ustawienia, stuknij w swoje imię i nazwisko, a następnie w Subskrypcje. W Recurred trzymasz je razem z okresami próbnymi ze stron internetowych i innych sklepów.'
        },
        {
          q: 'Czy Recurred przypomina automatycznie?',
          a: 'Tak, gdy włączysz przypomnienie dla subskrypcji. Wybierasz, ile dni wcześniej, a w Ustawieniach ustawiasz jedną porę dnia dla wszystkich przypomnień.'
        },
        {
          q: 'Co dzieje się w Recurred po końcu okresu próbnego?',
          a: 'Okres próbny dodany jako część planu staje się tym płatnym planem i odnawia się na liście, dopóki go nie zakończysz. Samodzielny okres próbny po prostu się kończy.'
        }
      ]
    },
    'payment-calendar': {
      metaTitle: 'Kalendarz płatności subskrypcji na iPhone’a i Maca | Recurred',
      metaDescription:
        'Wszystkie odnowienia i rachunki w jednym kalendarzu, z sumą miesiąca w Twojej walucie. Miesiące do przodu, widżety, iCloud. Bez logowania do banku.',
      name: 'Kalendarz płatności',
      h1: 'Kalendarz płatności dla wszystkich subskrypcji i rachunków',
      intro:
        'Recurred umieszcza każdą płatność w dniu, w którym przypada, z sumą miesiąca, tym, co jeszcze nadchodzi, i tym, co jest po terminie, w przeliczeniu na Twoją walutę. Przesuń dalej, by zobaczyć, które miesiące będą drogie.',
      card: 'Każda płatność w swoim dniu, z sumą miesiąca i podglądem kolejnych miesięcy.',
      alts: [
        'Kalendarz płatności z ikoną każdej subskrypcji w dniu jej płatności',
        'Widżet „Ten miesiąc” pokazujący, ile z miesiąca już zapłacono',
        'Recurred na Macu z miesiącem i wszystkimi subskrypcjami w jednym oknie'
      ],
      steps: [
        {
          title: 'Dodaj to, za co płacisz',
          text: 'Subskrypcje, czynsz, media, ubezpieczenie: każda pozycja z ceną, cyklem rozliczeniowym i datą następnej płatności.'
        },
        {
          title: 'Otwórz kalendarz',
          text: 'Każdy dzień pokazuje ikony tego, co jest wtedy płatne, a nagłówek sumę miesiąca, kwoty nadchodzące i te po terminie.'
        },
        {
          title: 'Spójrz w przyszłość',
          text: 'Przesuń do dowolnego miesiąca, nawet dwa lata do przodu, by zobaczyć, kiedy kumulują się roczne plany i rachunki.'
        }
      ],
      sections: [
        {
          title: 'Drogie miesiące widać z daleka',
          body: [
            'O rocznych planach łatwo zapomnieć, dopóki trzy z nich nie przypadną w tym samym tygodniu. W kalendarzu widnieją w swoich faktycznych dniach, z wielomiesięcznym wyprzedzeniem, obok każdej miesięcznej płatności.'
          ],
          bullets: [
            'Cykle miesięczne, roczne, tygodniowe i własne',
            'Rachunki płacone ręcznie, z oznaczeniem tych po terminie',
            'Kwoty w walucie każdej subskrypcji, sumy w Twojej'
          ]
        },
        {
          title: 'Miesiąc w skrócie, bez otwierania aplikacji',
          body: [
            'Widżet „Ten miesiąc” pokazuje, ile już wydano w tym miesiącu i ile zapowiada się na następny.'
          ]
        },
        {
          title: 'Ten sam kalendarz na każdym urządzeniu',
          body: [
            'Na iPadzie i Macu kalendarz mieści się obok listy i podsumowań. Wszystko synchronizuje się przez Twój własny iCloud.'
          ]
        }
      ],
      limits:
        'Recurred nie odczytuje wyciągów z banku ani z karty. Kalendarz pokazuje to, co dodasz, więc jest tak kompletny jak Twoja lista.',
      faq: [
        {
          q: 'Czy mogę zobaczyć wszystkie odnowienia subskrypcji w jednym kalendarzu?',
          a: 'Tak. Każda subskrypcja i każdy rachunek pojawia się w dniu płatności, a nagłówek miesiąca podaje sumę, to, co jeszcze nadejdzie, i wszystko, co jest po terminie.'
        },
        {
          q: 'Czy kalendarz obejmuje rachunki, na przykład czynsz?',
          a: 'Tak. Oznacz rachunek jako płacony ręcznie, a pojawi się w kalendarzu jak każda subskrypcja i zostanie oznaczony, gdy jego termin minie bez zapłaty.'
        },
        {
          q: 'Jak daleko w przód mogę zajrzeć?',
          a: 'Nawet dwa lata w przód i wstecz, miesiąc po miesiącu.'
        },
        {
          q: 'Czy kalendarz synchronizuje się między iPhone’em a Makiem?',
          a: 'Tak, przez Twój własny, prywatny iCloud. Nie trzeba zakładać konta.'
        }
      ]
    },
    'bill-reminders': {
      metaTitle: 'Przypomnienia o rachunkach na iPhone’a | Recurred',
      metaDescription:
        'Czynsz, media i inne rachunki obok subskrypcji. Przypomnienia, płatności po terminie i faktyczne kwoty każdego rachunku. Bez logowania do banku.',
      name: 'Przypomnienia o rachunkach',
      h1: 'Przypomnienia o rachunkach, które zauważą brak zapłaty',
      intro:
        'Niektóre rachunki same się nie opłacą. Oznacz czynsz, prąd albo fakturę jako płacone ręcznie, a Recurred przypomni Ci przed terminem, da znać, gdy termin minie bez zapłaty, i zapisze, ile faktycznie zapłacono.',
      card: 'Czynsz i media obok subskrypcji, z wyraźnie oznaczonymi rachunkami po terminie.',
      alts: [
        'Rachunki po terminie w Recurred czekające na oznaczenie jako opłacone',
        'Ekran Start w Recurred z nadchodzącymi płatnościami i wszystkimi subskrypcjami',
        'Widżet „Następne” z najbliższymi płatnościami i ich cenami'
      ],
      steps: [
        {
          title: 'Dodaj rachunek',
          text: 'Wybierz Czynsz, Prąd, Wodę lub inny rachunek albo wpisz własny, z typową kwotą i terminem płatności.'
        },
        {
          title: 'Oznacz go jako płacony ręcznie',
          text: 'Wtedy Recurred czeka, aż potwierdzisz każdą płatność, zamiast zakładać, że przeszła.'
        },
        {
          title: 'Potwierdź, ile zapłacono',
          text: 'Gdy oznaczasz rachunek jako opłacony, wpisz rzeczywistą kwotę, jeśli się zmieniła. Recurred zapisze ją w historii cen rachunku.'
        }
      ],
      sections: [
        {
          title: 'Po terminie to fakt, a nie domysł',
          body: [
            'Pominięty rachunek nie znika po cichu. Każda niezapłacona płatność zostaje na liście płatności po terminie, dopóki nie oznaczysz jej jako opłaconej, a dzień po terminie Recurred wysyła przypomnienie.'
          ]
        },
        {
          title: 'Rachunki, które co miesiąc są inne',
          body: [
            'Rachunek za prąd czy wodę rzadko bywa dwa miesiące z rzędu taki sam. Wpisz rzeczywistą kwotę przy płatności, a sumy i historia pokażą to, co naprawdę wydano, a nie szacunki.'
          ],
          bullets: [
            'Jedna lista na subskrypcje i rachunki',
            'Przypomnienie przed terminem każdego rachunku, tak wcześnie, jak chcesz',
            'Wszystkie kwoty przeliczone na jedną sumę w Twojej walucie'
          ]
        },
        {
          title: 'Co do zapłaty, na ekranie początkowym',
          body: [
            'Widżet „Następne” pokazuje najbliższe płatności i ich kwoty, także rachunki, bez otwierania aplikacji.'
          ]
        }
      ],
      limits:
        'Recurred nie opłaca rachunków i nie łączy się z bankiem ani z kontami u dostawców mediów. Przypomina i prowadzi zapis, a rachunek płacisz tam, gdzie zawsze.',
      faq: [
        {
          q: 'Czy mogę śledzić rachunki, które co miesiąc są inne, na przykład za prąd?',
          a: 'Tak. Gdy oznaczasz rachunek jako opłacony, wpisz, ile faktycznie kosztował. Recurred zapisze tę kwotę dla danego miesiąca, więc sumy się zgadzają.'
        },
        {
          q: 'Co się stanie, jeśli przegapię rachunek?',
          a: 'Zostanie na liście płatności po terminie, dopóki nie oznaczysz go jako opłaconego, a dzień po terminie Recurred Ci o nim przypomni.'
        },
        {
          q: 'Czy muszę połączyć bank, żeby śledzić rachunki?',
          a: 'Nie. Recurred nigdy nie łączy się z bankiem. Każdy rachunek dodajesz raz, a płatności potwierdzasz samodzielnie.'
        },
        {
          q: 'Czy przypomni mi o czynszu?',
          a: 'Tak. Dodaj Czynsz z dniem płatności, włącz przypomnienie i wybierz, ile dni wcześniej ma przyjść.'
        }
      ]
    },
    'no-bank-login': {
      metaTitle: 'Menedżer subskrypcji bez logowania do banku | Recurred',
      metaDescription:
        'Śledź subskrypcje bez łączenia banku i bez konta. Dane zostają na urządzeniu i w Twoim iCloud. Dodasz je z listy ponad 1300 usług lub z pliku CSV.',
      name: 'Bez logowania do banku',
      h1: 'Menedżer subskrypcji, który nigdy nie pyta o bank',
      intro:
        'Recurred nie łączy się z bankiem i nie wymaga konta. Subskrypcje zostają na Twoim urządzeniu i w Twoim własnym iCloud i nigdy nie trafiają do nas. Mimo to dodasz je w kilka minut, a nie przez cały wieczór.',
      card: 'Bez połączenia z bankiem i bez konta, a lista nie opuszcza Twoich urządzeń i iCloud.',
      alts: [
        'Subskrypcje uzupełnione przez Recurred na podstawie zdania, które je opisuje',
        'Dodawanie subskrypcji w Recurred z popularnymi usługami do wyboru',
        'Recurred na iPadzie z podsumowaniem i listą subskrypcji obok siebie'
      ],
      steps: [
        {
          title: 'Opisz, za co płacisz',
          text: 'Napisz lub podyktuj to zwykłymi słowami w języku obsługiwanym przez Apple Intelligence, na przykład po angielsku: „Netflix 15.49 monthly, gym 40 on the 1st”. Apple Intelligence uzupełni szczegóły na Twoim urządzeniu.'
        },
        {
          title: 'Albo wybierz i zaimportuj',
          text: 'Wybierz spośród 1329 wbudowanych usług, wyszukaj dowolną firmę, by użyć jej prawdziwego logo, albo zaimportuj plik CSV.'
        },
        {
          title: 'Synchronizuj prywatnie',
          text: 'Włącz synchronizację iCloud, a lista pojawi się na pozostałych urządzeniach, przez Twój własny, prywatny iCloud.'
        }
      ],
      sections: [
        {
          title: 'Ile kosztuje połączenie z bankiem',
          body: [
            'Aplikacje połączone z bankiem znajdują subskrypcje, czytając Twoje transakcje, a to oznacza oddanie komuś z zewnątrz dostępu do Twoich kont. Recurred idzie inną drogą: raz podajesz, za co płacisz, a żadne dane finansowe nie wychodzą z Twoich rąk.',
            'Uczciwie mówiąc, ma to swoją cenę: Recurred nie odkryje subskrypcji, o której już nie pamiętasz. Szybki przegląd na iPhonie w Ustawieniach (Twoje imię i nazwisko, a następnie Subskrypcje) oraz wyciągu z zeszłego miesiąca wychwyci większość z nich.'
          ]
        },
        {
          title: 'Gdzie są Twoje dane',
          body: [
            'Wszystko, co dodasz, jest przechowywane na Twoim urządzeniu. Gdy synchronizacja iCloud jest włączona, dane przechodzą między iPhone’em, iPadem a Makiem przez Twój własny, prywatny iCloud. Nie ma konta Recurred ani serwera Recurred, który przechowywałby Twoją listę.'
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
            'Na iPadzie i Macu widzisz naraz więcej listy i podsumowań, z tym samym przechowywaniem na urządzeniu i tą samą synchronizacją iCloud.'
          ]
        }
      ],
      limits:
        'Bez dostępu do banku Recurred nie wykryje subskrypcji automatycznie ani nie zauważy płatności, której nie dodano. Lista jest w Twoich rękach.',
      faq: [
        {
          q: 'Czy jest menedżer subskrypcji, który nie wymaga dostępu do banku?',
          a: 'Tak. Recurred działa wyłącznie na podstawie tego, co dodajesz samodzielnie, bez łączenia z bankiem i bez konta.'
        },
        {
          q: 'Czy Recurred sam znajdzie moje subskrypcje?',
          a: 'Nie. Bez dostępu do banku nie jest to możliwe. Dodawanie przyspiesza opis jednym zdaniem w języku obsługiwanym przez Apple Intelligence, wybór z wbudowanej listy albo import pliku CSV.'
        },
        {
          q: 'Gdzie są przechowywane moje dane i czy do synchronizacji potrzebne jest konto?',
          a: 'Na Twoim urządzeniu, a jeśli włączysz synchronizację, także w Twoim własnym, prywatnym iCloud. Konto nie jest potrzebne, a Twoje subskrypcje nigdy nie trafiają do nas.'
        },
        {
          q: 'Czy mogę zaimportować subskrypcje z arkusza kalkulacyjnego?',
          a: 'Tak. Zaimportuj plik CSV z kolumnami: nazwa, cena, waluta, cykl rozliczeniowy, data rozpoczęcia i kategoria. Recurred może też dać Ci gotowy prompt, by za pomocą narzędzia AI zamienić dowolną listę w taki plik.'
        }
      ]
    },
    optimizer: {
      metaTitle: 'Które subskrypcje anulować? Optimizer Recurred na iPhone’a',
      metaDescription:
        'Przez tydzień lub kilka miesięcy notuj, jak często używasz subskrypcji. Optimizer pokaże, co anulować i ile zaoszczędzisz rocznie. Bez logowania do banku.',
      name: 'Optimizer',
      h1: 'Sprawdź, które subskrypcje anulować i ile zaoszczędzisz',
      intro:
        'Każdy radzi anulować to, z czego nie korzystasz, ale nikt nie mówi, jak to sprawdzić. Optimizer prosi, by przez wybrany okres zapisywać rzeczywiste użycie, potem sortuje według niego subskrypcje i pokazuje roczną oszczędność z rezygnacji z reszty.',
      card: 'Zapisuj rzeczywiste użycie przez jakiś czas, a potem zobacz, z czego zrezygnować i ile zaoszczędzisz rocznie.',
      alts: [
        'Podsumowanie Optimizera z roczną oszczędnością dzięki anulowanym subskrypcjom',
        'Słupki miesięcznych wydatków i podsumowanie roczne w Recurred'
      ],
      steps: [
        {
          title: 'Wybierz subskrypcje i okres',
          text: 'Wybierz, co chcesz przejrzeć, i śledź to przez 1 lub 2 tygodnie, 1, 3 lub 6 miesięcy albo rok.'
        },
        {
          title: 'Zapisuj dni, w które z nich korzystasz',
          text: 'Stuknij Dzisiaj albo zaznacz dni w kalendarzu. Jeśli chcesz, włącz codzienne lub cotygodniowe przypomnienie o zapisie.'
        },
        {
          title: 'Zobacz werdykt',
          text: 'Każda usługa dostaje ocenę według tego, jak często z niej korzystasz. Z tych prawie lub wcale nieużywanych warto zrezygnować.'
        },
        {
          title: 'Zrezygnuj i zachowaj raport',
          text: 'Zaznacz, co anulujesz, by zobaczyć roczną oszczędność, i zachowaj raport na później.'
        }
      ],
      sections: [
        {
          title: 'Na podstawie faktów, a nie wspomnień',
          body: [
            'Po miesiącu większość ludzi sądzi, że korzysta z usługi częściej, niż robi to naprawdę. Zapisywanie dni na bieżąco daje konkretne dane do decyzji, a sortowaniem zajmuje się Optimizer.'
          ],
          bullets: [
            'Często, średnio czy rzadko używane, na pierwszy rzut oka',
            'Subskrypcje, których w ogóle nie otwierasz, na samej górze',
            'Oszczędność w skali roku, w Twojej walucie'
          ]
        },
        {
          title: 'Zobacz różnicę w rocznej sumie',
          body: [
            'Gdy zakończysz subskrypcję, miesięczne słupki i roczne sumy w Analityce spadną razem z nią, więc oszczędność jest widoczna, a nie tylko obiecana.'
          ]
        }
      ],
      limits:
        'Recurred nie śledzi, jak korzystasz z aplikacji, i niczego za Ciebie nie anuluje. Użycie zapisujesz samodzielnie, a subskrypcje anulujesz w poszczególnych usługach.',
      faq: [
        {
          q: 'Jak sprawdzić, z których subskrypcji nie korzystam?',
          a: 'Śledź je przez wybrany okres w Optimizerze i zapisuj każdy dzień, w którym z nich korzystasz. Na koniec zobaczysz, po które prawie nie sięgasz.'
        },
        {
          q: 'Czy Recurred może anulować subskrypcje za mnie?',
          a: 'Nie. Pokazuje, co anulować i ile zaoszczędzisz. Anulujesz w samej usłudze, a potem oznaczasz subskrypcję w Recurred jako zakończoną.'
        },
        {
          q: 'Jak długo śledzić, zanim podejmę decyzję?',
          a: 'Przy większości serwisów streamingowych i subskrypcji aplikacji wystarczy miesiąc. Przy siłowni lub planie rocznym trzy miesiące dadzą uczciwszy obraz.'
        },
        {
          q: 'Czy Optimizer sam śledzi, jak korzystam z telefonu?',
          a: 'Nie. Recurred nigdy nie obserwuje tego, co robisz w innych aplikacjach. To Ty zaznaczasz dni, w które korzystasz z każdej usługi.'
        }
      ]
    },
    'multi-currency': {
      metaTitle: 'Menedżer subskrypcji w wielu walutach na iPhone’a | Recurred',
      metaDescription:
        'Każda subskrypcja we własnej walucie, jedna suma w Twojej. 160 walut, aktualne kursy, 24 języki. Bez logowania do banku, działa w każdym kraju.',
      name: 'Dowolna waluta',
      h1: 'Subskrypcje w dowolnej walucie, jedna suma w Twojej',
      intro:
        'Płacisz za jedną usługę w dolarach, za inną w euro, a czynsz w złotych? Recurred trzyma każdą subskrypcję w walucie, w której płacisz, i sumuje wszystko w Twojej.',
      card: 'Każda subskrypcja we własnej walucie, wszystkie sumy w Twojej.',
      alts: [
        'Miesięczne wydatki, podsumowanie roczne i podział według walut',
        'Ekran Start w Recurred z nadchodzącymi płatnościami i subskrypcjami'
      ],
      steps: [
        {
          title: 'Ustaw walutę bazową',
          text: 'Na początek Recurred używa waluty Twojego urządzenia. Możesz ją zmienić w każdej chwili w Ustawieniach.'
        },
        {
          title: 'Dodaj subskrypcję w walucie, w której płacisz',
          text: 'Wybierz jej walutę spośród 160, by cena dokładnie zgadzała się z wyciągiem.'
        },
        {
          title: 'Odczytaj jedną sumę',
          text: 'Sumy miesiąca i roku, kalendarz i oszczędności z Optimizera są pokazywane w Twojej walucie bazowej.'
        }
      ],
      sections: [
        {
          title: 'Aktualne kursy, także offline',
          body: [
            'Recurred odświeża kursy wymiany z własnego serwisu kursów walut, gdy od ostatniego pobrania minie doba. Bez połączenia korzysta z ostatnich pobranych kursów i informuje, gdy staną się nieaktualne.'
          ],
          bullets: [
            'Podział tego, ile płacisz w każdej walucie',
            'Działa tak samo w każdym kraju, bez banku',
            'Sam Recurred jest dostępny w 24 językach'
          ]
        },
        {
          title: 'Dla tych, którzy żyją między krajami',
          body: [
            'Osoby mieszkające za granicą, studiujące poza krajem i każdy, kto płaci za usługi w dwóch krajach, dostają jedną uczciwą liczbę zamiast przeliczania w głowie za każdym razem.'
          ]
        }
      ],
      limits:
        'Recurred przelicza kwoty tylko na potrzeby wyświetlania i sum. Nie przesyła pieniędzy i nie pokazuje opłat, które Twój bank dolicza do płatności zagranicznych.',
      faq: [
        {
          q: 'Czy suma jest przeliczana na moją walutę?',
          a: 'Tak. Każda suma, wykres i oszczędność są pokazywane w Twojej walucie bazowej, a każda subskrypcja zachowuje własną.'
        },
        {
          q: 'Skąd pochodzą kursy wymiany?',
          a: 'Z własnego serwisu kursów walut Recurred. Odświeżają się, gdy od ostatniego pobrania minie doba, i pobierane są wyłącznie kursy: nic o Tobie nie jest wysyłane.'
        },
        {
          q: 'Ile walut jest obsługiwanych?',
          a: 'Sto sześćdziesiąt, od dolara amerykańskiego i euro po hrywnę ukraińską i rupię indyjską.'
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
        'Najbliższe płatności i wydatki z tego miesiąca na ekranie początkowym. Co pokazują widżety Recurred „Następne” i „Ten miesiąc”, ich rozmiary i jak je dodać.',
      name: 'Widżety',
      h1: 'Widżety subskrypcji na ekran początkowy',
      intro:
        'Widżety Recurred pokazują, co zaraz zostanie pobrane i jak idzie miesiąc, bez otwierania aplikacji. „Następne” ma rozmiar mały i średni, „Ten miesiąc” średni.',
      card: 'Najbliższe płatności i wydatki z miesiąca prosto na ekranie początkowym.',
      alts: [
        'Widżet „Następne” z trzema najbliższymi płatnościami i ich cenami',
        'Widżet „Ten miesiąc” pokazujący, ile już zapłacono',
        'Ekran Start w Recurred z nadchodzącymi płatnościami i subskrypcjami'
      ],
      steps: [
        {
          title: 'Dotknij ekranu początkowego i przytrzymaj',
          text: 'Poczekaj, aż aplikacje zaczną się poruszać, a następnie stuknij w Edycja i Dodaj widżet.'
        },
        {
          title: 'Wyszukaj Recurred',
          text: 'Wybierz „Następne” lub „Ten miesiąc” i przesuń do wybranego rozmiaru.'
        },
        {
          title: 'Umieść widżet',
          text: 'Stuknij w Dodaj widżet i przeciągnij go, gdzie chcesz. Sam będzie się aktualizował.'
        }
      ],
      sections: [
        {
          title: '„Następne”: co zostanie pobrane najwcześniej',
          body: [
            'Mały widżet zbiera wszystko, co przypada na najbliższy dzień płatności, razem z kwotą. Średni pokazuje trzy najbliższe płatności z nazwami i cenami.'
          ]
        },
        {
          title: '„Ten miesiąc”: jak idzie miesiąc',
          body: [
            'Widżet „Ten miesiąc” pokazuje, jaka część miesięcznych wydatków jest już zapłacona i ile zapowiada się na kolejny miesiąc.'
          ],
          bullets: [
            'Jasny, ciemny i jednobarwny ekran początkowy',
            'Kwoty w Twojej walucie bazowej',
            'Także na iPadzie i na biurku Maca'
          ]
        }
      ],
      limits:
        'Nie ma jeszcze widżetów na ekran blokady, a widżety służą do podglądu, nie do edycji: zmiany wprowadzasz w aplikacji.',
      faq: [
        {
          q: 'Co pokazują widżety Recurred?',
          a: '„Następne” pokazuje najbliższe płatności razem z kwotami. „Ten miesiąc” pokazuje, ile zapłacono w tym miesiącu, i prognozę na następny.'
        },
        {
          q: 'Jakie rozmiary są dostępne?',
          a: 'Widżet „Następne” jest dostępny w rozmiarze małym i średnim, a „Ten miesiąc” w średnim.'
        },
        {
          q: 'Czy są widżety na ekran blokady?',
          a: 'Jeszcze nie. Oba widżety są przeznaczone na ekran początkowy iPhone’a i iPada oraz na biurko Maca.'
        },
        {
          q: 'Czy widżety są bezpłatne?',
          a: 'Tak, są częścią bezpłatnej aplikacji.'
        }
      ]
    },
    'iphone-duo': {
      metaTitle: 'Menedżer subskrypcji na iPhone’a Duo | Recurred',
      metaDescription:
        'Recurred ma własne układy dla złożonego i otwartego iPhone’a Duo: cały ekran zewnętrzny i dwie kolumny podzielone na zgięciu. Za darmo w App Store.',
      name: 'iPhone Duo',
      h1: 'Menedżer subskrypcji stworzony dla iPhone’a Duo',
      intro:
        'Większość aplikacji na iPhonie Duo po prostu się rozciąga. Recurred ma układ dla każdej pozycji: cały ekran zewnętrzny po złożeniu i dwie kolumny, które po otwarciu spotykają się dokładnie na zawiasie.',
      card: 'Własny układ po złożeniu i po otwarciu, z kolumnami podzielonymi na zgięciu.',
      alts: [
        'Recurred na otwartym iPhonie Duo z miesiącem i nadchodzącymi płatnościami w dwóch kolumnach',
        'Recurred na złożonym iPhonie Duo, na całym ekranie zewnętrznym',
        'Kalendarz płatności pokazujący, w którym dniu płatna jest każda subskrypcja'
      ],
      steps: [
        {
          title: 'Korzystaj po złożeniu',
          text: 'Ekran zewnętrzny dostaje pełną aplikację, ułożoną obok kolumny systemowej, z paskiem narzędzi z boku.'
        },
        {
          title: 'Rozłóż, by zobaczyć więcej',
          text: 'Start, Analityka i szczegóły subskrypcji dzielą się na dwie kolumny, które spotykają się dokładnie na zgięciu.'
        },
        {
          title: 'Obracaj, jak chcesz',
          text: 'Pionowo czy poziomo, od lewej do prawej czy od prawej do lewej, każda pozycja ma własny układ.'
        }
      ],
      sections: [
        {
          title: 'Dwie kolumny podzielone na zawiasie',
          body: [
            'Po otwarciu Recurred pokazuje Twój miesiąc obok tego, co najbliżej do zapłaty, a listę obok szczegółów. Nic nie leży na zgięciu, więc obie połowy czyta się wygodnie.'
          ]
        },
        {
          title: 'Po złożeniu bez zmarnowanego miejsca',
          body: [
            'Ekran zewnętrzny jest wąski i wysoki, z kolumną systemową wzdłuż jednego boku. Recurred układa się wokół niej, więc przyciski i kwoty nie wchodzą na zegar ani aparat.'
          ]
        },
        {
          title: 'Ta sama lista na wszystkich urządzeniach',
          body: [
            'Wszystko, co dodasz na iPhonie Duo, jest też na Twoim iPadzie i Macu, przez Twój własny iCloud.'
          ]
        }
      ],
      limits:
        'Układy dla iPhone’a Duo wymagają wersji iOS, z którą iPhone Duo trafia do sprzedaży. Na innych iPhone’ach Recurred używa zwykłego układu dla iPhone’a.',
      faq: [
        {
          q: 'Czy Recurred jest zoptymalizowany pod iPhone’a Duo?',
          a: 'Tak. Ma osobne układy dla ekranu zewnętrznego po złożeniu i wewnętrznego po otwarciu, w tym dwie kolumny podzielone na zgięciu.'
        },
        {
          q: 'Co się zmienia po rozłożeniu?',
          a: 'Start, Analityka i szczegóły subskrypcji rozkładają się na dwie kolumny, po jednej z każdej strony zawiasu, więc widzisz więcej naraz.'
        },
        {
          q: 'Czy dane synchronizują się między iPhone’em Duo a innymi urządzeniami?',
          a: 'Tak, przez Twój własny, prywatny iCloud, bez zakładania konta.'
        },
        {
          q: 'Czy na iPhonie Duo Recurred jest bezpłatny?',
          a: 'Tak. To ta sama bezpłatna aplikacja co na każdym innym iPhonie, iPadzie i Macu.'
        }
      ]
    },
    'mac-ipad': {
      metaTitle: 'Menedżer subskrypcji na Maca, iPada i iPhone’a | Recurred',
      metaDescription:
        'Natywna aplikacja na Maca, a do tego iPad, iPhone i iPhone Duo, zsynchronizowane przez iCloud. Jedno bezpłatne pobranie, bez konta i logowania do banku.',
      name: 'Mac i iPad',
      h1: 'Jeden menedżer subskrypcji na Maca, iPada i iPhone’a',
      intro:
        'Recurred to natywna aplikacja na każdym urządzeniu, a nie rozciągnięta aplikacja z telefonu. Dodaj subskrypcję na iPhonie, a już będzie na Macu i iPadzie, przez Twój własny iCloud.',
      card: 'Natywna aplikacja na Maca, iPada, iPhone’a i iPhone’a Duo, zsynchronizowana przez iCloud.',
      alts: [
        'Recurred jako natywna aplikacja na Maca z miesiącem, nadchodzącymi płatnościami i wszystkimi subskrypcjami',
        'Recurred na iPadzie z podsumowaniem i listą subskrypcji obok siebie',
        'Recurred na otwartym iPhonie Duo z dwiema kolumnami'
      ],
      steps: [
        {
          title: 'Pobierz raz',
          text: 'Jedna pozycja w App Store obejmuje iPhone’a, iPada i Maca, bez opłat.'
        },
        {
          title: 'Włącz synchronizację iCloud',
          text: 'Na każdym urządzeniu zalogowanym na to samo Konto Apple. Konto Recurred nie jest potrzebne.'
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
            'Na macOS 15 lub nowszym Recurred działa jako natywna aplikacja na Maca, w oknie o zmiennym rozmiarze, z sumami, kalendarzem i listą rozłożonymi na ekranie. W zestawie są też widżety na biurko.'
          ]
        },
        {
          title: 'Więcej miejsca na iPadzie',
          body: [
            'Na iPadzie podsumowanie, nadchodzące płatności i subskrypcje są obok siebie, a szczegóły subskrypcji otwierają się obok listy.'
          ],
          bullets: [
            'iPadOS 18 lub nowszy',
            'Działa w oknach Split View i Stage Manager',
            'Ta sama lista i ustawienia dzięki iCloud'
          ]
        },
        {
          title: 'I na iPhonie Duo',
          body: [
            'Złożony czy otwarty, iPhone Duo ma własne układy, z dwiema kolumnami podzielonymi na zgięciu.'
          ]
        }
      ],
      limits:
        'Synchronizacja wymaga iCloud na każdym urządzeniu z tym samym Kontem Apple. Nie ma wersji na Androida, Windowsa ani w przeglądarce.',
      faq: [
        {
          q: 'Czy jest prawdziwa aplikacja na Maca?',
          a: 'Tak. Recurred to natywna aplikacja na Maca dla macOS 15 lub nowszego, a nie aplikacja z iPada uruchomiona na Macu.'
        },
        {
          q: 'Czy synchronizacja iCloud działa między iPhone’em, iPadem a Makiem?',
          a: 'Tak. Włącz synchronizację na każdym urządzeniu z tym samym Kontem Apple, a lista będzie zsynchronizowana przez Twój prywatny iCloud.'
        },
        {
          q: 'Czy muszę kupować ją osobno na każde urządzenie?',
          a: 'Nie. To jedno bezpłatne pobranie z App Store na iPhone’a, iPada i Maca.'
        },
        {
          q: 'Czy jest wersja na Androida lub Windowsa?',
          a: 'Nie. Recurred powstaje wyłącznie na urządzenia Apple, by na każdym być w pełni natywną aplikacją.'
        }
      ]
    }
  }
} satisfies FeaturesCopy
