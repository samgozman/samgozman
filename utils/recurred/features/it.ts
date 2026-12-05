import type { FeaturesCopy } from './types'

export default {
  hub: {
    metaTitle: 'Funzioni di Recurred: gestione abbonamenti e bollette iPhone',
    metaDescription:
      'Calendario pagamenti, promemoria prove gratuite, bollette in ritardo, ogni valuta, widget, Optimizer. iPhone, iPad, Mac, iPhone Duo. Senza banca collegata.',
    h1: 'Tutto quello che fa Recurred, una funzione alla volta',
    intro:
      'Recurred tiene abbonamenti e bollette in un unico elenco privato, ti avvisa prima che escano i soldi e ti mostra cosa conviene disdire. Scegli una funzione per scoprire come si usa.',
    faq: [
      {
        q: 'Recurred è gratuita?',
        a: "Sì. Recurred si scarica gratis, senza pubblicità, e non serve nessun abbonamento per tenere d'occhio i tuoi abbonamenti."
      },
      {
        q: "Recurred mi chiede l'accesso alla banca?",
        a: 'No. Aggiungi tu quello che paghi: con una frase, da un elenco di servizi popolari o da un file CSV. Nessun collegamento alla banca e nessun account da creare.'
      },
      {
        q: 'Su quali dispositivi funziona?',
        a: 'iPhone con iOS 18 o versioni successive, iPhone Duo chiuso o aperto, iPad con iPadOS 18 o versioni successive e Mac con macOS 15 o versioni successive. Un solo download vale per tutti, sincronizzati tramite il tuo iCloud.'
      },
      {
        q: 'In quali lingue è disponibile Recurred?',
        a: 'Recurred è tradotta in 24 lingue e funziona con 160 valute.'
      }
    ]
  },
  ui: {
    features: 'Funzioni',
    howItWorks: 'Come funziona',
    limitsTitle: 'Cosa Recurred non fa',
    faqTitle: 'Domande e risposte.',
    related: 'Funzioni correlate',
    allFeatures: 'Vedi tutte le funzioni',
    learnMore: 'Scopri di più',
    ctaTitle: 'Provala con i tuoi abbonamenti.'
  },
  pages: {
    'free-trial-reminders': {
      metaTitle: 'App promemoria prove gratuite per iPhone | Recurred',
      metaDescription:
        'Un promemoria prima che la prova gratuita diventi a pagamento e il primo addebito già in calendario. Senza account né banca collegata. Gratis su App Store.',
      name: 'Promemoria prove gratuite',
      h1: 'Promemoria per le prove gratuite, prima del primo addebito',
      intro:
        'Aggiungi una prova gratuita con la data in cui finisce e Recurred ti avvisa prima che diventi a pagamento. Decidi in tempo se tenerla, e in ogni caso il primo addebito ti aspetta nel calendario.',
      card: "Un promemoria prima che una prova diventi un pagamento, con tutto l'anticipo che ti serve.",
      alts: [
        'Aggiunta di un abbonamento in Recurred, con i servizi popolari tra cui scegliere',
        'Calendario dei pagamenti con il giorno in cui viene addebitato ogni abbonamento',
        'Widget Prossimi con i prossimi addebiti e i relativi prezzi'
      ],
      steps: [
        {
          title: 'Aggiungi la prova',
          text: 'Scegli il servizio o scrivine il nome, poi inserisci il giorno in cui finisce la prova e quanto costerà dopo.'
        },
        {
          title: "Scegli quando ricevere l'avviso",
          text: 'Attiva il promemoria: lo stesso giorno, oppure 1, 2, 3, 7, 14, 30 o 90 giorni prima.'
        },
        {
          title: 'Decidi in tempo',
          text: "Disdici nel servizio prima dell'addebito, oppure tienila e lascia che Recurred la segua da lì in poi come abbonamento a pagamento."
        }
      ],
      sections: [
        {
          title: "Perché un'app di promemoria è meglio di un avviso in Calendario",
          body: [
            "Un avviso in Calendario o in Promemoria esiste solo se ti ricordi di crearlo, e non sa nulla del prezzo. Le prove iniziate su un sito web, in palestra o in un altro store non compaiono nemmeno nelle impostazioni dell'iPhone.",
            "In Recurred la prova sta accanto a tutto il resto che paghi, con la data di fine, il prezzo che seguirà e un promemoria all'ora del giorno che scegli tu."
          ],
          bullets: [
            "Mostra ogni prova come “La prova finisce domani” o “tra 3 giorni”, così salta all'occhio",
            'Mette nel calendario dei pagamenti il primo addebito dopo la prova',
            'Funziona con le prove di App Store e con qualsiasi altro servizio'
          ]
        },
        {
          title: 'Il primo addebito, già nel calendario',
          body: [
            "Una prova che diventa a pagamento viene addebitata a partire dal giorno in cui finisce. Quell'addebito compare nel calendario dei pagamenti e nel totale del mese, così lo vedi arrivare in anticipo."
          ]
        },
        {
          title: 'Anche sulla schermata Home',
          body: [
            "Il widget Prossimi mostra gli addebiti in arrivo senza aprire l'app, compreso il primo addebito dopo una prova."
          ]
        }
      ],
      limits:
        'Recurred non trova le prove al posto tuo e non le disdice. Non ha accesso ai tuoi account, quindi aggiungi tu ogni prova e la disdici nel servizio.',
      faq: [
        {
          q: 'Con quanto anticipo devo disdire una prova gratuita?',
          a: 'La maggior parte degli abbonamenti di App Store si rinnova se non disdici almeno 24 ore prima della fine della prova, e gli altri servizi hanno le loro regole. Un promemoria da 1 a 3 giorni prima della scadenza ti lascia margine in ogni caso.'
        },
        {
          q: 'Dove vedo quando finiscono le mie prove di App Store?',
          a: 'Su iPhone, apri Impostazioni, tocca il tuo nome, poi Abbonamenti. Recurred è il posto dove le tieni insieme alle prove nate su siti web e altri store.'
        },
        {
          q: 'Recurred mi avvisa in automatico?',
          a: "Sì, una volta attivato il promemoria dell'abbonamento. Scegli tu quanti giorni prima, e un'unica ora del giorno per tutti i promemoria in Impostazioni."
        },
        {
          q: 'Cosa succede in Recurred quando la prova finisce?',
          a: "Una prova aggiunta come parte di un abbonamento diventa quell'abbonamento a pagamento e continua a rinnovarsi nel tuo elenco finché non lo termini. Una prova a sé, invece, finisce e basta."
        }
      ]
    },
    'payment-calendar': {
      metaTitle: 'Calendario pagamenti abbonamenti per iPhone e Mac | Recurred',
      metaDescription:
        'Ogni rinnovo e bolletta in un calendario, con il totale del mese nella tua valuta. Mesi futuri, widget e sincronizzazione iCloud. Senza banca collegata.',
      name: 'Calendario dei pagamenti',
      h1: 'Un calendario dei pagamenti per abbonamenti e bollette',
      intro:
        'Recurred mette ogni addebito nel giorno in cui arriva, con il totale del mese, quello che deve ancora arrivare e quello in ritardo, convertiti nella tua valuta. Scorri avanti per vedere quali mesi saranno più cari.',
      card: 'Ogni addebito nel suo giorno, con il totale del mese e i mesi a venire.',
      alts: [
        "Calendario dei pagamenti con l'icona di ogni abbonamento nel giorno dell'addebito",
        'Widget Questo mese con quanto del mese è già stato pagato',
        'Recurred su Mac con il mese e ogni abbonamento in una sola finestra'
      ],
      steps: [
        {
          title: 'Aggiungi quello che paghi',
          text: 'Abbonamenti, affitto, utenze, assicurazioni: ognuno con prezzo, ciclo di fatturazione e prossima data.'
        },
        {
          title: 'Apri il calendario',
          text: "Ogni giorno mostra le icone di ciò che viene addebitato, e l'intestazione mostra il totale del mese, gli importi in arrivo e quelli in ritardo."
        },
        {
          title: 'Guarda avanti',
          text: 'Scorri fino a qualsiasi mese entro due anni per vedere quando si accumulano abbonamenti annuali e bollette.'
        }
      ],
      sections: [
        {
          title: 'Vedi arrivare i mesi più cari',
          body: [
            'Gli abbonamenti annuali si dimenticano facilmente, finché tre non cadono nella stessa settimana. Nel calendario stanno nei loro giorni effettivi, con mesi di anticipo, accanto a ogni addebito mensile.'
          ],
          bullets: [
            'Rinnovi mensili, annuali, settimanali e personalizzati',
            'Le bollette che paghi a mano, con quelle in ritardo segnalate',
            'Importi nella valuta di ogni abbonamento, totali nella tua'
          ]
        },
        {
          title: "Il mese a colpo d'occhio, senza aprire l'app",
          body: [
            'Il widget Questo mese mostra quanto è già uscito questo mese e quanto si prospetta di spendere il mese prossimo.'
          ]
        },
        {
          title: 'Lo stesso calendario su ogni dispositivo',
          body: [
            'Su iPad e Mac il calendario ha lo spazio per stare accanto al tuo elenco e ai totali. Tutto resta sincronizzato tramite il tuo iCloud.'
          ]
        }
      ],
      limits:
        'Recurred non legge gli estratti conto della banca o della carta. Il calendario mostra quello che aggiungi, quindi è completo quanto il tuo elenco.',
      faq: [
        {
          q: 'Posso vedere tutti i rinnovi dei miei abbonamenti su un solo calendario?',
          a: "Sì. Ogni abbonamento e ogni bolletta compare nel giorno dell'addebito, e l'intestazione del mese somma il totale, quello che deve ancora arrivare e ciò che è in ritardo."
        },
        {
          q: "Il calendario include anche spese come l'affitto?",
          a: 'Sì. Imposta una bolletta come pagamento manuale: compare nel calendario come qualsiasi abbonamento e viene segnalata quando il giorno passa senza pagamento.'
        },
        {
          q: 'Quanto avanti posso guardare?',
          a: 'Fino a due anni in entrambe le direzioni, un mese alla volta.'
        },
        {
          q: 'Si sincronizza tra iPhone e Mac?',
          a: 'Sì, tramite il tuo iCloud privato. Nessun account da creare.'
        }
      ]
    },
    'bill-reminders': {
      metaTitle: 'App promemoria scadenze bollette per iPhone | Recurred',
      metaDescription:
        'Affitto, luce e altre bollette accanto agli abbonamenti. Ricevi un promemoria, vedi cosa è in ritardo e registra quanto hai pagato. Senza banca collegata.',
      name: 'Promemoria bollette',
      h1: 'Promemoria per le bollette che sanno quando non hai pagato',
      intro:
        'Alcune bollette non si pagano da sole. Segna affitto, luce o una fattura come pagamento manuale e Recurred ti avvisa prima della scadenza, ti dice quando il giorno passa senza pagamento e registra quanto hai pagato davvero.',
      card: 'Affitto e utenze accanto agli abbonamenti, con le bollette in ritardo segnalate.',
      alts: [
        'Bollette in ritardo in Recurred in attesa di essere segnate come pagate',
        'Schermata Home di Recurred con i prossimi addebiti e ogni abbonamento',
        'Widget Prossimi con i prossimi addebiti e i relativi prezzi'
      ],
      steps: [
        {
          title: 'Aggiungi la bolletta',
          text: "Scegli Affitto, Elettricità, Acqua o un'altra bolletta, oppure scrivine una tua, con l'importo abituale e la scadenza."
        },
        {
          title: 'Impostala come pagamento manuale',
          text: 'Da quel momento Recurred si aspetta che confermi ogni pagamento, invece di dare per scontato che sia andato a buon fine.'
        },
        {
          title: 'Conferma quanto hai pagato',
          text: "Quando la segni come pagata, inserisci l'importo reale se è cambiato. Recurred lo conserva nello storico prezzi della bolletta."
        }
      ],
      sections: [
        {
          title: "In ritardo è uno stato, non un'ipotesi",
          body: [
            'Una bolletta dimenticata non sparisce in silenzio. Ogni addebito non pagato resta tra quelli in ritardo finché non lo segni come pagato, e Recurred ti manda un promemoria il giorno dopo la scadenza.'
          ]
        },
        {
          title: 'Bollette che cambiano ogni mese',
          body: [
            "Le bollette di luce e acqua non sono quasi mai uguali. Registra l'importo reale quando paghi, e totali e storico seguono quello che hai speso davvero invece di una stima."
          ],
          bullets: [
            'Un solo elenco per abbonamenti e bollette',
            "Un promemoria prima di ogni scadenza, con tutto l'anticipo che vuoi",
            'Ogni importo convertito in un unico totale nella tua valuta'
          ]
        },
        {
          title: 'Le scadenze, sulla schermata Home',
          body: [
            "Il widget Prossimi mostra i prossimi addebiti e i relativi importi, bollette comprese, senza aprire l'app."
          ]
        }
      ],
      limits:
        'Recurred non paga le bollette e non si collega alla banca né agli account dei fornitori. Ti avvisa e tiene traccia; la bolletta la paghi dove la paghi di solito.',
      faq: [
        {
          q: 'Posso tenere traccia di bollette che cambiano ogni mese, come la luce?',
          a: "Sì. Quando segni la bolletta come pagata, inserisci quanto è costata davvero. Recurred salva quell'importo per quel mese e mantiene precisi i totali."
        },
        {
          q: 'Cosa succede se mi dimentico una bolletta?',
          a: 'Resta tra gli addebiti in ritardo finché non la segni come pagata, e Recurred ti manda un promemoria il giorno dopo la scadenza.'
        },
        {
          q: 'Devo collegare la banca per tenere traccia delle bollette?',
          a: 'No. Recurred non si collega mai alla tua banca. Aggiungi ogni bolletta una volta e confermi tu i pagamenti.'
        },
        {
          q: "Può ricordarmi l'affitto?",
          a: 'Sì. Aggiungi Affitto con il giorno di scadenza, attiva il promemoria e scegli quanti giorni prima vuoi riceverlo.'
        }
      ]
    },
    'no-bank-login': {
      metaTitle: 'Gestione abbonamenti senza accesso alla banca | Recurred',
      metaDescription:
        'Gestisci gli abbonamenti senza collegare la banca e senza account. Dati sul dispositivo e nel tuo iCloud. Aggiungili con una frase, un tocco o un CSV.',
      name: 'Senza accesso alla banca',
      h1: 'Gestisci gli abbonamenti senza collegare la banca',
      intro:
        'Recurred non si collega alla banca e non ha account. I tuoi abbonamenti restano sul tuo dispositivo e nel tuo iCloud, e non ci vengono mai inviati. Aggiungerli richiede comunque pochi minuti, non una serata.',
      card: 'Nessun collegamento alla banca, nessun account, e il tuo elenco non lascia mai i tuoi dispositivi e iCloud.',
      alts: [
        'Abbonamenti compilati da Recurred a partire da una frase che li descrive',
        'Aggiunta di un abbonamento in Recurred, con i servizi popolari tra cui scegliere',
        'Recurred su iPad con la dashboard e gli abbonamenti affiancati'
      ],
      steps: [
        {
          title: 'Descrivi quello che paghi',
          text: 'Scrivilo o dettalo a parole tue, come “Netflix 15,49 al mese, palestra 40 il primo del mese”. Apple Intelligence compila i dettagli sul tuo dispositivo.'
        },
        {
          title: 'Oppure scegli e importa',
          text: 'Scegli tra 1.329 servizi integrati, cerca qualsiasi azienda per usarne il vero logo, oppure importa un file CSV.'
        },
        {
          title: 'Sincronizza, in privato',
          text: 'Attiva la sincronizzazione iCloud e il tuo elenco compare sugli altri dispositivi, tramite il tuo iCloud privato.'
        }
      ],
      sections: [
        {
          title: 'Quanto ti costerebbe collegare la banca',
          body: [
            "Le app collegate alla banca trovano gli abbonamenti leggendo i tuoi movimenti, il che significa dare a terzi l'accesso ai tuoi conti. Recurred fa il contrario: le dici tu cosa paghi, una volta sola, e nessun dato finanziario esce mai dalle tue mani.",
            "Il compromesso è onesto: Recurred non può scoprire un abbonamento che hai dimenticato. Basta un'occhiata sull'iPhone a Impostazioni, poi al tuo nome, poi ad Abbonamenti, e all'estratto conto del mese scorso per ritrovarne quasi tutti."
          ]
        },
        {
          title: 'Dove vivono i tuoi dati',
          body: [
            'Tutto quello che aggiungi è salvato sul tuo dispositivo. Con la sincronizzazione iCloud attiva, viaggia tramite il tuo iCloud privato tra iPhone, iPad e Mac. Non esiste un account Recurred né un server Recurred che conservi il tuo elenco.'
          ],
          bullets: [
            'Né pubblicità né tracciamento',
            'Dati di utilizzo anonimi solo se vuoi',
            'La ricerca online dei loghi invia solo il nome che digiti, e puoi disattivarla'
          ]
        },
        {
          title: 'Schermi più grandi, stessa privacy',
          body: [
            "Su iPad e Mac vedi una parte più ampia dell'elenco e dei totali in un colpo solo, con lo stesso salvataggio in locale e la stessa sincronizzazione iCloud."
          ]
        }
      ],
      limits:
        "Senza accesso alla banca, Recurred non può rilevare gli abbonamenti in automatico né accorgersi di un addebito che non hai aggiunto. L'elenco resta nelle tue mani.",
      faq: [
        {
          q: "Esiste un'app per gli abbonamenti che non richiede l'accesso alla banca?",
          a: 'Sì. Recurred funziona solo con quello che aggiungi tu, senza collegamento alla banca e senza account.'
        },
        {
          q: 'Recurred trova i miei abbonamenti in automatico?',
          a: "No. Senza accesso alla banca non può farlo. Ma aggiungerli è veloce: basta descriverli in una frase, sceglierli dall'elenco integrato o importare un CSV."
        },
        {
          q: 'Dove sono salvati i miei dati, e serve un account per sincronizzarli?',
          a: 'Sul tuo dispositivo, e nel tuo iCloud privato se attivi la sincronizzazione. Non serve nessun account, e i tuoi abbonamenti non ci vengono mai inviati.'
        },
        {
          q: 'Posso importare i miei abbonamenti da un foglio di calcolo?',
          a: 'Sì. Importa un CSV con le colonne nome, prezzo, valuta, ciclo di fatturazione, data di inizio e categoria. Recurred può anche darti un prompt pronto per trasformare qualsiasi elenco in quel file con uno strumento di intelligenza artificiale.'
        }
      ]
    },
    optimizer: {
      metaTitle: "Quali abbonamenti disdire? L'Optimizer di Recurred per iPhone",
      metaDescription:
        "Segna per una settimana o qualche mese quanto usi ogni abbonamento: l'Optimizer mostra cosa disdire e il risparmio annuo. Senza banca collegata.",
      name: "L'Optimizer",
      h1: 'Scopri quali abbonamenti disdire e quanto risparmi',
      intro:
        "Tutti dicono di disdire quello che non usi, ma nessuno dice come capirlo. L'Optimizer ti fa registrare l'utilizzo reale per un periodo stabilito, poi ordina i tuoi abbonamenti in base a quello e ti mostra il risparmio annuale se tagli il resto.",
      card: "Registra l'utilizzo reale per un po', poi vedi cosa tagliare e quanto risparmi in un anno.",
      alts: [
        "Riepilogo dell'Optimizer con il risparmio annuale degli abbonamenti disdetti",
        'Barre della spesa mensile e il riepilogo annuale in Recurred'
      ],
      steps: [
        {
          title: 'Scegli gli abbonamenti e un periodo',
          text: 'Scegli cosa valutare e monitoralo per 1 o 2 settimane, 1, 3 o 6 mesi, oppure un anno.'
        },
        {
          title: 'Segna i giorni in cui li usi',
          text: "Tocca Oggi, oppure tocca i giorni nel calendario. Se vuoi, c'è anche un promemoria giornaliero o settimanale per ricordarti di segnarli."
        },
        {
          title: 'Guarda il verdetto',
          text: 'Ogni servizio viene valutato in base a quanto spesso lo hai usato. Quelli usati a malapena o mai sono quelli da tagliare.'
        },
        {
          title: 'Taglia e conserva il resoconto',
          text: 'Segna cosa stai disdicendo per vedere il risparmio annuale, e conserva il resoconto da riguardare in seguito.'
        }
      ],
      sections: [
        {
          title: 'In base a cosa hai fatto, non a cosa ricordi',
          body: [
            "Dopo un mese, quasi tutti credono di usare un servizio più di quanto lo usino davvero. Registrare i giorni mentre succedono ti dà dati concreti su cui decidere, e l'Optimizer fa il resto."
          ],
          bullets: [
            "Usati spesso, a volte o raramente, a colpo d'occhio",
            'Gli abbonamenti che non hai mai aperto segnalati per primi',
            'Il risparmio mostrato su base annua, nella tua valuta'
          ]
        },
        {
          title: 'Vedi la differenza nel totale annuale',
          body: [
            'Quando termini un abbonamento, le barre mensili e i totali annuali in Analisi scendono di conseguenza, così il risparmio si vede, non è solo una promessa.'
          ]
        }
      ],
      limits:
        "Recurred non osserva come usi le app e non disdice nulla al posto tuo. Registri tu l'utilizzo e disdici in ogni servizio.",
      faq: [
        {
          q: 'Come faccio a sapere quali abbonamenti non uso?',
          a: "Monitorali per un periodo stabilito nell'Optimizer e segna ogni giorno in cui li usi. Alla fine ti mostra quelli che hai toccato a malapena."
        },
        {
          q: 'Recurred può disdire gli abbonamenti al posto mio?',
          a: "No. Ti mostra cosa disdire e quanto risparmieresti; la disdetta la fai nel servizio stesso, poi segni l'abbonamento come terminato in Recurred."
        },
        {
          q: 'Per quanto tempo devo monitorare prima di decidere?',
          a: 'Un mese va bene per la maggior parte degli abbonamenti di streaming e app. Per una palestra o un abbonamento annuale, tre mesi danno un quadro più corretto.'
        },
        {
          q: "L'Optimizer monitora in automatico come uso il telefono?",
          a: 'No. Recurred non guarda mai cosa fai nelle altre app. Sei tu a toccare i giorni in cui hai usato ogni servizio.'
        }
      ]
    },
    'multi-currency': {
      metaTitle: 'Gestione abbonamenti in più valute per iPhone | Recurred',
      metaDescription:
        'Ogni abbonamento nella sua valuta, un solo totale nella tua. 160 valute, tassi aggiornati, 24 lingue. Funziona in ogni Paese, senza banca collegata.',
      name: 'Ogni valuta',
      h1: 'Abbonamenti in qualsiasi valuta, un solo totale',
      intro:
        "Paghi un servizio in dollari, un altro in sterline e l'affitto in euro? Recurred tiene ogni abbonamento nella valuta in cui lo paghi e somma tutto nella tua.",
      card: 'Ogni abbonamento nella sua valuta, ogni totale nella tua.',
      alts: [
        'Spesa mensile, il riepilogo annuale e la ripartizione per valuta',
        'Schermata Home di Recurred con i prossimi addebiti e gli abbonamenti'
      ],
      steps: [
        {
          title: 'Imposta la valuta base',
          text: 'Recurred parte dalla valuta del tuo dispositivo. Puoi cambiarla quando vuoi in Impostazioni.'
        },
        {
          title: 'Aggiungi ogni abbonamento come lo paghi',
          text: "Scegli la sua valuta tra 160, così il prezzo corrisponde esattamente all'estratto conto."
        },
        {
          title: 'Leggi un solo totale',
          text: "Totali del mese e dell'anno, il calendario e i risparmi dell'Optimizer compaiono tutti nella tua valuta base."
        }
      ],
      sections: [
        {
          title: 'Tassi sempre aggiornati, anche offline',
          body: [
            "Quando i tassi di cambio hanno più di un giorno, Recurred li aggiorna da un servizio gestito da chi sviluppa l'app. Senza connessione continua a usare gli ultimi tassi disponibili, e ti avvisa se diventano datati."
          ],
          bullets: [
            'Una ripartizione di quanto paghi in ogni valuta',
            'Funziona allo stesso modo in ogni Paese, senza bisogno della banca',
            "E l'app stessa parla 24 lingue"
          ]
        },
        {
          title: 'Pensata per chi vive tra più Paesi',
          body: [
            "Chi vive all'estero, chi studia fuori e chiunque paghi servizi in due Paesi ottiene un unico numero affidabile, invece di fare ogni volta il cambio a mente."
          ]
        }
      ],
      limits:
        'Recurred converte solo per la visualizzazione e i totali. Non sposta denaro e non mostra le commissioni che la banca aggiunge ai pagamenti in valuta estera.',
      faq: [
        {
          q: 'Il totale viene convertito nella mia valuta?',
          a: 'Sì. Ogni totale, grafico e risparmio è mostrato nella tua valuta base, mentre ogni abbonamento mantiene la sua.'
        },
        {
          q: 'Da dove arrivano i tassi di cambio?',
          a: 'Da un servizio di tassi gestito da chi sviluppa Recurred. Si aggiornano quando hanno più di un giorno, e vengono scaricati solo i tassi: nulla su di te viene inviato.'
        },
        {
          q: 'Quante valute sono supportate?',
          a: "Centosessanta, dal dollaro statunitense e dall'euro alla grivna ucraina e alla rupia indiana."
        },
        {
          q: 'Funziona anche fuori dagli Stati Uniti?',
          a: 'Sì. Non richiede alcun collegamento alla banca, quindi funziona allo stesso modo in qualsiasi Paese, in 24 lingue.'
        }
      ]
    },
    widgets: {
      metaTitle: 'Widget abbonamenti per iPhone: Prossimi e Questo mese',
      metaDescription:
        'I prossimi addebiti e la spesa del mese sulla schermata Home. Cosa mostrano i widget Prossimi e Questo mese di Recurred, le dimensioni e come aggiungerli.',
      name: 'Widget',
      h1: 'Widget per gli abbonamenti sulla schermata Home',
      intro:
        "I widget di Recurred mostrano cosa sta per essere addebitato e come sta andando il mese, senza aprire l'app. Prossimi è disponibile in formato piccolo e medio, Questo mese in formato medio.",
      card: 'I prossimi addebiti e la spesa del mese, direttamente sulla schermata Home.',
      alts: [
        'Widget Prossimi con i tre addebiti in arrivo e i relativi prezzi',
        'Widget Questo mese con quanto hai pagato finora',
        'Schermata Home di Recurred con i prossimi addebiti e gli abbonamenti'
      ],
      steps: [
        {
          title: 'Tieni premuta la schermata Home',
          text: 'Aspetta che le app inizino a muoversi, poi tocca Modifica e Aggiungi widget.'
        },
        {
          title: 'Cerca Recurred',
          text: 'Scegli Prossimi o Questo mese e scorri fino alla dimensione che preferisci.'
        },
        {
          title: 'Posizionalo',
          text: 'Tocca Aggiungi widget e trascinalo dove vuoi. Si aggiorna da solo.'
        }
      ],
      sections: [
        {
          title: 'Prossimi: cosa viene addebitato per primo',
          body: [
            "Il widget piccolo raccoglie tutto ciò che scade nel prossimo giorno di addebito, con l'importo. Quello medio elenca i prossimi tre pagamenti con nomi e prezzi."
          ]
        },
        {
          title: 'Questo mese: come sta andando il mese',
          body: [
            'Questo mese mostra quanta parte della spesa del mese è già uscita e quanto si prospetta di spendere il mese prossimo.'
          ],
          bullets: [
            'Schermate Home chiare, scure e colorate',
            'Importi nella tua valuta base',
            'Anche su iPad e sulla scrivania del Mac'
          ]
        }
      ],
      limits:
        "Per ora non ci sono widget per la schermata di blocco, e i widget servono per consultare, non per modificare: le modifiche si fanno nell'app.",
      faq: [
        {
          q: 'Cosa mostrano i widget di Recurred?',
          a: 'Prossimi mostra gli addebiti in arrivo con i relativi importi. Questo mese mostra quanto è stato pagato questo mese e una previsione per il mese prossimo.'
        },
        {
          q: 'Quali dimensioni sono disponibili?',
          a: 'Prossimi è disponibile in formato piccolo e medio, Questo mese in formato medio.'
        },
        {
          q: 'Ci sono widget per la schermata di blocco?',
          a: 'Non ancora. Entrambi i widget sono per la schermata Home, su iPhone e iPad, e per la scrivania su Mac.'
        },
        {
          q: 'I widget sono gratuiti?',
          a: 'Sì, sono inclusi nel download gratuito.'
        }
      ]
    },
    'iphone-duo': {
      metaTitle: 'App per gestire gli abbonamenti su iPhone Duo | Recurred',
      metaDescription:
        'Recurred è pensata per iPhone Duo, con layout dedicati chiuso e aperto: tutto lo schermo esterno e due colonne divise sulla piega. Gratis su App Store.',
      name: 'iPhone Duo',
      h1: "Un'app per gestire gli abbonamenti pensata per iPhone Duo",
      intro:
        'Su iPhone Duo la maggior parte delle app si limita ad allargarsi. Recurred ha un layout per ogni posizione: tutto lo schermo esterno quando è chiuso, e due colonne che si incontrano esattamente sulla cerniera quando lo apri.',
      card: 'Un layout dedicato da chiuso e da aperto, con colonne divise sulla piega.',
      alts: [
        'Recurred su un iPhone Duo aperto con il mese e i prossimi addebiti su due colonne',
        'Recurred su un iPhone Duo chiuso, che usa tutto lo schermo esterno',
        'Calendario dei pagamenti con il giorno in cui viene addebitato ogni abbonamento'
      ],
      steps: [
        {
          title: 'Usalo da chiuso',
          text: "Lo schermo esterno ospita l'app completa, disposta accanto alla colonna di sistema, con la barra degli strumenti sul lato."
        },
        {
          title: 'Aprilo per vedere di più',
          text: 'Home, Analisi e i dettagli di un abbonamento si dividono in due colonne che si incontrano esattamente sulla piega.'
        },
        {
          title: 'Giralo come vuoi',
          text: 'In verticale o in orizzontale, da sinistra a destra o da destra a sinistra, ogni posizione mantiene il suo layout.'
        }
      ],
      sections: [
        {
          title: 'Due colonne, divise sulla cerniera',
          body: [
            'Da aperto, Recurred mette il tuo mese accanto a ciò che scade a breve, e il tuo elenco accanto ai dettagli. Niente si trova a cavallo della piega, così nessuna delle due metà è scomoda da leggere.'
          ]
        },
        {
          title: 'Da chiuso, senza spazio sprecato',
          body: [
            "Lo schermo esterno è stretto e alto, con la colonna di sistema lungo un lato. Recurred adatta il layout attorno a essa, così pulsanti e importi restano lontani dall'ora e dalla fotocamera."
          ]
        },
        {
          title: 'Lo stesso elenco su tutti i tuoi dispositivi',
          body: [
            'Tutto quello che aggiungi su iPhone Duo lo trovi anche su iPad e Mac, tramite il tuo iCloud.'
          ]
        }
      ],
      limits:
        'I layout per iPhone Duo richiedono la versione di iOS con cui viene fornito iPhone Duo. Sugli altri iPhone Recurred usa il suo layout normale per iPhone.',
      faq: [
        {
          q: 'Recurred è ottimizzata per iPhone Duo?',
          a: 'Sì. Ha layout dedicati per lo schermo esterno da chiuso e per lo schermo interno da aperto, comprese due colonne divise sulla piega.'
        },
        {
          q: 'Cosa cambia quando lo apro?',
          a: 'Home, Analisi e i dettagli degli abbonamenti si distribuiscono su due colonne, una per lato della cerniera, così vedi più cose insieme.'
        },
        {
          q: 'I miei dati si sincronizzano tra iPhone Duo e gli altri dispositivi?',
          a: 'Sì, tramite il tuo iCloud privato, senza account da creare.'
        },
        {
          q: 'È gratuita su iPhone Duo?',
          a: 'Sì. È lo stesso download gratuito che su qualsiasi altro iPhone, iPad o Mac.'
        }
      ]
    },
    'mac-ipad': {
      metaTitle: 'App gestione abbonamenti per Mac, iPad e iPhone | Recurred',
      metaDescription:
        "Un'app Mac nativa, più iPad, iPhone e iPhone Duo, sincronizzati con il tuo iCloud. Un solo download gratuito, nessun account, nessuna banca da collegare.",
      name: 'Mac e iPad',
      h1: "Un'unica app per gli abbonamenti su Mac, iPad e iPhone",
      intro:
        "Recurred è un'app nativa su ogni dispositivo, non un'app per telefono semplicemente ingrandita. Aggiungi un abbonamento su iPhone e lo trovi già su Mac e iPad, tramite il tuo iCloud.",
      card: "Un'app nativa su Mac, iPad, iPhone e iPhone Duo, sincronizzata tramite iCloud.",
      alts: [
        'Recurred come app Mac nativa con il mese, i prossimi addebiti e ogni abbonamento',
        'Recurred su iPad con la dashboard e gli abbonamenti affiancati',
        'Recurred su un iPhone Duo aperto con due colonne'
      ],
      steps: [
        {
          title: 'Scarica una volta sola',
          text: "Un'unica pagina di App Store vale per iPhone, iPad e Mac, senza costi."
        },
        {
          title: 'Attiva la sincronizzazione iCloud',
          text: 'Su ogni dispositivo, con lo stesso Account Apple. Non serve nessun account Recurred.'
        },
        {
          title: 'Usa quello che hai più vicino',
          text: 'Le modifiche fatte su un dispositivo compaiono sugli altri.'
        }
      ],
      sections: [
        {
          title: 'Una vera app per Mac',
          body: [
            'Su macOS 15 o versioni successive Recurred funziona come app Mac nativa, in una finestra ridimensionabile, con totali, calendario ed elenco distribuiti sullo schermo. Include anche i widget per la scrivania.'
          ]
        },
        {
          title: 'Più spazio per vedere tutto su iPad',
          body: [
            "Su iPad la dashboard, i prossimi addebiti e gli abbonamenti stanno affiancati, e i dettagli di un abbonamento si aprono accanto all'elenco."
          ],
          bullets: [
            'iPadOS 18 o versioni successive',
            'Funziona in Split View e nelle finestre di Stage Manager',
            'Stesso elenco e stesse impostazioni tramite iCloud'
          ]
        },
        {
          title: 'E su iPhone Duo',
          body: [
            'Da chiuso o da aperto, iPhone Duo ha i suoi layout dedicati, con due colonne divise sulla piega.'
          ]
        }
      ],
      limits:
        'La sincronizzazione richiede iCloud su ogni dispositivo con lo stesso Account Apple. Non esiste una versione per Android, Windows o web.',
      faq: [
        {
          q: 'Esiste una vera app per Mac?',
          a: "Sì. Recurred è un'app Mac nativa per macOS 15 o versioni successive, non un'app per iPad eseguita sul Mac."
        },
        {
          q: 'La sincronizzazione iCloud funziona tra iPhone, iPad e Mac?',
          a: 'Sì. Attiva la sincronizzazione su ogni dispositivo con lo stesso Account Apple, e il tuo elenco resta allineato tramite il tuo iCloud privato.'
        },
        {
          q: 'Devo acquistarla di nuovo per ogni dispositivo?',
          a: 'No. È un unico download gratuito da App Store per iPhone, iPad e Mac.'
        },
        {
          q: 'Esiste una versione per Android o Windows?',
          a: 'No. Recurred è pensata solo per i dispositivi Apple, per essere completamente nativa su ognuno.'
        }
      ]
    }
  }
} satisfies FeaturesCopy
