import type { FeaturesCopy } from './types'

export default {
  hub: {
    metaTitle: 'Gestione abbonamenti e bollette su iPhone: funzioni di Recurred',
    metaDescription:
      'Calendario pagamenti, avvisi sulle prove gratuite, bollette in ritardo, più valute, widget e Optimizer. iPhone, iPad, Mac e iPhone Duo. Senza login bancario.',
    h1: 'Tutto quello che fa Recurred, funzione per funzione',
    intro:
      'Recurred tiene abbonamenti e bollette in un unico elenco privato, ti avvisa prima che escano i soldi e ti mostra cosa conviene disdire. Scegli una funzione per scoprire come si usa.',
    faq: [
      {
        q: 'Recurred è gratuita?',
        a: 'Sì. Recurred si scarica gratis, senza pubblicità, e non serve nessun abbonamento per tenere d’occhio i tuoi abbonamenti.'
      },
      {
        q: 'Recurred chiede le credenziali della banca?',
        a: 'No. Quello che paghi lo aggiungi tu: con una frase, da un elenco di servizi conosciuti o da un file CSV. Nessun collegamento alla banca e nessun account da creare.'
      },
      {
        q: 'Su quali dispositivi funziona?',
        a: 'iPhone con iOS 18 o versioni successive, iPhone Duo chiuso o aperto, iPad con iPadOS 18 o versioni successive e Mac con macOS 15 o versioni successive. Basta un solo download per tutti, sincronizzati con il tuo iCloud.'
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
    limitsTitle: 'Cosa non fa Recurred',
    faqTitle: 'Domande frequenti.',
    related: 'Funzioni correlate',
    allFeatures: 'Vedi tutte le funzioni',
    learnMore: 'Scopri di più',
    ctaTitle: 'Provala con i tuoi abbonamenti.'
  },
  pages: {
    'free-trial-reminders': {
      metaTitle: 'Promemoria prove gratuite per iPhone | Recurred',
      metaDescription:
        'Un avviso prima che la prova gratuita diventi a pagamento, e il primo addebito già nel calendario. Senza account né login bancario. Gratis su App Store.',
      name: 'Promemoria prove gratuite',
      h1: 'Promemoria prove gratuite, prima che scatti il pagamento',
      intro:
        'Aggiungi la prova gratuita con la data di scadenza e Recurred ti avvisa prima che diventi a pagamento. Hai tempo per decidere se tenerla, e comunque il primo addebito è già nel calendario.',
      card: 'Un avviso prima che la prova diventi a pagamento, con l’anticipo che preferisci.',
      alts: [
        'Aggiunta di un abbonamento in Recurred, con i servizi più conosciuti tra cui scegliere',
        'Calendario dei pagamenti con il giorno di addebito di ogni abbonamento',
        'Widget Prossimi con gli addebiti in arrivo e i loro prezzi'
      ],
      steps: [
        {
          title: 'Aggiungi la prova',
          text: 'Scegli il servizio o scrivine il nome, poi inserisci la data di fine della prova e quanto costerà dopo.'
        },
        {
          title: 'Scegli quando farti avvisare',
          text: 'Attiva il promemoria: il giorno stesso, oppure 1, 2, 3, 7, 14, 30 o 90 giorni prima.'
        },
        {
          title: 'Decidi in tempo',
          text: 'Disdici dall’app o dal sito del servizio prima dell’addebito, oppure tienila: da lì in poi Recurred la considera un abbonamento a pagamento.'
        }
      ],
      sections: [
        {
          title: 'Perché un’app è meglio di un promemoria sul calendario',
          body: [
            'Un avviso in Calendario o in Promemoria c’è solo se ti ricordi di crearlo, e del prezzo non sa niente. E le prove attivate su un sito, in palestra o in un altro store non compaiono proprio nelle impostazioni dell’iPhone.',
            'In Recurred la prova sta insieme a tutte le altre spese, con la data di fine, il prezzo che pagherai dopo e un promemoria all’ora che scegli tu.'
          ],
          bullets: [
            'Mostra ogni prova come “La prova finisce domani” o “tra 3 giorni”, così salta all’occhio',
            'Segna nel calendario dei pagamenti il primo addebito dopo la prova',
            'Funziona con le prove di App Store e con qualsiasi altro servizio'
          ]
        },
        {
          title: 'Il primo addebito, già nel calendario',
          body: [
            'Quando una prova diventa a pagamento, il primo addebito arriva il giorno in cui finisce. Lo trovi nel calendario dei pagamenti e nel totale del mese, così lo vedi arrivare per tempo.'
          ]
        },
        {
          title: 'Anche sulla schermata Home',
          body: [
            'Il widget Prossimi mostra gli addebiti in arrivo senza bisogno di aprire l’app, compreso il primo dopo una prova.'
          ]
        }
      ],
      limits:
        'Recurred non trova le prove al posto tuo e non le disdice. Non ha accesso ai tuoi account: ogni prova la aggiungi tu e la disdici tu, dall’app o dal sito del servizio.',
      faq: [
        {
          q: 'Con quanto anticipo devo disdire una prova gratuita?',
          a: 'La maggior parte degli abbonamenti di App Store si rinnova se non disdici almeno 24 ore prima della fine della prova; gli altri servizi hanno regole proprie. Un promemoria da 1 a 3 giorni prima della scadenza ti lascia margine in ogni caso.'
        },
        {
          q: 'Dove vedo quando scadono le mie prove di App Store?',
          a: 'Su iPhone apri Impostazioni, tocca il tuo nome e poi Abbonamenti. In Recurred le tieni insieme alle prove attivate su siti web e altri store.'
        },
        {
          q: 'Recurred mi avvisa in automatico?',
          a: 'Sì, una volta attivato il promemoria dell’abbonamento. Scegli tu quanti giorni prima, e in Impostazioni un unico orario per tutti i promemoria.'
        },
        {
          q: 'Cosa succede in Recurred quando la prova finisce?',
          a: 'Se l’hai aggiunta come parte di un abbonamento, la prova diventa quell’abbonamento a pagamento e continua a rinnovarsi nel tuo elenco finché non lo termini. Una prova a sé, invece, finisce e basta.'
        }
      ]
    },
    'payment-calendar': {
      metaTitle: 'Calendario pagamenti e abbonamenti per iPhone e Mac | Recurred',
      metaDescription:
        'Rinnovi e bollette in un solo calendario, con il totale del mese nella tua valuta e i mesi a venire. Widget e sincronizzazione iCloud. Senza login bancario.',
      name: 'Calendario dei pagamenti',
      h1: 'Un calendario dei pagamenti per abbonamenti e bollette',
      intro:
        'Recurred segna ogni addebito nel suo giorno e ti dà il totale del mese, cosa resta da pagare e cosa è in ritardo, tutto nella tua valuta. Scorri in avanti per vedere quali mesi peseranno di più.',
      card: 'Ogni addebito nel suo giorno, con il totale del mese e i mesi a venire.',
      alts: [
        'Calendario dei pagamenti con l’icona di ogni abbonamento nel giorno dell’addebito',
        'Widget Questo mese con quanto è già stato pagato nel mese',
        'Recurred su Mac con il mese e tutti gli abbonamenti in un’unica finestra'
      ],
      steps: [
        {
          title: 'Aggiungi quello che paghi',
          text: 'Abbonamenti, affitto, utenze, assicurazioni: ognuno con prezzo, ciclo di fatturazione e prossima scadenza.'
        },
        {
          title: 'Apri il calendario',
          text: 'In ogni giorno vedi le icone di ciò che ti viene addebitato; in alto trovi il totale del mese, gli importi in arrivo e quelli in ritardo.'
        },
        {
          title: 'Guarda avanti',
          text: 'Scorri fino a due anni in avanti per vedere quando si accumulano abbonamenti annuali e bollette.'
        }
      ],
      sections: [
        {
          title: 'I mesi più cari, visti in anticipo',
          body: [
            'Gli abbonamenti annuali si dimenticano facilmente, finché tre non cadono nella stessa settimana. Nel calendario compaiono nel loro giorno, con mesi di anticipo, accanto a ogni addebito mensile.'
          ],
          bullets: [
            'Cicli mensili, annuali, settimanali e personalizzati',
            'Le bollette che paghi a mano, con quelle in ritardo in evidenza',
            'Importi nella valuta di ogni abbonamento, totali nella tua'
          ]
        },
        {
          title: 'Il mese a colpo d’occhio, senza aprire l’app',
          body: [
            'Il widget Questo mese mostra quanto hai già speso nel mese e una stima di quanto ti costerà il mese prossimo.'
          ]
        },
        {
          title: 'Lo stesso calendario su ogni dispositivo',
          body: [
            'Su iPad e Mac il calendario ha lo spazio per stare accanto all’elenco e ai totali. E tutto resta allineato grazie al tuo iCloud.'
          ]
        }
      ],
      limits:
        'Recurred non legge gli estratti conto della banca o della carta. Il calendario mostra solo quello che aggiungi, quindi è completo quanto il tuo elenco.',
      faq: [
        {
          q: 'Posso vedere tutti i rinnovi dei miei abbonamenti in un unico calendario?',
          a: 'Sì. Ogni abbonamento e ogni bolletta compare nel giorno dell’addebito, e in cima al mese trovi il totale, quanto resta da pagare e cosa è in ritardo.'
        },
        {
          q: 'Nel calendario ci sono anche spese come l’affitto?',
          a: 'Sì. Imposta la spesa come pagamento manuale: compare nel calendario come qualsiasi abbonamento e viene segnalata se il giorno passa senza pagamento.'
        },
        {
          q: 'Quanto avanti posso guardare?',
          a: 'Fino a due anni, avanti e indietro, un mese alla volta.'
        },
        {
          q: 'Si sincronizza tra iPhone e Mac?',
          a: 'Sì, con il tuo iCloud privato. Non devi creare nessun account.'
        }
      ]
    },
    'bill-reminders': {
      metaTitle: 'App promemoria scadenze bollette per iPhone | Recurred',
      metaDescription:
        'Affitto, luce e altre bollette insieme agli abbonamenti: ricevi un avviso, vedi cosa è in ritardo e registra quanto hai pagato davvero. Senza login bancario.',
      name: 'Promemoria bollette',
      h1: 'Promemoria per le bollette, con un avviso se non hai pagato',
      intro:
        'Non tutte le bollette si pagano da sole. Imposta affitto, luce o una fattura come pagamento manuale: Recurred ti avvisa prima della scadenza, ti segnala se è passata senza pagamento e registra quanto hai pagato davvero.',
      card: 'Affitto e utenze accanto agli abbonamenti, con i pagamenti in ritardo in evidenza.',
      alts: [
        'Bollette in ritardo in Recurred, ancora da segnare come pagate',
        'La Home di Recurred con i prossimi addebiti e tutti gli abbonamenti',
        'Widget Prossimi con gli addebiti in arrivo e i loro prezzi'
      ],
      steps: [
        {
          title: 'Aggiungi la bolletta',
          text: 'Scegli Affitto, Elettricità, Acqua o un’altra voce, oppure creane una tua, con l’importo abituale e la scadenza.'
        },
        {
          title: 'Impostala come pagamento manuale',
          text: 'Da quel momento Recurred aspetta che sia tu a confermare ogni pagamento, invece di darlo per fatto.'
        },
        {
          title: 'Conferma quanto hai pagato',
          text: 'Quando la segni come pagata, inserisci l’importo reale se è cambiato. Recurred lo salva nello storico prezzi della bolletta.'
        }
      ],
      sections: [
        {
          title: 'In ritardo finché non la segni come pagata',
          body: [
            'Una bolletta dimenticata non sparisce nel nulla. Ogni addebito non pagato resta tra quelli in ritardo finché non lo segni come pagato, e il giorno dopo la scadenza Recurred ti manda un promemoria.'
          ]
        },
        {
          title: 'Bollette che cambiano ogni mese',
          body: [
            'Le bollette di luce e acqua non sono quasi mai uguali. Registra l’importo reale quando paghi: totali e storico seguiranno quello che hai speso davvero, non una stima.'
          ],
          bullets: [
            'Un solo elenco per abbonamenti e bollette',
            'Un promemoria prima di ogni scadenza, con l’anticipo che vuoi',
            'Ogni importo convertito in un unico totale nella tua valuta'
          ]
        },
        {
          title: 'Le prossime scadenze sulla schermata Home',
          body: [
            'Il widget Prossimi ti mostra gli addebiti in arrivo con i loro importi, bollette comprese, senza aprire l’app.'
          ]
        }
      ],
      limits:
        'Recurred non paga le bollette e non si collega né alla banca né agli account dei fornitori. Ti avvisa e tiene traccia di tutto; la bolletta la paghi dove l’hai sempre pagata.',
      faq: [
        {
          q: 'Posso gestire bollette che cambiano ogni mese, come la luce?',
          a: 'Sì. Quando segni la bolletta come pagata, inserisci quanto è costata davvero. Recurred salva quell’importo per quel mese e i totali restano precisi.'
        },
        {
          q: 'Cosa succede se dimentico di pagare una bolletta?',
          a: 'Resta tra gli addebiti in ritardo finché non la segni come pagata, e il giorno dopo la scadenza Recurred ti manda un promemoria.'
        },
        {
          q: 'Devo collegare la banca per gestire le bollette?',
          a: 'No. Recurred non si collega mai alla tua banca. Aggiungi ogni bolletta una volta e i pagamenti li confermi tu.'
        },
        {
          q: 'Può ricordarmi di pagare l’affitto?',
          a: 'Sì. Aggiungi Affitto con il giorno di scadenza, attiva il promemoria e scegli quanti giorni prima riceverlo.'
        }
      ]
    },
    'no-bank-login': {
      metaTitle: 'Gestione abbonamenti senza collegare la banca | Recurred',
      metaDescription:
        'Gestisci gli abbonamenti senza collegare la banca né creare account. I dati restano sul dispositivo e in iCloud. Aggiungili con una frase, un tocco o un CSV.',
      name: 'Senza login bancario',
      h1: 'Gestisci gli abbonamenti senza collegare la banca',
      intro:
        'Recurred non si collega alla banca e non richiede un account. I tuoi abbonamenti restano sul dispositivo e nel tuo iCloud, e a noi non arrivano mai. Inserirli richiede pochi minuti, non una serata intera.',
      card: 'Niente banca collegata, niente account: il tuo elenco resta tra i tuoi dispositivi e iCloud.',
      alts: [
        'Abbonamenti inseriti da Recurred partendo da una frase che li descrive',
        'Aggiunta di un abbonamento in Recurred, con i servizi più conosciuti tra cui scegliere',
        'Recurred su iPad con la dashboard e gli abbonamenti affiancati'
      ],
      steps: [
        {
          title: 'Descrivi quello che paghi',
          text: 'Scrivilo o dettalo come ti viene, per esempio “Netflix 15,49 al mese, palestra 40 il 1° del mese”. Ai dettagli pensa Apple Intelligence, direttamente sul dispositivo.'
        },
        {
          title: 'Oppure scegli e importa',
          text: 'Scegli tra oltre 1.000 servizi già pronti, cerca qualsiasi azienda per usare il suo logo, oppure importa un file CSV.'
        },
        {
          title: 'Sincronizza in privato',
          text: 'Attiva la sincronizzazione iCloud e ritrovi l’elenco sugli altri dispositivi: passa solo dal tuo iCloud privato.'
        }
      ],
      sections: [
        {
          title: 'Cosa comporta collegare la banca',
          body: [
            'Le app collegate alla banca trovano gli abbonamenti leggendo i tuoi movimenti, e per farlo devi dare a terzi l’accesso ai tuoi conti. Recurred fa l’opposto: cosa paghi glielo dici tu, una volta sola, e nessun dato finanziario passa per altre mani.',
            'Il rovescio della medaglia c’è: Recurred non può scoprire un abbonamento che hai dimenticato. Per ritrovarne quasi tutti basta aprire Impostazioni sull’iPhone, toccare il tuo nome e poi Abbonamenti, e scorrere l’estratto conto del mese scorso.'
          ]
        },
        {
          title: 'Dove sono salvati i tuoi dati',
          body: [
            'Tutto quello che aggiungi resta salvato sul tuo dispositivo. Con la sincronizzazione iCloud attiva, passa tra iPhone, iPad e Mac attraverso il tuo iCloud privato. Non c’è nessun account Recurred, né un server Recurred che custodisca il tuo elenco.'
          ],
          bullets: [
            'Né pubblicità né tracciamento',
            'Dati di utilizzo anonimi solo con il tuo consenso',
            'La ricerca online dei loghi invia solo il nome che digiti, e puoi disattivarla'
          ]
        },
        {
          title: 'Schermi più grandi, stessa privacy',
          body: [
            'Su iPad e Mac hai sotto gli occhi più abbonamenti e più totali insieme, con gli stessi dati salvati in locale e la stessa sincronizzazione iCloud.'
          ]
        }
      ],
      limits:
        'Senza accesso alla banca, Recurred non può rilevare gli abbonamenti in automatico né accorgersi di un addebito che non hai inserito. L’elenco lo gestisci tu.',
      faq: [
        {
          q: 'C’è un’app per gestire gli abbonamenti senza collegare la banca?',
          a: 'Sì. Recurred funziona solo con quello che inserisci tu, senza collegamento alla banca e senza account.'
        },
        {
          q: 'Recurred trova i miei abbonamenti in automatico?',
          a: 'No, senza accesso alla banca non può. Ma inserirli è veloce: basta descriverli in una frase, sceglierli dall’elenco integrato o importare un CSV.'
        },
        {
          q: 'Dove sono salvati i miei dati? Serve un account per sincronizzarli?',
          a: 'Sul tuo dispositivo e, se attivi la sincronizzazione, nel tuo iCloud privato. Non serve nessun account, e i tuoi abbonamenti non ci vengono mai inviati.'
        },
        {
          q: 'Posso importare gli abbonamenti da un foglio di calcolo?',
          a: 'Sì. Importa un CSV con le colonne nome, prezzo, valuta, ciclo di fatturazione, data di inizio e categoria. Recurred può anche darti un prompt già pronto per trasformare qualsiasi elenco in quel file con uno strumento di intelligenza artificiale.'
        }
      ]
    },
    optimizer: {
      metaTitle: 'Quali abbonamenti disdire? L’Optimizer di Recurred per iPhone',
      metaDescription:
        'Segna per una settimana o qualche mese quanto usi ogni abbonamento: l’Optimizer ti mostra cosa disdire e quanto risparmi in un anno. Senza login bancario.',
      name: 'Optimizer',
      h1: 'Scopri quali abbonamenti disdire e quanto risparmi',
      intro:
        'Tutti dicono di disdire quello che non usi, ma nessuno spiega come capirlo. Con l’Optimizer segni per un periodo quanto usi davvero ogni abbonamento: alla fine li trovi ordinati per utilizzo, con il risparmio annuo se elimini il resto.',
      card: 'Segna per un po’ quanto usi davvero ogni servizio, poi scopri cosa tagliare e quanto risparmi in un anno.',
      alts: [
        'Riepilogo dell’Optimizer con il risparmio annuo sugli abbonamenti disdetti',
        'Grafico della spesa mensile e riepilogo annuale in Recurred'
      ],
      steps: [
        {
          title: 'Scegli abbonamenti e periodo',
          text: 'Scegli cosa valutare e per quanto tempo: 1 o 2 settimane, 1, 3 o 6 mesi, oppure un anno.'
        },
        {
          title: 'Segna i giorni in cui li usi',
          text: 'Tocca Oggi, oppure tocca i giorni sul calendario. Se vuoi, un promemoria giornaliero o settimanale ti ricorda di segnarli.'
        },
        {
          title: 'Leggi il verdetto',
          text: 'Ogni servizio riceve un giudizio in base a quanto l’hai usato. Quelli usati poco o mai sono i primi da tagliare.'
        },
        {
          title: 'Taglia e conserva il resoconto',
          text: 'Segna cosa disdici per vedere il risparmio annuo, e conserva il resoconto per riguardarlo in seguito.'
        }
      ],
      sections: [
        {
          title: 'Conta quello che fai, non quello che ricordi',
          body: [
            'A distanza di un mese, quasi tutti sono convinti di usare un servizio più di quanto lo usino davvero. Se segni i giorni man mano, decidi su dati concreti, e a mettere in ordine ci pensa l’Optimizer.'
          ],
          bullets: [
            'Uso frequente, saltuario o scarso, a colpo d’occhio',
            'Prima di tutto, gli abbonamenti che non hai mai aperto',
            'Il risparmio su base annua, nella tua valuta'
          ]
        },
        {
          title: 'La differenza si vede nel totale dell’anno',
          body: [
            'Quando termini un abbonamento, le barre mensili e i totali annuali in Analisi scendono di conseguenza: il risparmio lo vedi, non è solo una promessa.'
          ]
        }
      ],
      limits:
        'Recurred non controlla come usi le app e non disdice nulla al posto tuo. L’utilizzo lo segni tu, e la disdetta la fai tu, dall’app o dal sito di ogni servizio.',
      faq: [
        {
          q: 'Come capisco quali abbonamenti non uso?',
          a: 'Nell’Optimizer scegli gli abbonamenti e un periodo, poi segna ogni giorno in cui li usi. Alla fine vedi quali non hai quasi mai aperto.'
        },
        {
          q: 'Recurred può disdire gli abbonamenti al posto mio?',
          a: 'No. Ti mostra cosa disdire e quanto risparmieresti; la disdetta la fai direttamente dall’app o dal sito del servizio, poi in Recurred segni l’abbonamento come terminato.'
        },
        {
          q: 'Per quanto tempo devo segnare l’utilizzo prima di decidere?',
          a: 'Per lo streaming e le app di solito basta un mese. Per la palestra o un abbonamento annuale, con tre mesi ti fai un’idea più giusta.'
        },
        {
          q: 'L’Optimizer monitora in automatico come uso il telefono?',
          a: 'No. Recurred non guarda mai cosa fai nelle altre app: sei tu a toccare i giorni in cui hai usato ogni servizio.'
        }
      ]
    },
    'multi-currency': {
      metaTitle: 'Gestione abbonamenti in più valute per iPhone | Recurred',
      metaDescription:
        'Ogni abbonamento nella sua valuta e un unico totale nella tua. 160 valute, cambi aggiornati, 24 lingue. Funziona in qualsiasi Paese, senza login bancario.',
      name: 'Qualsiasi valuta',
      h1: 'Abbonamenti in qualsiasi valuta, un solo totale',
      intro:
        'Paghi un servizio in dollari, un altro in euro e l’affitto nella tua valuta? Recurred tiene ogni abbonamento nella valuta in cui lo paghi e somma tutto nella tua.',
      card: 'Ogni abbonamento nella sua valuta, ogni totale nella tua.',
      alts: [
        'Spesa mensile, riepilogo annuale e ripartizione per valuta',
        'La Home di Recurred con i prossimi addebiti e gli abbonamenti'
      ],
      steps: [
        {
          title: 'Imposta la valuta base',
          text: 'Recurred parte dalla valuta del dispositivo. Puoi cambiarla quando vuoi in Impostazioni.'
        },
        {
          title: 'Aggiungi ogni abbonamento nella sua valuta',
          text: 'Scegli tra 160 valute, così il prezzo corrisponde esattamente a quello dell’estratto conto.'
        },
        {
          title: 'Guarda un unico totale',
          text: 'I totali del mese e dell’anno, il calendario e i risparmi dell’Optimizer sono tutti nella tua valuta base.'
        }
      ],
      sections: [
        {
          title: 'Cambi aggiornati, anche offline',
          body: [
            'Quando i tassi di cambio hanno più di un giorno, Recurred li aggiorna da un servizio gestito dal suo sviluppatore. Senza connessione continua a usare gli ultimi tassi disponibili e ti avvisa se diventano troppo vecchi.'
          ],
          bullets: [
            'La ripartizione di quanto paghi in ogni valuta',
            'Funziona allo stesso modo in ogni Paese, senza bisogno della banca',
            'E Recurred parla 24 lingue'
          ]
        },
        {
          title: 'Pensata per chi vive a cavallo tra più Paesi',
          body: [
            'Chi vive all’estero, chi studia fuori e chiunque paghi servizi in due Paesi ha un unico numero affidabile, senza fare ogni volta il cambio a mente.'
          ]
        }
      ],
      limits:
        'Recurred converte gli importi solo per mostrarli e calcolare i totali. Non sposta denaro e non mostra le commissioni che la banca applica ai pagamenti in valuta estera.',
      faq: [
        {
          q: 'Il totale viene convertito nella mia valuta?',
          a: 'Sì. Ogni totale, grafico e risparmio è mostrato nella tua valuta base, mentre ogni abbonamento mantiene la sua.'
        },
        {
          q: 'Da dove vengono i tassi di cambio?',
          a: 'Da un servizio di cambi gestito dallo sviluppatore di Recurred. Si aggiornano quando hanno più di un giorno, e l’app scarica solo i tassi: di te non viene inviato nulla.'
        },
        {
          q: 'Quante valute sono supportate?',
          a: 'Sono 160: dal dollaro statunitense e dall’euro fino alla grivnia ucraina e alla rupia indiana.'
        },
        {
          q: 'Funziona in qualsiasi Paese?',
          a: 'Sì. Non richiede alcun collegamento alla banca, quindi funziona allo stesso modo ovunque, in 24 lingue.'
        }
      ]
    },
    widgets: {
      metaTitle: 'Widget abbonamenti per iPhone: Prossimi e Questo mese',
      metaDescription:
        'I prossimi addebiti e la spesa del mese sulla schermata Home. Cosa mostrano i widget Prossimi e Questo mese di Recurred, i formati e come aggiungerli.',
      name: 'Widget',
      h1: 'Widget per gli abbonamenti sulla schermata Home',
      intro:
        'I widget di Recurred ti mostrano i prossimi addebiti e come sta andando il mese, senza aprire l’app. Prossimi è disponibile nei formati piccolo e medio, Questo mese nel formato medio.',
      card: 'I prossimi addebiti e la spesa del mese, direttamente sulla schermata Home.',
      alts: [
        'Widget Prossimi con i tre addebiti in arrivo e i loro prezzi',
        'Widget Questo mese con quanto hai pagato finora',
        'La Home di Recurred con i prossimi addebiti e gli abbonamenti'
      ],
      steps: [
        {
          title: 'Tieni premuto sulla schermata Home',
          text: 'Aspetta che le app inizino a muoversi, poi tocca Modifica e Aggiungi widget.'
        },
        {
          title: 'Cerca Recurred',
          text: 'Scegli Prossimi o Questo mese e scorri fino al formato che preferisci.'
        },
        {
          title: 'Posizionalo',
          text: 'Tocca Aggiungi widget e trascinalo dove vuoi. Si aggiorna da solo.'
        }
      ],
      sections: [
        {
          title: 'Prossimi: gli addebiti più vicini',
          body: [
            'Il widget piccolo raccoglie tutto ciò che scade nel prossimo giorno di addebito, con l’importo. Quello medio elenca i prossimi tre pagamenti con nome e prezzo.'
          ]
        },
        {
          title: 'Questo mese: come sta andando',
          body: [
            'Il widget Questo mese mostra quanta parte della spesa mensile è già uscita e una stima di quanto costerà il mese prossimo.'
          ],
          bullets: [
            'Schermate Home chiare, scure e colorate',
            'Importi nella tua valuta base',
            'Anche su iPad e sulla scrivania del Mac'
          ]
        }
      ],
      limits:
        'Per ora non ci sono widget per la schermata di blocco, e i widget servono a consultare, non a modificare: le modifiche si fanno nell’app.',
      faq: [
        {
          q: 'Cosa mostrano i widget di Recurred?',
          a: 'Prossimi mostra gli addebiti in arrivo con i loro importi, mentre Questo mese mostra quanto hai già pagato e una previsione per il mese prossimo.'
        },
        {
          q: 'In quali formati sono disponibili?',
          a: 'Prossimi è disponibile nei formati piccolo e medio, Questo mese nel formato medio.'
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
        'Recurred è pensata per iPhone Duo, con layout dedicati da chiuso e da aperto: tutto lo schermo esterno e due colonne divise sulla piega. Gratis su App Store.',
      name: 'iPhone Duo',
      h1: 'Un’app per gestire gli abbonamenti pensata per iPhone Duo',
      intro:
        'Su iPhone Duo la maggior parte delle app si limita ad allargarsi. Recurred ha un layout per ogni posizione: tutto lo schermo esterno quando è chiuso, e due colonne che si incontrano proprio sulla cerniera quando lo apri.',
      card: 'Un layout dedicato da chiuso e da aperto, con le colonne divise sulla piega.',
      alts: [
        'Recurred su un iPhone Duo aperto, con il mese e i prossimi addebiti su due colonne',
        'Recurred su un iPhone Duo chiuso, che occupa tutto lo schermo esterno',
        'Calendario dei pagamenti con il giorno di addebito di ogni abbonamento'
      ],
      steps: [
        {
          title: 'Usalo da chiuso',
          text: 'Sullo schermo esterno hai l’app completa, accanto alla colonna di sistema, con la barra degli strumenti di lato.'
        },
        {
          title: 'Aprilo per vedere di più',
          text: 'Home, Analisi e i dettagli di un abbonamento si dividono in due colonne che si incontrano proprio sulla piega.'
        },
        {
          title: 'Giralo come vuoi',
          text: 'In verticale o in orizzontale, da sinistra a destra o da destra a sinistra: ogni posizione ha il suo layout.'
        }
      ],
      sections: [
        {
          title: 'Due colonne, divise sulla cerniera',
          body: [
            'Da aperto, Recurred mette il mese accanto alle prossime scadenze, e l’elenco accanto ai dettagli. Niente finisce a cavallo della piega, così entrambe le metà si leggono comodamente.'
          ]
        },
        {
          title: 'Da chiuso, senza spazio sprecato',
          body: [
            'Lo schermo esterno è stretto e alto, con la colonna di sistema su un lato. Recurred organizza lo spazio attorno a questa colonna, così pulsanti e importi non finiscono sotto l’ora o la fotocamera.'
          ]
        },
        {
          title: 'Lo stesso elenco su tutti i tuoi dispositivi',
          body: [
            'Tutto quello che aggiungi su iPhone Duo lo ritrovi anche su iPad e Mac, grazie al tuo iCloud.'
          ]
        }
      ],
      limits:
        'I layout per iPhone Duo richiedono la versione di iOS preinstallata su iPhone Duo. Sugli altri iPhone Recurred usa il suo layout standard.',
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
          a: 'Sì, con il tuo iCloud privato, senza account da creare.'
        },
        {
          q: 'È gratuita anche su iPhone Duo?',
          a: 'Sì. È lo stesso download gratuito di qualsiasi altro iPhone, iPad o Mac.'
        }
      ]
    },
    'mac-ipad': {
      metaTitle: 'Gestione abbonamenti su Mac, iPad e iPhone | Recurred',
      metaDescription:
        'App nativa per Mac, iPad, iPhone e iPhone Duo, sincronizzata con il tuo iCloud. Un solo download gratuito, senza account né banca da collegare.',
      name: 'Mac e iPad',
      h1: 'Un’unica app per gli abbonamenti su Mac, iPad e iPhone',
      intro:
        'Recurred è un’app nativa su ogni dispositivo, non un’app per iPhone allargata alla meglio. Aggiungi un abbonamento su iPhone e lo ritrovi subito su Mac e iPad, grazie al tuo iCloud.',
      card: 'Un’app nativa su Mac, iPad, iPhone e iPhone Duo, sincronizzata con iCloud.',
      alts: [
        'Recurred, app nativa per Mac, con il mese, i prossimi addebiti e tutti gli abbonamenti',
        'Recurred su iPad con la dashboard e gli abbonamenti affiancati',
        'Recurred su un iPhone Duo aperto, con due colonne'
      ],
      steps: [
        {
          title: 'Scarica una volta sola',
          text: 'Un solo download da App Store per iPhone, iPad e Mac, senza costi.'
        },
        {
          title: 'Attiva la sincronizzazione iCloud',
          text: 'Su ogni dispositivo, con lo stesso Account Apple. Non serve un account Recurred.'
        },
        {
          title: 'Usa quello che hai a portata di mano',
          text: 'Quello che cambi su un dispositivo compare sugli altri.'
        }
      ],
      sections: [
        {
          title: 'Una vera app per Mac',
          body: [
            'Su macOS 15 o versioni successive Recurred è un’app Mac nativa, in una finestra ridimensionabile, con totali, calendario ed elenco distribuiti sullo schermo. E ci sono anche i widget per la scrivania.'
          ]
        },
        {
          title: 'Più spazio su iPad',
          body: [
            'Su iPad la dashboard, i prossimi addebiti e gli abbonamenti stanno affiancati, e i dettagli di un abbonamento si aprono accanto all’elenco.'
          ],
          bullets: [
            'iPadOS 18 o versioni successive',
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
          a: 'Sì. Recurred è un’app Mac nativa per macOS 15 o versioni successive, non un’app per iPad eseguita sul Mac.'
        },
        {
          q: 'La sincronizzazione iCloud funziona tra iPhone, iPad e Mac?',
          a: 'Sì. Attiva la sincronizzazione su ogni dispositivo con lo stesso Account Apple, e il tuo elenco resta allineato grazie al tuo iCloud privato.'
        },
        {
          q: 'Devo comprarla di nuovo per ogni dispositivo?',
          a: 'No. È un unico download gratuito da App Store per iPhone, iPad e Mac.'
        },
        {
          q: 'Esiste una versione per Android o Windows?',
          a: 'No. Recurred è pensata solo per i dispositivi Apple, per essere completamente nativa su ciascuno.'
        }
      ]
    }
  }
} satisfies FeaturesCopy
