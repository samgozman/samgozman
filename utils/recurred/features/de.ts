import type { FeaturesCopy } from './types'

export default {
  hub: {
    metaTitle: 'Abo- und Rechnungsmanager fürs iPhone | Recurred-Funktionen',
    metaDescription:
      'Zahlungskalender, Testphasen-Erinnerung, überfällige Rechnungen, jede Währung, Widgets und Optimizer. iPhone, iPad, Mac und iPhone Duo. Ohne Bank-Login.',
    h1: 'Alle Funktionen von Recurred im Überblick',
    intro:
      'Recurred sammelt deine Abos und Rechnungen in einer privaten Liste, erinnert dich, bevor Geld abgeht, und zeigt, was sich zu kündigen lohnt. Hier findest du jede Funktion im Detail.',
    faq: [
      {
        q: 'Ist Recurred kostenlos?',
        a: 'Ja. Recurred ist ein kostenloser Download ohne Werbung, und du brauchst kein Abo, um deine Abos im Blick zu behalten.'
      },
      {
        q: 'Muss ich Recurred mit meinem Onlinebanking verbinden?',
        a: 'Nein. Du trägst selbst ein, wofür du zahlst: in einem Satz, aus einer Liste beliebter Dienste oder per CSV-Datei. Eine Bankanbindung gibt es nicht, und ein Konto musst du auch nicht anlegen.'
      },
      {
        q: 'Auf welchen Geräten läuft Recurred?',
        a: 'Auf dem iPhone ab iOS 18, auf dem iPhone Duo zu- und aufgeklappt, auf dem iPad ab iPadOS 18 und auf dem Mac ab macOS 15. Ein Download reicht für alle, und deine iCloud hält sie synchron.'
      },
      {
        q: 'In welchen Sprachen gibt es Recurred?',
        a: 'Recurred ist in 24 Sprachen übersetzt und funktioniert mit 160 Währungen.'
      }
    ]
  },
  ui: {
    features: 'Funktionen',
    howItWorks: 'So geht’s',
    limitsTitle: 'Was Recurred nicht kann',
    faqTitle: 'Fragen und Antworten.',
    related: 'Passende Funktionen',
    allFeatures: 'Alle Funktionen ansehen',
    learnMore: 'Mehr erfahren',
    ctaTitle: 'Probiere es mit deinen eigenen Abos aus.'
  },
  pages: {
    'free-trial-reminders': {
      metaTitle: 'Probeabo-Erinnerung fürs iPhone: rechtzeitig kündigen',
      metaDescription:
        'Lass dich erinnern, bevor ein Probeabo kostenpflichtig wird, und sieh die erste Zahlung im Kalender. Ohne Konto, ohne Bank-Login. Gratis im App Store.',
      name: 'Testphasen-Erinnerung',
      h1: 'Erinnerung ans Probeabo, bevor die erste Zahlung kommt',
      intro:
        'Trage eine kostenlose Testphase mit Enddatum ein, dann erinnert dich Recurred, bevor sie kostenpflichtig wird. So entscheidest du rechtzeitig, ob du das Abo behältst, und die erste Zahlung steht so oder so schon im Kalender.',
      card: 'Eine Erinnerung vor dem Ende der Testphase, so früh du willst.',
      alts: [
        'Abo hinzufügen in Recurred, mit beliebten Diensten zur Auswahl',
        'Zahlungskalender, der zeigt, an welchem Tag jedes Abo abgebucht wird',
        'Widget „Als Nächstes“ mit den nächsten Zahlungen und ihren Preisen'
      ],
      steps: [
        {
          title: 'Testphase eintragen',
          text: 'Wähle den Dienst oder tippe seinen Namen ein und gib an, wann die Testphase endet und was das Abo danach kostet.'
        },
        {
          title: 'Erinnerung einstellen',
          text: 'Schalte die Erinnerung ein: am selben Tag oder 1, 2, 3, 7, 14, 30 oder 90 Tage vorher.'
        },
        {
          title: 'Rechtzeitig entscheiden',
          text: 'Kündige beim Anbieter, bevor abgebucht wird. Oder behalte den Dienst, dann führt Recurred ihn ab da als bezahltes Abo weiter.'
        }
      ],
      sections: [
        {
          title: 'Warum eine App besser erinnert als ein Kalendereintrag',
          body: [
            'Einen Eintrag in „Kalender“ oder „Erinnerungen“ musst du erst einmal selbst anlegen, und vom Preis weiß er nichts. Testphasen, die du auf einer Website, im Fitnessstudio oder in einem anderen Store begonnen hast, tauchen in den Einstellungen deines iPhone gar nicht erst auf.',
            'In Recurred steht die Testphase neben allem anderen, wofür du zahlst: mit Enddatum, dem Preis danach und einer Erinnerung zur Uhrzeit deiner Wahl.'
          ],
          bullets: [
            'Hebt jede Testphase hervor, etwa mit „Testphase endet morgen“ oder „in 3 Tagen“',
            'Zeigt die erste Zahlung nach der Testphase im Zahlungskalender',
            'Für Testphasen aus dem App Store und von jedem anderen Dienst'
          ]
        },
        {
          title: 'Die erste Zahlung steht schon im Kalender',
          body: [
            'Wird aus einer Testphase ein bezahltes Abo, beginnt die Abrechnung an dem Tag, an dem sie endet. Diese Zahlung steht im Zahlungskalender und in der Monatssumme. So hast du sie im Blick, bevor abgebucht wird.'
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
        'Recurred findet deine Testphasen nicht von selbst und kündigt sie nicht. Es hat keinen Zugriff auf deine Konten, deshalb trägst du jede Testphase selbst ein und kündigst sie direkt beim Anbieter.',
      faq: [
        {
          q: 'Wie früh sollte ich ein Probeabo kündigen?',
          a: 'Die meisten Abos im App Store verlängern sich, wenn du nicht spätestens 24 Stunden vor Ende der Testphase kündigst. Andere Dienste haben eigene Regeln. Mit einer Erinnerung 1 bis 3 Tage vor dem Enddatum hast du in beiden Fällen genug Luft.'
        },
        {
          q: 'Wo sehe ich, wann meine Testphasen im App Store enden?',
          a: 'Öffne auf dem iPhone die App „Einstellungen“, tippe auf deinen Namen und dann auf „Abonnements“. In Recurred hast du sie an einem Ort, zusammen mit Testphasen von Websites und aus anderen Stores.'
        },
        {
          q: 'Erinnert mich Recurred automatisch?',
          a: 'Ja, sobald du für ein Abo die Erinnerung einschaltest. Du legst fest, wie viele Tage vorher sie kommt. Die Uhrzeit für alle Erinnerungen stellst du in den Einstellungen ein.'
        },
        {
          q: 'Was passiert in Recurred, wenn die Testphase endet?',
          a: 'Hast du die Testphase als Teil eines Abos eingetragen, wird daraus das bezahlte Abo, und es verlängert sich in deiner Liste, bis du es beendest. Eine eigenständige Testphase läuft einfach aus.'
        }
      ]
    },
    'payment-calendar': {
      metaTitle: 'Abo-Kalender: Zahlungskalender für iPhone und Mac | Recurred',
      metaDescription:
        'Jede Verlängerung und jede Rechnung in einem Kalender, mit der Monatssumme in deiner Währung. Monate im Voraus, Widgets, iCloud-Sync. Ohne Bank-Login.',
      name: 'Zahlungskalender',
      h1: 'Ein Zahlungskalender für alle Abos und Rechnungen',
      intro:
        'Recurred zeigt jede Zahlung an ihrem Fälligkeitstag, dazu die Monatssumme sowie anstehende und überfällige Beträge, umgerechnet in deine Währung. Wische weiter, dann siehst du, welche Monate teuer werden.',
      card: 'Jede Zahlung an ihrem Fälligkeitstag, mit Monatssumme und Blick auf die kommenden Monate.',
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
          text: 'An jedem Tag siehst du die Symbole der fälligen Zahlungen. Oben stehen Monatssumme, anstehende und überfällige Beträge.'
        },
        {
          title: 'Vorausschauen',
          text: 'Wische bis zu zwei Jahre weiter, dann siehst du, wann sich Jahresabos und Rechnungen ballen.'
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
            'Selbst bezahlte Rechnungen, Überfälliges markiert',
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
        'Recurred liest keine Konto- oder Kartenauszüge. Der Kalender zeigt nur, was du einträgst, und ist so vollständig wie deine Liste.',
      faq: [
        {
          q: 'Kann ich alle Abo-Verlängerungen in einem Kalender sehen?',
          a: 'Ja. Jedes Abo und jede Rechnung steht an dem Tag, an dem abgebucht wird. Oben im Monat siehst du die Summe, was noch kommt und was überfällig ist.'
        },
        {
          q: 'Zeigt der Kalender auch Rechnungen wie die Miete?',
          a: 'Ja. Markiere eine Rechnung als selbst bezahlt, dann erscheint sie im Kalender wie jedes Abo und wird hervorgehoben, sobald der Fälligkeitstag ohne Zahlung verstreicht.'
        },
        {
          q: 'Wie weit kann ich vorausschauen?',
          a: 'Bis zu zwei Jahre nach vorn und zurück, Monat für Monat.'
        },
        {
          q: 'Synchronisiert sich Recurred zwischen iPhone und Mac?',
          a: 'Ja, über deine eigene private iCloud. Du musst kein Konto anlegen.'
        }
      ]
    },
    'bill-reminders': {
      metaTitle: 'Rechnungserinnerung fürs iPhone: Überfälliges im Blick',
      metaDescription:
        'Miete, Nebenkosten und andere Rechnungen neben deinen Abos: mit Erinnerung, Hinweis auf Überfälliges und dem tatsächlichen Betrag. Ohne Bank-Login.',
      name: 'Rechnungserinnerungen',
      h1: 'Rechnungserinnerungen, die merken, wenn etwas offen ist',
      intro:
        'Manche Rechnungen werden nicht abgebucht. Markierst du Miete, Strom oder andere Rechnungen als selbst bezahlt, erinnert dich Recurred vor dem Fälligkeitstag, meldet sich, wenn er ohne Zahlung verstreicht, und hält fest, was du tatsächlich bezahlt hast.',
      card: 'Miete und Nebenkosten neben deinen Abos, überfällige Rechnungen markiert.',
      alts: [
        'Überfällige Rechnungen in Recurred, die darauf warten, als bezahlt markiert zu werden',
        'Der Startbildschirm von Recurred mit anstehenden Zahlungen und allen Abos',
        'Widget „Als Nächstes“ mit den nächsten Zahlungen und ihren Preisen'
      ],
      steps: [
        {
          title: 'Rechnung eintragen',
          text: 'Wähle Miete, Strom, Wasser oder eine andere Rechnung aus oder lege eine eigene an, mit üblichem Betrag und Fälligkeitstag.'
        },
        {
          title: 'Als selbst bezahlt markieren',
          text: 'Recurred geht dann nicht einfach davon aus, dass bezahlt ist, sondern wartet auf deine Bestätigung.'
        },
        {
          title: 'Bestätigen, was du bezahlt hast',
          text: 'Wenn du die Rechnung als bezahlt markierst, trägst du bei Bedarf den tatsächlichen Betrag ein. Recurred speichert ihn im Preisverlauf.'
        }
      ],
      sections: [
        {
          title: 'Was offen ist, bleibt offen',
          body: [
            'Eine verpasste Rechnung verschwindet nicht einfach. Jede offene Zahlung bleibt in der Liste der überfälligen Zahlungen, bis du sie als bezahlt markierst, und am Tag nach der Fälligkeit hakt Recurred nach.'
          ]
        },
        {
          title: 'Rechnungen, die jeden Monat anders ausfallen',
          body: [
            'Strom und Wasser kosten selten zweimal dasselbe. Trage beim Bezahlen den echten Betrag ein, dann zeigen Summen und Verlauf, was du wirklich ausgegeben hast, nicht bloß eine Schätzung.'
          ],
          bullets: [
            'Eine Liste für Abos und Rechnungen',
            'Eine Erinnerung vor jeder Fälligkeit, so früh du willst',
            'Alle Beträge in einer Summe, in deiner Währung'
          ]
        },
        {
          title: 'Fälliges direkt auf dem Home-Bildschirm',
          body: [
            'Das Widget „Als Nächstes“ zeigt die nächsten Zahlungen mit ihren Beträgen, Rechnungen eingeschlossen, ohne dass du die App öffnest.'
          ]
        }
      ],
      limits:
        'Recurred bezahlt keine Rechnungen und verbindet sich nicht mit deiner Bank oder deinen Konten bei Versorgern. Es erinnert dich und führt Buch. Die Rechnung bezahlst du wie gewohnt.',
      faq: [
        {
          q: 'Kann ich Rechnungen mit wechselnden Beträgen erfassen, etwa für Strom?',
          a: 'Ja. Wenn du die Rechnung als bezahlt markierst, gibst du ein, was sie tatsächlich gekostet hat. Recurred speichert den Betrag für diesen Monat, damit deine Summen stimmen.'
        },
        {
          q: 'Was passiert, wenn ich eine Rechnung vergesse?',
          a: 'Sie bleibt in der Liste der überfälligen Zahlungen, bis du sie als bezahlt markierst, und am Tag nach der Fälligkeit hakt Recurred nach.'
        },
        {
          q: 'Muss ich mein Bankkonto verknüpfen, um Rechnungen zu erfassen?',
          a: 'Nein. Recurred verbindet sich nie mit deiner Bank. Du trägst jede Rechnung einmal ein und bestätigst Zahlungen selbst.'
        },
        {
          q: 'Kann mich Recurred an die Miete erinnern?',
          a: 'Ja. Trage die Miete mit ihrem Fälligkeitstag ein, schalte die Erinnerung ein und lege fest, wie viele Tage vorher sie kommen soll.'
        }
      ]
    },
    'no-bank-login': {
      metaTitle: 'Abo-Manager ohne Bank-Login und ohne Konto | Recurred',
      metaDescription:
        'Abos verwalten ohne Bank-Login und ohne Konto. Deine Daten bleiben auf deinem Gerät und in deiner iCloud. Eintragen per Satz, Fingertipp oder CSV-Datei.',
      name: 'Ohne Bank-Login',
      h1: 'Ein Abo-Manager, der nie nach Bankdaten fragt',
      intro:
        'Recurred braucht weder Bankanbindung noch Konto. Deine Abos bleiben auf deinem Gerät und in deiner eigenen iCloud und werden nie an uns gesendet. Eingetragen sind sie trotzdem in Minuten, nicht an einem ganzen Abend.',
      card: 'Ohne Bankanbindung, ohne Konto. Deine Liste bleibt auf deinen Geräten und in deiner iCloud.',
      alts: [
        'Abos, die Recurred aus einem beschreibenden Satz ausgefüllt hat',
        'Abo hinzufügen in Recurred, mit beliebten Diensten zur Auswahl',
        'Recurred auf dem iPad mit Übersicht und Abos nebeneinander'
      ],
      steps: [
        {
          title: 'Beschreibe, wofür du zahlst',
          text: 'Tippe oder diktiere es ganz normal, etwa „Netflix 15,49 monatlich, Fitnessstudio 40 am 1.“, und Apple Intelligence ergänzt die Details auf deinem Gerät.'
        },
        {
          title: 'Oder auswählen und importieren',
          text: 'Wähle aus über 1.000 integrierten Diensten, finde per Suche das echte Logo jeder Firma oder importiere eine CSV-Datei.'
        },
        {
          title: 'Privat synchronisieren',
          text: 'Schalte den iCloud-Sync ein, dann erscheint deine Liste über deine eigene private iCloud auch auf deinen anderen Geräten.'
        }
      ],
      sections: [
        {
          title: 'Was dich eine Bankanbindung kosten würde',
          body: [
            'Abo-Manager mit Bankanbindung finden Abos, indem sie deine Umsätze auslesen. Dafür bekommt ein Dritter Zugriff auf deine Konten. Recurred geht den anderen Weg: Du sagst einmal, wofür du zahlst, und deine Finanzdaten bleiben immer bei dir.',
            'Ehrlich gesagt hat das einen Haken: Recurred kann kein Abo entdecken, das du vergessen hast. Ein kurzer Blick in die Einstellungen deines iPhone (dein Name, dann „Abonnements“) und in den Kontoauszug vom letzten Monat bringt die meisten ans Licht.'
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
            'Die Logo-Suche im Web sendet nur den eingegebenen Namen und lässt sich abschalten'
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
          q: 'Gibt es einen Abo-Manager ohne Bankzugriff?',
          a: 'Ja. Recurred arbeitet ausschließlich mit dem, was du selbst einträgst, ohne Bankanbindung und ohne Konto.'
        },
        {
          q: 'Findet Recurred meine Abos automatisch?',
          a: 'Nein. Ohne Bankzugriff geht das nicht. Mit einem kurzen Satz, der integrierten Liste oder einem CSV-Import sind sie aber schnell eingetragen.'
        },
        {
          q: 'Wo werden meine Daten gespeichert, und brauche ich ein Konto zum Synchronisieren?',
          a: 'Auf deinem Gerät und, wenn du den Sync einschaltest, in deiner eigenen privaten iCloud. Du brauchst kein Konto, und deine Abos werden nie an uns gesendet.'
        },
        {
          q: 'Kann ich meine Abos aus einer Tabelle importieren?',
          a: 'Ja. Importiere eine CSV-Datei mit Spalten für Name, Preis, Währung, Abrechnungszeitraum, Startdatum und Kategorie. Auf Wunsch gibt dir Recurred auch einen fertigen Prompt, mit dem ein KI-Tool jede Liste in so eine Datei umwandelt.'
        }
      ]
    },
    optimizer: {
      metaTitle: 'Welche Abos kündigen? Der Optimizer von Recurred fürs iPhone',
      metaDescription:
        'Halte eine Woche oder ein paar Monate fest, wie oft du jedes Abo nutzt. Der Optimizer zeigt, was weg kann und was du im Jahr sparst. Ohne Bank-Login.',
      name: 'Optimizer',
      h1: 'Welche Abos du kündigen kannst und was du dabei sparst',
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
          text: 'Wähle aus, was du prüfen willst, und einen Zeitraum: 1 oder 2 Wochen, 1, 3 oder 6 Monate oder ein Jahr.'
        },
        {
          title: 'Festhalten, wann du sie nutzt',
          text: 'Tippe auf „Heute“ oder auf Tage im Kalender. Wenn du willst, erinnert dich Recurred täglich oder wöchentlich ans Erfassen.'
        },
        {
          title: 'Das Ergebnis ansehen',
          text: 'Jeder Dienst wird danach bewertet, wie oft du ihn genutzt hast. Was du kaum oder nie genutzt hast, kann weg.'
        },
        {
          title: 'Kündigen und Bericht behalten',
          text: 'Markiere, was du kündigst, dann siehst du die jährliche Ersparnis. Den Bericht kannst du später noch einmal nachlesen.'
        }
      ],
      sections: [
        {
          title: 'Echte Nutzung statt Bauchgefühl',
          body: [
            'Nach einem Monat glauben die meisten, sie hätten einen Dienst öfter genutzt als tatsächlich. Wer die Tage gleich festhält, hat eine echte Entscheidungsgrundlage, und das Sortieren übernimmt der Optimizer.'
          ],
          bullets: [
            'Oft, mäßig oder kaum genutzt, auf einen Blick',
            'Nie genutzte Abos stehen ganz oben',
            'Die Ersparnis pro Jahr, in deiner Währung'
          ]
        },
        {
          title: 'Die Ersparnis in der Jahressumme sehen',
          body: [
            'Beendest du ein Abo, sinken die Monatsbalken und Jahressummen in der Analyse entsprechend. So siehst du die Ersparnis, statt sie dir nur vorzustellen.'
          ]
        }
      ],
      limits:
        'Recurred beobachtet nicht, wie du Apps nutzt, und kündigt nichts für dich. Du hältst die Nutzung selbst fest und kündigst beim jeweiligen Dienst.',
      faq: [
        {
          q: 'Woran erkenne ich, welche Abos ich nicht nutze?',
          a: 'Nimm sie für einen festen Zeitraum in den Optimizer auf und trage jeden Tag ein, an dem du sie nutzt. Am Ende siehst du, welche du kaum angerührt hast.'
        },
        {
          q: 'Kann Recurred Abos für mich kündigen?',
          a: 'Nein. Es zeigt, was du kündigen könntest und was du sparen würdest. Kündigen musst du beim Dienst selbst und das Abo dann in Recurred als beendet markieren.'
        },
        {
          q: 'Wie lange sollte ich die Nutzung erfassen, bevor ich entscheide?',
          a: 'Für die meisten Streaming- und App-Abos reicht ein Monat. Für ein Fitnessstudio oder ein Jahresabo ergeben drei Monate ein faireres Bild.'
        },
        {
          q: 'Erfasst der Optimizer meine Handynutzung automatisch?',
          a: 'Nein. Recurred beobachtet nie, was du in anderen Apps tust. Du tippst selbst die Tage an, an denen du einen Dienst genutzt hast.'
        }
      ]
    },
    'multi-currency': {
      metaTitle: 'Abos in mehreren Währungen verwalten: iPhone-App | Recurred',
      metaDescription:
        'Jedes Abo in seiner Währung, die Summe in deiner. 160 Währungen, aktuelle Wechselkurse, 24 Sprachen. Ohne Bank-Login, in jedem Land nutzbar.',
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
          title: 'Jedes Abo in seiner Währung eintragen',
          text: 'Wähle aus 160 Währungen die richtige, damit der Preis genau zum Kontoauszug passt.'
        },
        {
          title: 'Alles in einer Summe',
          text: 'Monats- und Jahressummen, Kalender und die Ersparnis im Optimizer erscheinen in deiner Basiswährung.'
        }
      ],
      sections: [
        {
          title: 'Aktuelle Kurse, auch offline',
          body: [
            'Recurred holt neue Wechselkurse von einem Dienst seines Entwicklers, sobald die alten einen Tag alt sind. Offline rechnet es mit den zuletzt geladenen Kursen weiter und sagt dir, wenn sie veraltet sind.'
          ],
          bullets: [
            'Übersicht, was du in welcher Währung zahlst',
            'Funktioniert in jedem Land gleich, ganz ohne Bank',
            'Recurred selbst spricht 24 Sprachen'
          ]
        },
        {
          title: 'Für alle, die zwischen Ländern leben',
          body: [
            'Expats, Studierende im Ausland und alle, die für Dienste in zwei Ländern zahlen, sehen eine Summe, die stimmt, statt jedes Mal im Kopf umzurechnen.'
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
          a: 'Von einem Kursdienst, den der Entwickler von Recurred betreibt. Die Kurse werden aktualisiert, sobald sie einen Tag alt sind, und abgerufen werden nur Kurse: Über dich wird nichts gesendet.'
        },
        {
          q: 'Wie viele Währungen werden unterstützt?',
          a: 'Insgesamt 160: vom US-Dollar und Euro bis zur ukrainischen Hrywnja und zur indischen Rupie.'
        },
        {
          q: 'Funktioniert Recurred in jedem Land?',
          a: 'Ja. Es braucht keine Bankanbindung und funktioniert daher überall gleich, in 24 Sprachen.'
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
          text: 'Wähle „Als Nächstes“ oder „Dieser Monat“ und wische zur gewünschten Größe.'
        },
        {
          title: 'Widget platzieren',
          text: 'Tippe auf „Widget hinzufügen“ und ziehe es an die gewünschte Stelle. Es aktualisiert sich von selbst.'
        }
      ],
      sections: [
        {
          title: '„Als Nächstes“: was als Erstes abgebucht wird',
          body: [
            'Das kleine Widget zeigt alles, was am nächsten Abbuchungstag fällig ist, samt Betrag. Das mittlere listet die nächsten drei Zahlungen mit Namen und Preis.'
          ]
        },
        {
          title: '„Dieser Monat“: wie der Monat läuft',
          body: [
            '„Dieser Monat“ zeigt, wie viel von den Ausgaben des Monats schon abgebucht ist und was der nächste Monat voraussichtlich kostet.'
          ],
          bullets: [
            'Für helle, dunkle und getönte Home-Bildschirme',
            'Beträge in deiner Basiswährung',
            'Auch auf dem iPad und auf dem Schreibtisch des Mac'
          ]
        }
      ],
      limits:
        'Widgets für den Sperrbildschirm gibt es noch nicht. Außerdem sind die Widgets zum Ansehen da, nicht zum Bearbeiten: Änderungen nimmst du in der App vor.',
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
          a: 'Noch nicht. Beide Widgets gibt es für den Home-Bildschirm von iPhone und iPad und für den Schreibtisch des Mac.'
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
      h1: 'Ein Abo-Manager, gemacht fürs iPhone Duo',
      intro:
        'Die meisten Apps werden auf dem iPhone Duo einfach gestreckt. Recurred hat für jede Lage ein eigenes Layout: zugeklappt das ganze Außendisplay, aufgeklappt zwei Spalten, die sich genau am Scharnier treffen.',
      card: 'Eigene Layouts zu- und aufgeklappt, mit Spalten, die sich am Falz teilen.',
      alts: [
        'Recurred auf einem aufgeklappten iPhone Duo mit dem Monat und anstehenden Zahlungen in zwei Spalten',
        'Recurred auf einem zugeklappten iPhone Duo, das das ganze Außendisplay nutzt',
        'Zahlungskalender, der zeigt, an welchem Tag jedes Abo abgebucht wird'
      ],
      steps: [
        {
          title: 'Zugeklappt nutzen',
          text: 'Auf dem Außendisplay läuft die ganze App, neben der Systemspalte und mit der Symbolleiste an der Seite.'
        },
        {
          title: 'Aufklappen für mehr Platz',
          text: 'Start, Analyse und die Details eines Abos verteilen sich auf zwei Spalten, die sich genau am Falz treffen.'
        },
        {
          title: 'Dreh es, wie du willst',
          text: 'Hoch- oder Querformat, Leserichtung von links oder von rechts: Jede Lage behält ihr eigenes Layout.'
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
            'Das Außendisplay ist schmal und hoch, mit der Systemspalte an einer Seite. Recurred baut sein Layout darum herum, damit Uhr und Kamera keine Tasten oder Beträge verdecken.'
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
          a: 'Start, Analyse und die Details eines Abos verteilen sich auf zwei Spalten, je eine auf jeder Seite des Scharniers. So siehst du mehr auf einmal.'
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
        'Eine native Mac-App, dazu iPad, iPhone und iPhone Duo, synchron über deine eigene iCloud. Ein kostenloser Download, kein Konto, keine Bankanbindung.',
      name: 'Mac und iPad',
      h1: 'Ein Abo-Manager für Mac, iPad und iPhone',
      intro:
        'Recurred ist auf jedem Gerät eine native App, keine gestreckte Handy-App. Trägst du auf dem iPhone ein Abo ein, ist es über deine eigene iCloud schon auf Mac und iPad.',
      card: 'Eine native App auf Mac, iPad, iPhone und iPhone Duo, synchron über iCloud.',
      alts: [
        'Recurred als native Mac-App mit dem Monat, anstehenden Zahlungen und allen Abos',
        'Recurred auf dem iPad mit Übersicht und Abos nebeneinander',
        'Recurred auf einem aufgeklappten iPhone Duo mit zwei Spalten'
      ],
      steps: [
        {
          title: 'Einmal laden',
          text: 'Ein kostenloser Download im App Store gilt für iPhone, iPad und Mac.'
        },
        {
          title: 'iCloud-Sync einschalten',
          text: 'Auf jedem Gerät, angemeldet mit demselben Apple Account. Ein Recurred-Konto brauchst du nicht.'
        },
        {
          title: 'Nimm, was gerade zur Hand ist',
          text: 'Was du auf einem Gerät änderst, erscheint auch auf den anderen.'
        }
      ],
      sections: [
        {
          title: 'Eine echte Mac-App',
          body: [
            'Ab macOS 15 läuft Recurred als native Mac-App in einem Fenster, das du beliebig groß ziehen kannst, mit Summen, Kalender und Liste über den ganzen Bildschirm verteilt. Dazu kommen Widgets für den Schreibtisch.'
          ]
        },
        {
          title: 'Mehr Platz auf dem iPad',
          body: [
            'Auf dem iPad stehen Übersicht, anstehende Zahlungen und Abos nebeneinander, und die Details eines Abos öffnen sich neben der Liste.'
          ],
          bullets: [
            'iPadOS 18 oder neuer',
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
          a: 'Ja. Schalte den Sync auf jedem Gerät mit demselben Apple Account ein, und deine Liste bleibt über deine private iCloud synchron.'
        },
        {
          q: 'Muss ich die App für jedes Gerät neu kaufen?',
          a: 'Nein. Es ist ein kostenloser Download aus dem App Store für iPhone, iPad und Mac.'
        },
        {
          q: 'Gibt es eine Version für Android oder Windows?',
          a: 'Nein. Recurred gibt es nur für Apple-Geräte, dafür auf jedem als vollwertige native App.'
        }
      ]
    }
  }
} satisfies FeaturesCopy
