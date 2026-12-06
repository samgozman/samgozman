import type { LandingCopy } from './types'

export default {
  meta: {
    title: 'Recurred: Abo-Manager für iPhone, iPad & Mac',
    description:
      'Keine Abo-Verlängerung mehr verpassen: Erinnerungen, bevor Testphasen enden, Zahlungskalender und Optimizer. Ohne Konto, ohne Bank-Login.'
  },
  nav: { features: 'Funktionen', privacy: 'Datenschutz', support: 'Support', language: 'Sprache' },
  hero: {
    eyebrow: 'Abo-Manager für iPhone, iPad & Mac',
    title: 'Kein Abo verlängert sich mehr *unbemerkt.*',
    text: 'Recurred zeigt, was als Nächstes ansteht, warnt vor auslaufenden Testphasen und verrät, was weg kann.',
    chips: ['Kein Konto', 'Kein Bank-Login', 'Auf Deutsch'],
    note: 'Kostenlos laden. Keine Werbung.',
    alt: 'Recurred auf dem iPhone: die nächsten Verlängerungen und alle Abos mit Preis und Verlängerungsdatum'
  },
  badgeAlt: 'Laden im App Store',
  tour: {
    title: 'Jede Zahlung auf einen Blick.',
    text: 'Was sich als Nächstes verlängert, wann welche Zahlung fällig ist, was das ganze Jahr kostet und was du streichen kannst.',
    label: 'Eine kurze Tour durch Recurred auf dem iPhone',
    play: 'Tour abspielen',
    pause: 'Tour pausieren'
  },
  features: {
    title: 'Für alles, was du regelmäßig zahlst.',
    learnMore: 'Mehr erfahren',
    all: 'Alle Funktionen ansehen',
    items: [
      {
        screen: 'add-subscription',
        title: 'In Sekunden hinzugefügt',
        text: 'Wähle aus über 1.000 bekannten Diensten. Für jede andere Firma findest du per Suche das echte Logo.',
        alt: 'Abo hinzufügen in Recurred: ein Raster beliebter Dienste zur Auswahl'
      },
      {
        screen: 'import-describe-result',
        title: 'Oder einfach beschreiben',
        text: 'Tippe oder diktiere einfach, wofür du zahlst. Apple Intelligence füllt die Details aus, direkt auf deinem Gerät.',
        alt: 'Abos, die Recurred aus einer kurzen Beschreibung angelegt hat'
      },
      {
        screen: 'analytics-calendar',
        title: 'Jede Zahlung im Kalender',
        text: 'Ein Monatskalender zeigt genau, wann Geld abgeht. So kommt keine Zahlung überraschend.',
        alt: 'Zahlungskalender mit jedem Abo an dem Tag, an dem es abgebucht wird'
      },
      {
        screen: 'overdue',
        title: 'Rechnungen, die du selbst zahlst',
        text: 'Ob Miete, Strom oder andere Rechnungen: Recurred meldet sich, wenn etwas offen bleibt, und merkt sich, was du tatsächlich gezahlt hast.',
        alt: 'Eine überfällige Rechnung, die darauf wartet, als bezahlt markiert zu werden'
      },
      {
        screen: 'analytics-trends',
        title: 'Jede Währung, eine Summe',
        text: 'Ob Euro, Dollar oder Pfund: Monats- und Jahressumme siehst du in deiner Währung, zu aktuellen Kursen.',
        alt: 'Balken mit den monatlichen Ausgaben, die Jahresübersicht und eine Aufteilung nach Währung'
      },
      {
        screen: 'optimizer-summary',
        title: 'Kündige, was du nicht nutzt',
        text: 'Halte eine Zeit lang fest, wie oft du welchen Dienst nutzt. Der Optimizer zeigt, was weg kann und was du sparst.',
        alt: 'Optimizer-Übersicht mit der jährlichen Ersparnis durch gekündigte Abos'
      }
    ]
  },
  reminders: {
    title: 'Recurred sagt Bescheid, bevor abgebucht wird.',
    text: 'Du bekommst eine Erinnerung vor jeder Verlängerung und bevor eine kostenlose Testphase kostenpflichtig wird. Widgets zeigen auf dem Home-Bildschirm, was fällig ist.',
    upNextAlt: 'Widget „Als Nächstes“ mit den nächsten drei Zahlungen und ihren Preisen',
    thisMonthAlt: 'Widget „Dieser Monat“, das zeigt, wie viel bisher bezahlt wurde'
  },
  devices: {
    title: 'Eine Liste auf jedem Gerät.',
    text: 'iPhone, iPad und Mac bleiben über deine eigene iCloud synchron. Trägst du auf einem Gerät ein Abo ein, ist es auf den anderen schon da.',
    macAlt: 'Recurred als native Mac-App mit dem Monat, anstehenden Zahlungen und allen Abos',
    ipadAlt: 'Recurred auf dem iPad mit Übersicht und Abos nebeneinander',
    iphoneAlt: 'Recurred auf dem iPhone'
  },
  duo: {
    eyebrow: 'Gemacht fürs iPhone Duo',
    title: 'Passt zugeklappt wie aufgeklappt.',
    text: 'Zugeklappt nutzt Recurred das ganze Außendisplay. Aufgeklappt treffen sich zwei Spalten genau am Scharnier: dein Monat und daneben, was als Nächstes fällig ist.',
    points: [
      'Volle Breite auf dem zugeklappten Display',
      'Zwei Spalten, geteilt am Falz',
      'Hoch oder quer, in jeder Lage'
    ],
    videoLabel: 'Recurred auf dem iPhone Duo: beim Aufklappen vom Außen- zum Innendisplay',
    foldedAlt: 'Recurred auf einem zugeklappten iPhone Duo, das das ganze Außendisplay nutzt',
    openAlt:
      'Recurred auf einem aufgeklappten iPhone Duo mit dem Monat und anstehenden Zahlungen in zwei Spalten'
  },
  privacy: {
    title: 'Deine Abos gehören dir.',
    text: 'Sie liegen auf deinem Gerät und in deiner eigenen iCloud. An uns geht nichts davon.',
    points: [
      'Kein Konto nötig',
      'Kein Bank-Login, niemals',
      'Keine Werbung, kein Tracking',
      'Nutzungsdaten nur auf Wunsch'
    ],
    link: 'Datenschutzerklärung lesen'
  },
  languages: {
    title: 'Spricht deine Sprache.',
    text: 'Recurred ist in 24 Sprachen übersetzt und funktioniert mit jeder Währung.'
  },
  faq: {
    title: 'Fragen und Antworten.',
    items: [
      {
        q: 'Ist Recurred kostenlos?',
        a: 'Ja. Der Download ist kostenlos und ohne Werbung, und du brauchst kein Abo, um deine Abos im Blick zu behalten.'
      },
      {
        q: 'Braucht Recurred Zugriff auf mein Bankkonto?',
        a: 'Nein. Es gibt keinen Bank-Login, und ein Konto musst du auch nicht anlegen. Du trägst selbst ein, wofür du zahlst. Deshalb greift Recurred auch nie auf deine Konten zu.'
      },
      {
        q: 'Wo werden meine Daten gespeichert?',
        a: 'Auf deinem Gerät und, wenn du den Sync einschaltest, in deiner eigenen iCloud. Deine Abos landen nie bei uns. Suchst du im Web nach einem Firmenlogo, wird dafür nur der Name gesendet, den du eintippst. Auch das lässt sich abschalten.'
      },
      {
        q: 'Auf welchen Geräten läuft Recurred?',
        a: 'Auf dem iPhone ab iOS 18 (auch auf dem iPhone Duo, zu- oder aufgeklappt), auf dem iPad ab iPadOS 18 und auf dem Mac ab macOS 15. Ein Download aus dem App Store reicht für alle drei, und iCloud hält sie synchron.'
      },
      {
        q: 'Erinnert mich Recurred, bevor eine kostenlose Testphase endet?',
        a: 'Ja. Markiere ein Abo als Testphase, dann erinnert dich Recurred, bevor es kostenpflichtig wird, genau wie vor jeder Verlängerung.'
      },
      {
        q: 'Kann ich Rechnungen erfassen, die ich selbst bezahle?',
        a: 'Ja. Markiere Miete, Strom oder andere Rechnungen als selbst bezahlt. Recurred meldet sich, wenn der Fälligkeitstag ohne Zahlung verstreicht, und speichert den tatsächlichen Betrag, sobald du sie als bezahlt markierst.'
      },
      {
        q: 'Hilft mir Recurred, Abos zu kündigen, die ich nicht nutze?',
        a: 'Ja. Über einen Zeitraum deiner Wahl hältst du fest, wie oft du welchen Dienst nutzt. Der Optimizer sortiert sie dann nach Nutzung und zeigt, wie viel du im Jahr sparst, wenn du die kaum genutzten streichst.'
      },
      {
        q: 'Brauche ich Apple Intelligence?',
        a: 'Nein. Apple Intelligence brauchst du nur, wenn du deine Abos in eigenen Worten beschreiben oder dir ein Symbol vorschlagen lassen willst. Beides läuft auf deinem Gerät. Alles andere, auch der CSV-Import, funktioniert ohne.'
      },
      {
        q: 'Gibt es eine Android-Version?',
        a: 'Nein, und es ist auch keine geplant. Recurred ist von Grund auf als native App für iPhone, iPad und Mac entwickelt.'
      },
      {
        q: 'Wer steckt hinter Recurred?',
        a: 'Ein einzelner, unabhängiger Entwickler. Ich habe Recurred gebaut, um meine eigenen Abos in den Griff zu bekommen, und dann so lange daran gefeilt, bis es auch für andere gut genug war.'
      }
    ]
  },
  cta: {
    title: 'Bring Ordnung in deine Abos.',
    text: 'Kein Abo nötig, um deine Abos im Blick zu behalten.',
    requirements: 'Kostenlos im App Store. Ab iOS 18, iPadOS 18 oder macOS 15.'
  },
  sticky: { tagline: 'Abo-Manager', get: 'Laden' },
  footer: {
    tagline: 'Abo-Manager für iPhone, iPad & Mac',
    app: 'Recurred',
    elsewhere: 'Weitere Links',
    follow: 'Folgen',
    privacyPolicy: 'Datenschutzerklärung',
    englishOnly: 'auf Englisch'
  }
} satisfies LandingCopy
