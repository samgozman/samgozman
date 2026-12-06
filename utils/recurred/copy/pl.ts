import type { LandingCopy } from './types'

export default {
  meta: {
    title: 'Recurred: menedżer subskrypcji na iPhone’a, iPada i Maca',
    description:
      'Żadne odnowienie Cię nie zaskoczy. Przypomnienia przed końcem okresu próbnego, kalendarz płatności i Optimizer. Bez konta i logowania do banku.'
  },
  nav: { features: 'Funkcje', privacy: 'Prywatność', support: 'Wsparcie', language: 'Język' },
  hero: {
    eyebrow: 'Menedżer subskrypcji na iPhone’a, iPada i Maca',
    title: 'Wiesz o każdym odnowieniu, *zanim zapłacisz.*',
    text: 'Widzisz, co zaraz się odnowi, masz przypomnienie o końcu okresu próbnego i podpowiedź, co anulować.',
    chips: ['Bez konta', 'Bez dostępu do banku', 'Po polsku'],
    note: 'Pobierz za darmo. Bez reklam.',
    alt: 'Recurred na iPhonie: najbliższe odnowienia i wszystkie subskrypcje z ceną i datą odnowienia'
  },
  badgeAlt: 'Pobierz z App Store',
  tour: {
    title: 'Każda płatność jak na dłoni.',
    text: 'Najbliższe odnowienia, dzień każdej płatności, suma za cały rok i to, z czego możesz zrezygnować.',
    label: 'Krótka prezentacja Recurred na iPhonie',
    play: 'Odtwórz prezentację',
    pause: 'Wstrzymaj prezentację'
  },
  features: {
    title: 'Na miarę Twoich płatności.',
    learnMore: 'Dowiedz się więcej',
    all: 'Zobacz wszystkie funkcje',
    items: [
      {
        screen: 'add-subscription',
        title: 'Dodaj w kilka sekund',
        text: 'Wybierz jedną z ponad 1000 popularnych usług albo wyszukaj dowolną firmę, a pojawi się jej prawdziwe logo.',
        alt: 'Ekran dodawania w Recurred z siatką popularnych usług do wyboru'
      },
      {
        screen: 'import-describe-result',
        title: 'Albo po prostu opisz, za co płacisz',
        text: 'Napisz lub podyktuj listę własnymi słowami, a Apple Intelligence uzupełni szczegóły na Twoim urządzeniu. Działa w językach, które obsługuje Apple Intelligence.',
        alt: 'Subskrypcje uzupełnione przez Recurred na podstawie zdania, które je opisuje'
      },
      {
        screen: 'analytics-calendar',
        title: 'Płatności dzień po dniu',
        text: 'Kalendarz pokazuje, którego dokładnie dnia pieniądze zejdą z konta, więc żadna płatność Cię nie zaskoczy.',
        alt: 'Kalendarz płatności: każda subskrypcja w dniu, w którym pobierana jest opłata'
      },
      {
        screen: 'overdue',
        title: 'Rachunki płacone ręcznie',
        text: 'Czynsz, prąd, faktura. Gdy termin minie bez zapłaty, Recurred da Ci znać, a potem zapisze, ile rachunek faktycznie wyniósł.',
        alt: 'Rachunek po terminie, który czeka na oznaczenie jako opłacony'
      },
      {
        screen: 'analytics-trends',
        title: 'Różne waluty, jedna suma',
        text: 'Płacisz w euro, dolarach i funtach, a sumy za miesiąc i rok widzisz w swojej walucie, po aktualnych kursach.',
        alt: 'Słupki miesięcznych wydatków, podsumowanie roku i podział według walut'
      },
      {
        screen: 'optimizer-summary',
        title: 'Anuluj to, czego nie używasz',
        text: 'Przez jakiś czas zapisuj, jak często korzystasz z każdej usługi. Optimizer pokaże, z czego zrezygnować i ile zaoszczędzisz.',
        alt: 'Podsumowanie Optimizera z roczną oszczędnością dzięki anulowanym subskrypcjom'
      }
    ]
  },
  reminders: {
    title: 'Recurred uprzedzi Cię, zanim zapłacisz.',
    text: 'Przypomnienie przyjdzie przed każdym odnowieniem i zanim okres próbny przejdzie w płatną subskrypcję. Widżety na ekranie początkowym pokażą, co czeka na zapłatę.',
    upNextAlt: 'Widżet „Następne” z trzema najbliższymi płatnościami i ich kwotami',
    thisMonthAlt: 'Widżet „Ten miesiąc” pokazujący, ile już zapłacono'
  },
  devices: {
    title: 'Jedna lista na każdym urządzeniu.',
    text: 'iPhone, iPad i Mac synchronizują się przez Twój iCloud. Subskrypcja dodana na jednym urządzeniu od razu pojawia się na pozostałych.',
    macAlt:
      'Recurred jako natywna aplikacja na Maca z bieżącym miesiącem, nadchodzącymi płatnościami i wszystkimi subskrypcjami',
    ipadAlt: 'Recurred na iPadzie z podsumowaniem i listą subskrypcji obok siebie',
    iphoneAlt: 'Recurred na iPhonie'
  },
  duo: {
    eyebrow: 'Stworzony dla iPhone’a Duo',
    title: 'Złożony czy rozłożony, wszystko na swoim miejscu.',
    text: 'Na złożonym telefonie Recurred zajmuje cały ekran zewnętrzny. Po rozłożeniu dzieli się na dwie kolumny, które stykają się dokładnie na zawiasie: po jednej stronie Twój miesiąc, po drugiej najbliższe płatności.',
    points: [
      'Cała szerokość ekranu po złożeniu',
      'Dwie kolumny rozdzielone na zgięciu',
      'Pionowo i poziomo, w każdym ułożeniu'
    ],
    videoLabel:
      'Recurred na iPhonie Duo: przejście z ekranu zewnętrznego na wewnętrzny po rozłożeniu',
    foldedAlt: 'Recurred na złożonym iPhonie Duo, na całym ekranie zewnętrznym',
    openAlt:
      'Recurred na rozłożonym iPhonie Duo z miesiącem i nadchodzącymi płatnościami w dwóch kolumnach'
  },
  privacy: {
    title: 'Twoje subskrypcje zostają u Ciebie.',
    text: 'Są zapisane na Twoim urządzeniu i w Twoim iCloud. Nigdy do nas nie trafiają.',
    points: [
      'Bez zakładania konta',
      'Bez logowania do banku',
      'Bez reklam i śledzenia',
      'Dane o użyciu tylko za Twoją zgodą'
    ],
    link: 'Przeczytaj politykę prywatności'
  },
  languages: {
    title: 'Mówi Twoim językiem.',
    text: 'Recurred jest dostępny w 24 językach i obsługuje każdą walutę.'
  },
  faq: {
    title: 'Pytania i odpowiedzi.',
    items: [
      {
        q: 'Czy Recurred jest darmowy?',
        a: 'Tak. Pobierasz go za darmo i nie ma w nim reklam, a żeby pilnować subskrypcji, nie musisz wykupywać kolejnej.'
      },
      {
        q: 'Czy Recurred łączy się z moim bankiem?',
        a: 'Nie. Nie musisz logować się do banku ani zakładać konta. Wszystko, za co płacisz, wpisujesz samodzielnie, więc Recurred nigdy nie ma dostępu do Twoich kont.'
      },
      {
        q: 'Gdzie są przechowywane moje dane?',
        a: 'Na Twoim urządzeniu, a jeśli włączysz synchronizację, także w Twoim iCloud. Twoje subskrypcje nigdy do nas nie trafiają. Gdy szukasz w sieci logo firmy, wysyłana jest tylko wpisana przez Ciebie nazwa. Tę funkcję możesz wyłączyć.'
      },
      {
        q: 'Na jakich urządzeniach działa Recurred?',
        a: 'Na iPhonie z iOS 18 lub nowszym (także na iPhonie Duo, złożonym i rozłożonym), na iPadzie z iPadOS 18 lub nowszym oraz na Macu z macOS 15 lub nowszym. Wystarczy raz pobrać aplikację z App Store, żeby mieć ją na wszystkich trzech, a iCloud dba o synchronizację.'
      },
      {
        q: 'Czy Recurred przypomni mi o końcu okresu próbnego?',
        a: 'Tak. Oznacz subskrypcję jako okres próbny i włącz przypomnienie, a Recurred da Ci znać, zanim zostanie pobrana pierwsza opłata, tak samo jak przed każdym odnowieniem.'
      },
      {
        q: 'Czy mogę śledzić rachunki płacone ręcznie?',
        a: 'Tak. Przy czynszu, prądzie czy fakturze włącz opcję „Płacę ręcznie”. Jeśli termin minie bez zapłaty, Recurred da Ci znać, a gdy oznaczysz rachunek jako opłacony, zapisze faktyczną kwotę.'
      },
      {
        q: 'Czy Recurred pomoże mi anulować nieużywane subskrypcje?',
        a: 'Tak. Przez wybrany czas zapisujesz, jak często korzystasz z każdej usługi. Optimizer porządkuje je według użycia i pokazuje, ile zaoszczędzisz w ciągu roku, jeśli zrezygnujesz z tych, których prawie nie otwierasz.'
      },
      {
        q: 'Czy potrzebuję Apple Intelligence?',
        a: 'Nie. Korzystają z niej tylko dwie funkcje: opisywanie subskrypcji własnymi słowami i podpowiadanie ikony. Obie działają na urządzeniu. Cała reszta, łącznie z importem z pliku CSV, działa bez Apple Intelligence.'
      },
      {
        q: 'Czy jest wersja na Androida?',
        a: 'Nie i nie jest planowana. Recurred powstaje jako w pełni natywna aplikacja na iPhone’a, iPada i Maca.'
      },
      {
        q: 'Kto tworzy Recurred?',
        a: 'Jeden niezależny programista, czyli ja. Napisałem Recurred, żeby zapanować nad własnymi subskrypcjami, a potem dopracowałem go na tyle, by podzielić się nim z innymi.'
      }
    ]
  },
  cta: {
    title: 'Zapanuj nad swoimi subskrypcjami.',
    text: 'Nie potrzebujesz subskrypcji, żeby pilnować subskrypcji.',
    requirements:
      'Za darmo w App Store. Wymagany system: iOS 18, iPadOS 18 lub macOS 15 albo nowszy.'
  },
  sticky: { tagline: 'Menedżer subskrypcji', get: 'Pobierz' },
  footer: {
    tagline: 'Menedżer subskrypcji na iPhone’a, iPada i Maca',
    app: 'Recurred',
    elsewhere: 'Zobacz też',
    follow: 'Obserwuj',
    privacyPolicy: 'Polityka prywatności',
    englishOnly: 'po angielsku'
  }
} satisfies LandingCopy
