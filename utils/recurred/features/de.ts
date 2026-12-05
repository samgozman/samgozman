import type { FeaturesCopy } from './types'

export default {
  hub: {
    metaTitle: 'Recurred-Funktionen: Abo- und Rechnungsmanager fürs iPhone',
    metaDescription:
      'Zahlungskalender, Testphasen-Erinnerung, überfällige Rechnungen, jede Währung, Widgets und Optimizer. iPhone, iPad, Mac und iPhone Duo. Ohne Bank-Login.',
    h1: 'Alles, was Recurred kann, Funktion für Funktion',
    intro:
      'Recurred hält deine Abos und Rechnungen in einer privaten Liste, erinnert dich, bevor Geld abgeht, und zeigt, was sich zu kündigen lohnt. Wähl eine Funktion und sieh dir an, wie sie arbeitet.',
    faq: [
      {
        q: 'Ist Recurred kostenlos?',
        a: 'Ja. Recurred ist ein kostenloser Download ohne Werbung, und du brauchst kein Abo, um deine Abos im Blick zu behalten.'
      },
      {
        q: 'Braucht Recurred meinen Bank-Login?',
        a: 'Nein. Du trägst selbst ein, wofür du zahlst: in einem Satz, aus einer Liste beliebter Dienste oder per CSV-Datei. Es gibt keine Bankverbindung und kein Konto, das du anlegen musst.'
      },
      {
        q: 'Auf welchen Geräten läuft Recurred?',
        a: 'Auf dem iPhone mit iOS 18 oder neuer, auf dem iPhone Duo zu- oder aufgeklappt, auf dem iPad mit iPadOS 18 oder neuer und auf dem Mac mit macOS 15 oder neuer. Ein Download deckt alle ab, synchron über deine iCloud.'
      },
      {
        q: 'In welchen Sprachen gibt es Recurred?',
        a: 'Recurred ist in 24 Sprachen übersetzt und funktioniert mit 160 Währungen.'
      }
    ]
  },
  ui: {
    features: 'Funktionen',
    howItWorks: 'So funktioniert es',
    limitsTitle: 'Was Recurred nicht tut',
    faqTitle: 'Fragen und Antworten.',
    related: 'Verwandte Funktionen',
    allFeatures: 'Alle Funktionen ansehen',
    learnMore: 'Mehr erfahren',
    ctaTitle: 'Probier es mit deinen eigenen Abos aus.'
  },
  pages: {
    'free-trial-reminders': {
      metaTitle: 'Probeabo-Erinnerung fürs iPhone: rechtzeitig kündigen',
      metaDescription:
        'Erinnerung, bevor aus einer Gratis-Testphase ein bezahltes Abo wird, und die erste Zahlung im Kalender. Ohne Konto, ohne Bank-Login. Gratis im App Store.',
      name: 'Testphasen-Erinnerung',
      h1: 'Erinnerung an Probeabos, bevor die erste Zahlung fällig wird',
      intro:
        'Trag eine kostenlose Testphase mit ihrem Enddatum ein, und Recurred erinnert dich, bevor daraus ein bezahltes Abo wird. So entscheidest du rechtzeitig, ob du es behältst, und die erste Zahlung steht so oder so in deinem Kalender.',
      card: 'Eine Erinnerung, bevor aus einer Testphase eine Zahlung wird, so früh du willst.',
      alts: [
        'Abo hinzufügen in Recurred, mit beliebten Diensten zur Auswahl',
        'Zahlungskalender, der zeigt, an welchem Tag jedes Abo abgebucht wird',
        'Widget „Als Nächstes“ mit den nächsten Zahlungen und ihren Preisen'
      ],
      steps: [
        {
          title: 'Testphase eintragen',
          text: 'Wähl den Dienst oder tipp seinen Namen ein und gib an, wann die Testphase endet und was sie danach kostet.'
        },
        {
          title: 'Zeitpunkt der Erinnerung wählen',
          text: 'Schalt die Erinnerung ein: am selben Tag oder 1, 2, 3, 7, 14, 30 oder 90 Tage vorher.'
        },
        {
          title: 'Rechtzeitig entscheiden',
          text: 'Kündige beim Dienst, bevor abgebucht wird. Oder behalte das Abo, und Recurred führt es von da an als bezahltes Abo weiter.'
        }
      ],
      sections: [
        {
          title: 'Warum eine Erinnerungs-App besser ist als ein Kalenderalarm',
          body: [
            'Einen Hinweis in den Apps „Kalender“ oder „Erinnerungen“ gibt es nur, wenn du daran denkst, ihn anzulegen, und er weiß nichts über den Preis. Testphasen, die du auf einer Website, im Fitnessstudio oder in einem anderen Store abgeschlossen hast, tauchen in den Einstellungen deines iPhone gar nicht erst auf.',
            'In Recurred steht die Testphase neben allem anderen, wofür du zahlst, mit ihrem Enddatum, dem Preis danach und einer Erinnerung zu der Uhrzeit, die du wählst.'
          ],
          bullets: [
            'Zeigt jede Testphase als „Testphase endet morgen“ oder „in 3 Tagen“, damit sie auffällt',
            'Zeigt die erste Zahlung nach der Testphase im Zahlungskalender',
            'Funktioniert für Testphasen aus dem App Store und für jeden anderen Dienst'
          ]
        },
        {
          title: 'Die erste Zahlung steht schon im Kalender',
          body: [
            'Wird aus einer Testphase ein bezahltes Abo, beginnt die Abrechnung an dem Tag, an dem sie endet. Diese Zahlung erscheint im Zahlungskalender und in der Monatssumme. So siehst du sie kommen, bevor sie fällig wird.'
          ]
        },
        {
          title: 'Auch auf deinem Home-Bildschirm',
          body: [
            'Das Widget „Als Nächstes“ zeigt die anstehenden Zahlungen, auch die erste nach einer Testphase, ohne dass du die App öffnest.'
          ]
        }
      ],
      limits:
        'Recurred findet deine Testphasen nicht von selbst und kündigt sie nicht. Es hat keinen Zugriff auf deine Konten, daher trägst du jede Testphase selbst ein und kündigst sie beim Dienst.',
      faq: [
        {
          q: 'Wie früh sollte ich eine kostenlose Testphase kündigen?',
          a: 'Die meisten Abos im App Store verlängern sich, wenn du nicht mindestens 24 Stunden vor Ende der Testphase kündigst, und andere Dienste haben eigene Regeln. Eine Erinnerung 1 bis 3 Tage vor dem Enddatum lässt dir in beiden Fällen Luft.'
        },
        {
          q: 'Wo sehe ich, wann meine Testphasen im App Store enden?',
          a: 'Öffne auf dem iPhone die App „Einstellungen“, tippe auf deinen Namen und dann auf „Abonnements“. In Recurred hast du sie zusammen mit Testphasen von Websites und aus anderen Stores.'
        },
        {
          q: 'Erinnert mich Recurred automatisch?',
          a: 'Ja, sobald du die Erinnerung eines Abos einschaltest. Du wählst, wie viele Tage vorher, und in den Einstellungen von Recurred eine Uhrzeit für alle Erinnerungen.'
        },
        {
          q: 'Was passiert in Recurred, wenn die Testphase endet?',
          a: 'Eine Testphase, die du als Teil eines Abos eingetragen hast, wird zu diesem bezahlten Abo und verlängert sich in deiner Liste, bis du es beendest. Eine eigenständige Testphase endet einfach.'
        }
      ]
    },
    'payment-calendar': {
      metaTitle: 'Abo-Kalender: Zahlungskalender für iPhone und Mac | Recurred',
      metaDescription:
        'Jede Verlängerung und jede Rechnung in einem Kalender, mit der Monatssumme in deiner Währung. Monate vorausschauen, Widgets, iCloud-Sync. Ohne Bank-Login.',
      name: 'Zahlungskalender',
      h1: 'Ein Zahlungskalender für alle Abos und Rechnungen',
      intro:
        'Recurred trägt jede Zahlung an dem Tag ein, an dem sie fällig wird, mit der Monatssumme, dem, was noch ansteht, und dem, was überfällig ist, umgerechnet in deine Währung. Wisch weiter und sieh, welche Monate teuer werden.',
      card: 'Jede Zahlung an ihrem Tag, mit der Monatssumme und den kommenden Monaten.',
      alts: [
        'Zahlungskalender mit dem Symbol jedes Abos an dem Tag, an dem es abgebucht wird',
        'Widget „Dieser Monat“, das zeigt, wie viel vom Monat schon bezahlt ist',
        'Recurred auf dem Mac mit dem Monat und allen Abos in einem Fenster'
      ],
      steps: [
        {
          title: 'Eintragen, wofür du zahlst',
          text: 'Abos, Miete, Nebenkosten, Versicherungen: jeweils mit Preis, Abrechnungszeitraum und nächstem Termin.'
        },
        {
          title: 'Kalender öffnen',
          text: 'Jeder Tag zeigt die Symbole der Zahlungen, die dann fällig sind, und oben stehen Monatssumme, anstehende und überfällige Beträge.'
        },
        {
          title: 'Vorausschauen',
          text: 'Wisch zu jedem Monat bis zu zwei Jahre im Voraus und sieh, wann sich Jahresabos und Rechnungen häufen.'
        }
      ],
      sections: [
        {
          title: 'Teure Monate früh erkennen',
          body: [
            'Jahresabos vergisst man leicht, bis drei davon in dieselbe Woche fallen. Im Kalender stehen sie an ihren tatsächlichen Tagen, Monate im Voraus, neben jeder monatlichen Zahlung.'
          ],
          bullets: [
            'Monatliche, jährliche, wöchentliche und eigene Abrechnungszeiträume',
            'Selbst bezahlte Rechnungen, überfällige markiert',
            'Beträge in der Währung des jeweiligen Abos, Summen in deiner'
          ]
        },
        {
          title: 'Der Monat auf einen Blick, ohne die App zu öffnen',
          body: [
            'Das Widget „Dieser Monat“ zeigt, wie viel diesen Monat schon abgegangen ist und was der nächste Monat voraussichtlich kostet.'
          ]
        },
        {
          title: 'Derselbe Kalender auf jedem Gerät',
          body: [
            'Auf iPad und Mac hat der Kalender Platz neben deiner Liste und den Summen. Alles bleibt über deine eigene iCloud synchron.'
          ]
        }
      ],
      limits:
        'Recurred liest keine Konto- oder Kartenauszüge. Der Kalender zeigt, was du einträgst, und ist daher nur so vollständig wie deine Liste.',
      faq: [
        {
          q: 'Kann ich alle Abo-Verlängerungen in einem Kalender sehen?',
          a: 'Ja. Jedes Abo und jede Rechnung erscheint an dem Tag, an dem abgebucht wird, und oben im Monat stehen die Summe, was noch kommt und alles Überfällige.'
        },
        {
          q: 'Zeigt der Kalender auch Rechnungen wie die Miete?',
          a: 'Ja. Markiere eine Rechnung als selbst bezahlt, dann erscheint sie im Kalender wie jedes Abo und wird gekennzeichnet, wenn ihr Tag ohne Zahlung verstreicht.'
        },
        {
          q: 'Wie weit kann ich vorausschauen?',
          a: 'Bis zu zwei Jahre in beide Richtungen, Monat für Monat.'
        },
        {
          q: 'Synchronisiert Recurred zwischen iPhone und Mac?',
          a: 'Ja, über deine eigene private iCloud. Du musst kein Konto anlegen.'
        }
      ]
    },
    'bill-reminders': {
      metaTitle: 'Rechnungserinnerung fürs iPhone: Überfälliges im Blick',
      metaDescription:
        'Miete, Nebenkosten und andere Rechnungen neben deinen Abos. Mit Erinnerung, Blick auf Überfälliges und dem echten Betrag jeder Rechnung. Ohne Bank-Login.',
      name: 'Rechnungserinnerungen',
      h1: 'Rechnungserinnerungen, die merken, wenn du nicht bezahlt hast',
      intro:
        'Manche Rechnungen werden nicht abgebucht. Markiere Miete, Strom oder eine Rechnung als selbst bezahlt, und Recurred erinnert dich vor dem Fälligkeitstag, meldet sich, wenn der Tag ohne Zahlung verstreicht, und hält fest, was du tatsächlich bezahlt hast.',
      card: 'Miete und Nebenkosten neben deinen Abos, überfällige Rechnungen markiert.',
      alts: [
        'Überfällige Rechnungen in Recurred, die darauf warten, als bezahlt markiert zu werden',
        'Der Startbildschirm von Recurred mit anstehenden Zahlungen und allen Abos',
        'Widget „Als Nächstes“ mit den nächsten Zahlungen und ihren Preisen'
      ],
      steps: [
        {
          title: 'Rechnung eintragen',
          text: 'Wähl Miete, Strom, Wasser oder eine andere Rechnung oder tipp deine eigene ein, mit dem üblichen Betrag und dem Fälligkeitstag.'
        },
        {
          title: 'Als selbst bezahlt markieren',
          text: 'Dann erwartet Recurred, dass du jede Zahlung bestätigst, statt anzunehmen, dass sie durchgegangen ist.'
        },
        {
          title: 'Bestätigen, was du bezahlt hast',
          text: 'Wenn du die Rechnung als bezahlt markierst, gib den echten Betrag ein, falls er sich geändert hat. Recurred speichert ihn im Preisverlauf der Rechnung.'
        }
      ],
      sections: [
        {
          title: 'Überfällig ist ein Status, keine Vermutung',
          body: [
            'Eine verpasste Rechnung verschwindet nicht stillschweigend. Jede offene Zahlung bleibt in der Liste der überfälligen, bis du sie als bezahlt markierst, und Recurred erinnert dich am Tag nach der Fälligkeit.'
          ]
        },
        {
          title: 'Rechnungen, die jeden Monat anders ausfallen',
          body: [
            'Strom und Wasser kosten selten zweimal dasselbe. Trag beim Bezahlen den echten Betrag ein, dann folgen deine Summen und dein Verlauf dem, was du wirklich ausgegeben hast, statt einer Schätzung.'
          ],
          bullets: [
            'Eine Liste für Abos und Rechnungen',
            'Eine Erinnerung vor jeder Fälligkeit, so früh du willst',
            'Jeder Betrag umgerechnet in eine Summe in deiner Währung'
          ]
        },
        {
          title: 'Was fällig ist, auf deinem Home-Bildschirm',
          body: [
            'Das Widget „Als Nächstes“ zeigt die nächsten Zahlungen mit ihren Beträgen, Rechnungen eingeschlossen, ohne dass du die App öffnest.'
          ]
        }
      ],
      limits:
        'Recurred bezahlt keine Rechnungen und verbindet sich nicht mit deiner Bank oder deinen Konten bei Versorgern. Es erinnert dich und führt Buch. Die Rechnung bezahlst du wie gewohnt.',
      faq: [
        {
          q: 'Kann ich Rechnungen erfassen, die jeden Monat anders ausfallen, etwa Strom?',
          a: 'Ja. Wenn du die Rechnung als bezahlt markierst, gib ein, was sie tatsächlich gekostet hat. Recurred speichert diesen Betrag für den Monat, damit deine Summen stimmen.'
        },
        {
          q: 'Was passiert, wenn ich eine Rechnung verpasse?',
          a: 'Sie bleibt in der Liste der überfälligen, bis du sie als bezahlt markierst, und Recurred erinnert dich am Tag nach der Fälligkeit.'
        },
        {
          q: 'Muss ich meine Bank verbinden, um Rechnungen zu erfassen?',
          a: 'Nein. Recurred verbindet sich nie mit deiner Bank. Du trägst jede Rechnung einmal ein und bestätigst Zahlungen selbst.'
        },
        {
          q: 'Kann mich Recurred an die Miete erinnern?',
          a: 'Ja. Trag die Miete mit ihrem Fälligkeitstag ein, schalt die Erinnerung ein und wähl, wie viele Tage vorher du sie bekommen möchtest.'
        }
      ]
    },
    'no-bank-login': {
      metaTitle: 'Abo-Manager ohne Bankverbindung und ohne Konto | Recurred',
      metaDescription:
        'Abos verwalten ohne Bank-Login und ohne Konto. Deine Daten bleiben auf deinem Gerät und in deiner iCloud. Eintragen per Satz, Fingertipp oder CSV-Datei.',
      name: 'Ohne Bank-Login',
      h1: 'Ein Abo-Manager, der nie nach deiner Bank fragt',
      intro:
        'Recurred hat keine Bankverbindung und kein Konto. Deine Abos bleiben auf deinem Gerät und in deiner eigenen iCloud und werden nie an uns gesendet. Eingetragen sind sie trotzdem in Minuten, nicht an einem ganzen Abend.',
      card: 'Keine Bankverbindung, kein Konto, und deine Liste verlässt nie deine Geräte und deine iCloud.',
      alts: [
        'Abos, die Recurred aus einem beschreibenden Satz ausgefüllt hat',
        'Abo hinzufügen in Recurred, mit beliebten Diensten zur Auswahl',
        'Recurred auf dem iPad mit Übersicht und Abos nebeneinander'
      ],
      steps: [
        {
          title: 'Beschreib, wofür du zahlst',
          text: 'Schreib oder diktiere es in einfachen Worten, etwa „Netflix 15,49 monatlich, Fitnessstudio 40 am 1.“. Apple Intelligence ergänzt die Details auf deinem Gerät.'
        },
        {
          title: 'Oder auswählen und importieren',
          text: 'Wähl aus 1.329 integrierten Diensten, such nach jeder Firma, um ihr echtes Logo zu nutzen, oder importiere eine CSV-Datei.'
        },
        {
          title: 'Privat synchron halten',
          text: 'Schalt den iCloud-Sync ein, und deine Liste erscheint auf deinen anderen Geräten, über deine eigene private iCloud.'
        }
      ],
      sections: [
        {
          title: 'Was dich eine Bankverbindung kosten würde',
          body: [
            'Abo-Manager mit Bankanbindung finden Abos, indem sie deine Umsätze lesen. Dafür bekommt ein Dritter Zugriff auf deine Konten. Recurred geht den anderen Weg: Du sagst einmal, wofür du zahlst, und deine Finanzdaten bleiben immer bei dir.',
            'Ehrlich gesagt hat das einen Haken: Recurred kann kein Abo entdecken, das du vergessen hast. Ein kurzer Blick in die Einstellungen deines iPhone unter deinem Namen und „Abonnements“ sowie in den Kontoauszug vom letzten Monat bringt die meisten ans Licht.'
          ]
        },
        {
          title: 'Wo deine Daten liegen',
          body: [
            'Alles, was du einträgst, wird auf deinem Gerät gespeichert. Mit eingeschaltetem iCloud-Sync wandert es über deine eigene private iCloud zwischen iPhone, iPad und Mac. Es gibt kein Recurred-Konto und keinen Recurred-Server, der deine Liste speichert.'
          ],
          bullets: [
            'Keine Werbung, kein Tracking',
            'Anonyme Nutzungsdaten nur, wenn du zustimmst',
            'Die Websuche nach einem Logo verschickt nur den Namen, den du eingibst, und lässt sich abschalten'
          ]
        },
        {
          title: 'Größere Bildschirme, gleicher Datenschutz',
          body: [
            'Auf iPad und Mac siehst du mehr von deiner Liste und deinen Summen auf einmal, mit derselben lokalen Speicherung und demselben iCloud-Sync.'
          ]
        }
      ],
      limits:
        'Ohne Bankzugriff kann Recurred Abos nicht automatisch erkennen und keine Zahlung bemerken, die du nicht eingetragen hast. Die Liste bleibt in deiner Hand.',
      faq: [
        {
          q: 'Gibt es einen Abo-Manager, der keinen Bankzugriff braucht?',
          a: 'Ja. Recurred arbeitet ausschließlich mit dem, was du selbst einträgst, ohne Bankverbindung und ohne Konto.'
        },
        {
          q: 'Findet Recurred meine Abos automatisch?',
          a: 'Nein. Ohne Bankzugriff geht das nicht. Mit einem beschreibenden Satz, der integrierten Liste oder einem CSV-Import sind sie aber schnell eingetragen.'
        },
        {
          q: 'Wo werden meine Daten gespeichert, und brauche ich ein Konto zum Synchronisieren?',
          a: 'Auf deinem Gerät und, wenn du den Sync einschaltest, in deiner eigenen privaten iCloud. Du brauchst kein Konto, und deine Abos werden nie an uns gesendet.'
        },
        {
          q: 'Kann ich meine Abos aus einer Tabelle importieren?',
          a: 'Ja. Importiere eine CSV-Datei mit Spalten für Name, Preis, Währung, Abrechnungszeitraum, Startdatum und Kategorie. Recurred kann dir auch einen fertigen Prompt geben, mit dem ein KI-Tool jede Liste in diese Datei umwandelt.'
        }
      ]
    },
    optimizer: {
      metaTitle: 'Welche Abos kündigen? Der Optimizer von Recurred fürs iPhone',
      metaDescription:
        'Halte eine Woche oder ein paar Monate fest, wie oft du jedes Abo nutzt. Der Optimizer zeigt, was weg kann und was du im Jahr sparst. Ohne Bank-Login.',
      name: 'Der Optimizer',
      h1: 'Finde heraus, welche Abos du kündigen kannst und was du sparst',
      intro:
        'Alle sagen, man soll kündigen, was man nicht nutzt, aber niemand sagt, woran man das erkennt. Mit dem Optimizer hältst du eine Zeit lang fest, was du wirklich nutzt. Dann sortiert er deine Abos danach und zeigt die jährliche Ersparnis, wenn du den Rest streichst.',
      card: 'Eine Zeit lang die echte Nutzung festhalten, dann sehen, was weg kann und wie viel das im Jahr spart.',
      alts: [
        'Optimizer-Übersicht mit der jährlichen Ersparnis durch gekündigte Abos',
        'Balken mit den monatlichen Ausgaben und die Jahresübersicht in Recurred'
      ],
      steps: [
        {
          title: 'Abos und Zeitraum wählen',
          text: 'Wähl, was du prüfen willst, und erfasse es 1 oder 2 Wochen, 1, 3 oder 6 Monate oder ein Jahr lang.'
        },
        {
          title: 'Festhalten, wann du sie nutzt',
          text: 'Tippe auf „Heute“ oder auf Tage im Kalender. Wenn du willst, erinnert dich Recurred täglich oder wöchentlich ans Erfassen.'
        },
        {
          title: 'Das Ergebnis ansehen',
          text: 'Jeder Dienst wird danach bewertet, wie oft du ihn genutzt hast. Kaum oder gar nicht genutzte sind die, die weg können.'
        },
        {
          title: 'Kündigen und den Bericht behalten',
          text: 'Markiere, was du kündigst, um die jährliche Ersparnis zu sehen, und bewahre den Bericht auf, um später nachzuschauen.'
        }
      ],
      sections: [
        {
          title: 'Was du wirklich getan hast, nicht was du in Erinnerung hast',
          body: [
            'Einen Monat später glauben die meisten, sie nutzen einen Dienst öfter, als sie es tatsächlich tun. Wer die Tage festhält, während sie passieren, hat eine echte Grundlage für die Entscheidung, und der Optimizer übernimmt das Sortieren.'
          ],
          bullets: [
            'Oft, mäßig oder kaum genutzt, auf einen Blick',
            'Nie geöffnete Abos stehen ganz oben',
            'Die Ersparnis pro Jahr, in deiner Währung'
          ]
        },
        {
          title: 'Den Unterschied in deiner Jahressumme sehen',
          body: [
            'Sobald du ein Abo beendest, sinken deine Monatsbalken und Jahressummen in der Analyse mit. So wird die Ersparnis sichtbar, statt nur versprochen.'
          ]
        }
      ],
      limits:
        'Recurred beobachtet nicht, wie du Apps nutzt, und kündigt nichts für dich. Du hältst die Nutzung selbst fest und kündigst beim jeweiligen Dienst.',
      faq: [
        {
          q: 'Woran erkenne ich, welche Abos ich nicht nutze?',
          a: 'Erfasse sie im Optimizer über einen festen Zeitraum und halte jeden Tag fest, an dem du sie nutzt. Am Ende zeigt er, welche du kaum angerührt hast.'
        },
        {
          q: 'Kann Recurred Abos für mich kündigen?',
          a: 'Nein. Es zeigt, was du kündigen könntest und was du sparen würdest. Kündigen musst du beim Dienst selbst und das Abo dann in Recurred als beendet markieren.'
        },
        {
          q: 'Wie lange sollte ich vor der Entscheidung erfassen?',
          a: 'Für die meisten Streaming- und App-Abos reicht ein Monat. Für ein Fitnessstudio oder ein Jahresabo ergeben drei Monate ein faireres Bild.'
        },
        {
          q: 'Erfasst der Optimizer meine Handynutzung automatisch?',
          a: 'Nein. Recurred beobachtet nie, was du in anderen Apps tust. Du tippst die Tage an, an denen du jeden Dienst genutzt hast.'
        }
      ]
    },
    'multi-currency': {
      metaTitle: 'Abos in mehreren Währungen verwalten: iPhone-App | Recurred',
      metaDescription:
        'Gib jedem Abo seine eigene Währung und sieh eine Summe in deiner. 160 Währungen, aktuelle Wechselkurse, 24 Sprachen. Ohne Bank-Login, in jedem Land.',
      name: 'Jede Währung',
      h1: 'Abos in jeder Währung, eine Summe in deiner',
      intro:
        'Du zahlst einen Dienst in Dollar, einen anderen in Euro und die Miete in deiner Landeswährung? Recurred führt jedes Abo in der Währung, in der du zahlst, und rechnet alles in deiner zusammen.',
      card: 'Jedes Abo in seiner Währung, jede Summe in deiner.',
      alts: [
        'Monatliche Ausgaben, die Jahresübersicht und eine Aufteilung nach Währung',
        'Der Startbildschirm von Recurred mit anstehenden Zahlungen und Abos'
      ],
      steps: [
        {
          title: 'Basiswährung festlegen',
          text: 'Recurred startet mit der Währung deines Geräts. Ändern kannst du sie jederzeit in den Einstellungen.'
        },
        {
          title: 'Jedes Abo so eintragen, wie du es zahlst',
          text: 'Wähl seine Währung aus 160, damit der Preis genau zu deinem Kontoauszug passt.'
        },
        {
          title: 'Eine Summe ablesen',
          text: 'Monats- und Jahressummen, der Kalender und die Ersparnis im Optimizer erscheinen alle in deiner Basiswährung.'
        }
      ],
      sections: [
        {
          title: 'Aktuelle Kurse, auch offline',
          body: [
            'Recurred aktualisiert die Wechselkurse über einen eigenen Dienst, sobald sie einen Tag alt sind. Ohne Verbindung nutzt es die zuletzt geladenen Kurse und sagt dir, wenn sie veraltet sind.'
          ],
          bullets: [
            'Eine Aufteilung, was du in welcher Währung zahlst',
            'Funktioniert in jedem Land gleich, ganz ohne Bank',
            'Recurred selbst spricht 24 Sprachen'
          ]
        },
        {
          title: 'Gemacht für alle, die über Grenzen hinweg leben',
          body: [
            'Expats, Studierende im Ausland und alle, die für Dienste in zwei Ländern zahlen, bekommen eine ehrliche Zahl statt jedes Mal einer Umrechnung im Kopf.'
          ]
        }
      ],
      limits:
        'Recurred rechnet nur für Anzeige und Summen um. Es bewegt kein Geld und zeigt keine Gebühren, die deine Bank auf Zahlungen in Fremdwährung aufschlägt.',
      faq: [
        {
          q: 'Wird die Summe in meine Währung umgerechnet?',
          a: 'Ja. Alle Summen, Diagramme und Ersparnisse erscheinen in deiner Basiswährung, während jedes Abo seine eigene behält.'
        },
        {
          q: 'Woher kommen die Wechselkurse?',
          a: 'Von einem Kursdienst, den Recurred selbst betreibt. Sie werden aktualisiert, sobald sie einen Tag alt sind, und abgerufen werden nur Kurse: Über dich wird nichts gesendet.'
        },
        {
          q: 'Wie viele Währungen werden unterstützt?',
          a: 'Es sind 160, vom US-Dollar und Euro bis zur ukrainischen Hrywnja und zur indischen Rupie.'
        },
        {
          q: 'Funktioniert Recurred auch außerhalb der USA?',
          a: 'Ja. Es braucht keine Bankverbindung und funktioniert daher in jedem Land gleich, in 24 Sprachen.'
        }
      ]
    },
    widgets: {
      metaTitle: 'Abo-Widgets fürs iPhone: „Als Nächstes“ und „Dieser Monat“',
      metaDescription:
        'Deine nächsten Zahlungen und die Ausgaben des Monats auf dem Home-Bildschirm. Was die Widgets von Recurred zeigen, ihre Größen und wie du sie hinzufügst.',
      name: 'Widgets',
      h1: 'Abo-Widgets für deinen Home-Bildschirm',
      intro:
        'Die Widgets von Recurred zeigen, was gleich abgebucht wird und wie der Monat läuft, ohne dass du die App öffnest. „Als Nächstes“ gibt es in kleiner und mittlerer Größe, „Dieser Monat“ in mittlerer Größe.',
      card: 'Deine nächsten Zahlungen und die Ausgaben des Monats direkt auf dem Home-Bildschirm.',
      alts: [
        'Widget „Als Nächstes“ mit den nächsten drei Zahlungen und ihren Preisen',
        'Widget „Dieser Monat“, das zeigt, wie viel bisher bezahlt wurde',
        'Der Startbildschirm von Recurred mit anstehenden Zahlungen und Abos'
      ],
      steps: [
        {
          title: 'Home-Bildschirm gedrückt halten',
          text: 'Warte, bis die Apps wackeln, und tippe dann auf „Bearbeiten“ und „Widget hinzufügen“.'
        },
        {
          title: 'Nach Recurred suchen',
          text: 'Wähl „Als Nächstes“ oder „Dieser Monat“ und wisch zur gewünschten Größe.'
        },
        {
          title: 'Platzieren',
          text: 'Tippe auf „Widget hinzufügen“ und zieh es, wohin du willst. Es aktualisiert sich von selbst.'
        }
      ],
      sections: [
        {
          title: '„Als Nächstes“: was als Erstes abgebucht wird',
          body: [
            'Das kleine Widget fasst alles zusammen, was am nächsten Abbuchungstag fällig ist, mit dem Betrag. Das mittlere listet die nächsten drei Zahlungen mit Namen und Preisen.'
          ]
        },
        {
          title: '„Dieser Monat“: wie der Monat läuft',
          body: [
            '„Dieser Monat“ zeigt, wie viel der Ausgaben dieses Monats schon abgegangen ist und was der nächste Monat voraussichtlich kostet.'
          ],
          bullets: [
            'Für helle, dunkle und getönte Home-Bildschirme',
            'Beträge in deiner Basiswährung',
            'Auch auf dem iPad und auf dem Schreibtisch des Mac'
          ]
        }
      ],
      limits:
        'Widgets für den Sperrbildschirm gibt es noch nicht, und die Widgets sind zum Ansehen da, nicht zum Bearbeiten: Änderungen machst du in der App.',
      faq: [
        {
          q: 'Was zeigen die Widgets von Recurred?',
          a: '„Als Nächstes“ zeigt die anstehenden Zahlungen mit ihren Beträgen. „Dieser Monat“ zeigt, wie viel diesen Monat schon bezahlt ist, und eine Prognose für den nächsten Monat.'
        },
        {
          q: 'Welche Größen gibt es?',
          a: '„Als Nächstes“ gibt es in kleiner und mittlerer Größe, „Dieser Monat“ in mittlerer Größe.'
        },
        {
          q: 'Gibt es Widgets für den Sperrbildschirm?',
          a: 'Noch nicht. Beide Widgets sind für den Home-Bildschirm auf iPhone und iPad und für den Schreibtisch auf dem Mac.'
        },
        {
          q: 'Sind die Widgets kostenlos?',
          a: 'Ja, sie gehören zum kostenlosen Download.'
        }
      ]
    },
    'iphone-duo': {
      metaTitle: 'Abo-Manager fürs iPhone Duo: zu- und aufgeklappt | Recurred',
      metaDescription:
        'Recurred ist fürs iPhone Duo gebaut, mit eigenen Layouts zu- und aufgeklappt: volles Außendisplay und zwei Spalten, geteilt am Falz. Gratis im App Store.',
      name: 'iPhone Duo',
      h1: 'Ein Abo-Manager, gemacht für das iPhone Duo',
      intro:
        'Die meisten Apps werden auf dem iPhone Duo einfach gestreckt. Recurred hat für jede Haltung ein eigenes Layout: das ganze Außendisplay im zugeklappten Zustand und zwei Spalten, die sich genau am Scharnier treffen, wenn du es aufklappst.',
      card: 'Ein eigenes Layout zu- und aufgeklappt, mit Spalten, die sich am Falz teilen.',
      alts: [
        'Recurred auf einem aufgeklappten iPhone Duo mit dem Monat und anstehenden Zahlungen in zwei Spalten',
        'Recurred auf einem zugeklappten iPhone Duo, das das ganze Außendisplay nutzt',
        'Zahlungskalender, der zeigt, an welchem Tag jedes Abo abgebucht wird'
      ],
      steps: [
        {
          title: 'Zugeklappt nutzen',
          text: 'Das Außendisplay bekommt die ganze App, angeordnet neben der Systemspalte, mit der Symbolleiste an der Seite.'
        },
        {
          title: 'Für mehr aufklappen',
          text: 'Start, Analyse und die Details eines Abos verteilen sich auf zwei Spalten, die sich genau am Falz treffen.'
        },
        {
          title: 'Dreh es, wie du willst',
          text: 'Hoch- oder Querformat, von links nach rechts oder von rechts nach links: Jede Haltung behält ihr eigenes Layout.'
        }
      ],
      sections: [
        {
          title: 'Zwei Spalten, geteilt am Scharnier',
          body: [
            'Aufgeklappt stellt Recurred deinen Monat neben das, was als Nächstes fällig ist, und deine Liste neben ihre Details. Nichts liegt über dem Falz. So lässt sich jede Hälfte bequem lesen.'
          ]
        },
        {
          title: 'Zugeklappt, ohne verschenkten Platz',
          body: [
            'Das Außendisplay ist schmal und hoch, mit der Systemspalte an einer Seite. Recurred ordnet sich darum herum an, damit Tasten und Beträge Uhr und Kamera nicht in die Quere kommen.'
          ]
        },
        {
          title: 'Dieselbe Liste auf all deinen Geräten',
          body: [
            'Alles, was du auf dem iPhone Duo einträgst, ist über deine eigene iCloud auch auf deinem iPad und Mac.'
          ]
        }
      ],
      limits:
        'Die Layouts fürs iPhone Duo brauchen die iOS-Version, mit der das iPhone Duo ausgeliefert wird. Auf anderen iPhones nutzt Recurred sein normales iPhone-Layout.',
      faq: [
        {
          q: 'Ist Recurred fürs iPhone Duo optimiert?',
          a: 'Ja. Es hat eigene Layouts für das zugeklappte Außendisplay und das aufgeklappte Innendisplay, mit zwei Spalten, die sich am Falz teilen.'
        },
        {
          q: 'Was ändert sich, wenn ich es aufklappe?',
          a: 'Start, Analyse und die Details eines Abos verteilen sich auf zwei Spalten, eine auf jeder Seite des Scharniers, so siehst du mehr auf einmal.'
        },
        {
          q: 'Werden meine Daten zwischen dem iPhone Duo und meinen anderen Geräten synchronisiert?',
          a: 'Ja, über deine eigene private iCloud, ohne dass du ein Konto anlegen musst.'
        },
        {
          q: 'Ist Recurred auf dem iPhone Duo kostenlos?',
          a: 'Ja. Es ist derselbe kostenlose Download wie auf jedem anderen iPhone, iPad und Mac.'
        }
      ]
    },
    'mac-ipad': {
      metaTitle: 'Abo-Manager für Mac, iPad und iPhone | Recurred',
      metaDescription:
        'Eine native Mac-App, dazu iPad, iPhone und iPhone Duo, synchron über deine eigene iCloud. Ein kostenloser Download, kein Konto, keine Bankverbindung.',
      name: 'Mac und iPad',
      h1: 'Ein Abo-Manager für deinen Mac, dein iPad und dein iPhone',
      intro:
        'Recurred ist auf jedem Gerät eine native App, keine gestreckte Handy-App. Leg auf dem iPhone ein Abo an, und es ist über deine eigene iCloud schon auf Mac und iPad.',
      card: 'Eine native App auf Mac, iPad, iPhone und iPhone Duo, synchron über iCloud.',
      alts: [
        'Recurred als native Mac-App mit dem Monat, anstehenden Zahlungen und allen Abos',
        'Recurred auf dem iPad mit Übersicht und Abos nebeneinander',
        'Recurred auf einem aufgeklappten iPhone Duo mit zwei Spalten'
      ],
      steps: [
        {
          title: 'Einmal laden',
          text: 'Ein Eintrag im App Store deckt iPhone, iPad und Mac ab, kostenlos.'
        },
        {
          title: 'iCloud-Sync einschalten',
          text: 'Auf jedem Gerät, angemeldet mit demselben Apple Account. Ein Recurred-Konto brauchst du nicht.'
        },
        {
          title: 'Nimm, was gerade zur Hand ist',
          text: 'Änderungen auf einem Gerät erscheinen auf den anderen.'
        }
      ],
      sections: [
        {
          title: 'Eine echte Mac-App',
          body: [
            'Ab macOS 15 läuft Recurred als native Mac-App in einem Fenster, dessen Größe du ändern kannst, mit Summen, Kalender und Liste über den ganzen Bildschirm verteilt. Schreibtisch-Widgets sind dabei.'
          ]
        },
        {
          title: 'Mehr Platz auf dem iPad',
          body: [
            'Auf dem iPad stehen Übersicht, anstehende Zahlungen und Abos nebeneinander, und die Details eines Abos öffnen sich neben der Liste.'
          ],
          bullets: [
            'iPadOS 18 oder neuer',
            'Funktioniert in Split View und in Fenstern von Stage Manager',
            'Dieselbe Liste und dieselben Einstellungen über iCloud'
          ]
        },
        {
          title: 'Und auf dem iPhone Duo',
          body: [
            'Zu- oder aufgeklappt bekommt das iPhone Duo eigene Layouts, mit zwei Spalten, die sich am Falz teilen.'
          ]
        }
      ],
      limits:
        'Der Sync braucht iCloud auf jedem Gerät mit demselben Apple Account. Eine Version für Android, Windows oder das Web gibt es nicht.',
      faq: [
        {
          q: 'Gibt es eine echte Mac-App?',
          a: 'Ja. Recurred ist eine native Mac-App für macOS 15 oder neuer, keine iPad-App, die auf dem Mac läuft.'
        },
        {
          q: 'Funktioniert der iCloud-Sync zwischen iPhone, iPad und Mac?',
          a: 'Ja. Schalt den Sync auf jedem Gerät mit demselben Apple Account ein, und deine Liste bleibt über deine private iCloud synchron.'
        },
        {
          q: 'Muss ich die App für jedes Gerät neu kaufen?',
          a: 'Nein. Es ist ein kostenloser Download aus dem App Store für iPhone, iPad und Mac.'
        },
        {
          q: 'Gibt es eine Version für Android oder Windows?',
          a: 'Nein. Recurred ist nur für Apple-Geräte gebaut, um auf jedem ganz nativ zu sein.'
        }
      ]
    }
  }
} satisfies FeaturesCopy
