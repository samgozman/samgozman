import type { LandingCopy } from './types'

export default {
  meta: {
    title: 'Recurred: gestione abbonamenti per iPhone, iPad e Mac',
    description:
      "Scopri ogni rinnovo prima dell'addebito. Promemoria prima della fine delle prove gratuite, calendario dei pagamenti e Optimizer. Senza account né accesso alla banca."
  },
  nav: { features: 'Funzioni', privacy: 'Privacy', support: 'Supporto', language: 'Lingua' },
  hero: {
    eyebrow: 'Gestione abbonamenti per iPhone, iPad e Mac',
    title: "Scopri ogni rinnovo *prima dell'addebito.*",
    text: 'Vedi i prossimi rinnovi, ricevi un promemoria prima della fine delle prove gratuite e capisci cosa disdire.',
    chips: ['Senza account', 'Senza login bancario', 'Tutto in italiano'],
    note: 'Gratis, senza pubblicità.',
    alt: 'Recurred su iPhone: i prossimi rinnovi e ogni abbonamento con prezzo e data di rinnovo'
  },
  badgeAlt: 'Scarica su App Store',
  tour: {
    title: 'Ogni addebito, ben in vista.',
    text: "Cosa si rinnova a breve, ogni pagamento nel suo giorno, l'anno intero in un solo totale e cosa potresti tagliare.",
    label: 'Un breve tour di Recurred su iPhone',
    play: 'Avvia il tour',
    pause: 'Metti in pausa il tour'
  },
  features: {
    title: 'Pensata per come paghi tu.',
    learnMore: 'Scopri di più',
    all: 'Vedi tutte le funzioni',
    items: [
      {
        screen: 'add-subscription',
        title: 'Aggiungi in pochi secondi',
        text: 'Scegli tra oltre 1.300 servizi popolari, oppure cerca qualsiasi azienda per usarne il vero logo.',
        alt: 'Schermata di aggiunta di Recurred con una griglia di servizi popolari tra cui scegliere'
      },
      {
        screen: 'import-describe-result',
        title: 'Oppure descrivili a parole',
        text: 'Scrivi o detta il tuo elenco a parole tue. Apple Intelligence compila i dettagli direttamente sul tuo dispositivo.',
        alt: 'Abbonamenti compilati da Recurred a partire da una frase che li descrive'
      },
      {
        screen: 'analytics-calendar',
        title: 'Ogni addebito nel suo giorno',
        text: 'Un calendario del mese mostra esattamente quando escono i soldi, così niente ti coglie di sorpresa.',
        alt: 'Calendario dei pagamenti con ogni abbonamento nel giorno in cui viene addebitato'
      },
      {
        screen: 'overdue',
        title: 'Le bollette che paghi a mano',
        text: 'Affitto, luce, una fattura. Recurred ti avvisa quando una scade senza essere pagata e registra quanto è costata davvero.',
        alt: 'Una bolletta in ritardo in attesa di essere segnata come pagata'
      },
      {
        screen: 'analytics-trends',
        title: 'Ogni valuta, un solo totale',
        text: "Paghi in euro, dollari e sterline? Vedi il mese e l'anno nella tua valuta, con tassi di cambio aggiornati.",
        alt: 'Barre della spesa mensile, il riepilogo annuale e la ripartizione per valuta'
      },
      {
        screen: 'optimizer-summary',
        title: 'Disdici quello che non usi',
        text: "Registra per un po' quanto spesso usi ogni servizio. L'Optimizer ti mostra cosa tagliare e quanto risparmi.",
        alt: "Riepilogo dell'Optimizer con il risparmio annuale degli abbonamenti disdetti"
      }
    ]
  },
  reminders: {
    title: "Ti avvisa prima dell'addebito.",
    text: 'Ricevi un promemoria prima di ogni rinnovo e prima che una prova gratuita diventi a pagamento. I widget ti mostrano le scadenze sulla schermata Home.',
    upNextAlt: 'Widget Prossimi con i tre addebiti in arrivo e i relativi prezzi',
    thisMonthAlt: 'Widget Questo mese con quanto hai pagato finora'
  },
  devices: {
    title: 'Un solo elenco su ogni dispositivo.',
    text: 'iPhone, iPad e Mac, sincronizzati tramite il tuo iCloud. Aggiungi un abbonamento su uno e lo trovi già sugli altri.',
    macAlt: 'Recurred come app Mac nativa con il mese, i prossimi addebiti e ogni abbonamento',
    ipadAlt: 'Recurred su iPad con la dashboard e gli abbonamenti affiancati',
    iphoneAlt: 'Recurred su iPhone'
  },
  duo: {
    eyebrow: 'Pensata per iPhone Duo',
    title: 'Chiuso o aperto, si adatta sempre.',
    text: 'Da chiuso, Recurred usa tutto lo schermo esterno. Aprilo e le due colonne si incontrano esattamente sulla cerniera, con il tuo mese accanto a ciò che scade a breve.',
    points: [
      'A tutta larghezza sullo schermo esterno',
      'Due colonne divise sulla piega',
      'Ogni posizione, in verticale o in orizzontale'
    ],
    videoLabel:
      'Recurred su iPhone Duo, che si apre passando dallo schermo esterno a quello interno',
    foldedAlt: 'Recurred su un iPhone Duo chiuso, che usa tutto lo schermo esterno',
    openAlt: 'Recurred su un iPhone Duo aperto con il mese e i prossimi addebiti su due colonne'
  },
  privacy: {
    title: 'I tuoi abbonamenti restano tuoi.',
    text: 'Sono salvati sul tuo dispositivo e nel tuo iCloud, e non ci vengono mai inviati.',
    points: [
      'Nessun account da creare',
      'Mai un login bancario',
      'Né pubblicità né tracciamento',
      'Dati di utilizzo solo se vuoi'
    ],
    link: "Leggi l'informativa sulla privacy"
  },
  languages: {
    title: 'Parla la tua lingua.',
    text: 'Recurred è tradotta in 24 lingue e funziona con qualsiasi valuta.'
  },
  faq: {
    title: 'Domande e risposte.',
    items: [
      {
        q: 'Recurred è gratuita?',
        a: "Sì. Si scarica gratis, senza pubblicità, e non serve nessun abbonamento per tenere d'occhio i tuoi abbonamenti."
      },
      {
        q: 'Recurred si collega alla mia banca?',
        a: 'No. Nessun login bancario e nessun account da creare. Aggiungi tu quello che paghi, così Recurred non tocca mai i tuoi conti.'
      },
      {
        q: 'Dove vengono conservati i miei dati?',
        a: "Sul tuo dispositivo, e nel tuo iCloud se attivi la sincronizzazione. I tuoi abbonamenti non vengono mai inviati a noi. Se cerchi online il logo di un'azienda, viene inviato solo il nome che digiti, e puoi disattivare questa ricerca."
      },
      {
        q: 'Su quali dispositivi funziona?',
        a: 'iPhone con iOS 18 o versioni successive (iPhone Duo incluso, chiuso o aperto), iPad con iPadOS 18 o versioni successive e Mac con macOS 15 o versioni successive. Un solo download da App Store vale per tutti e tre, sincronizzati tramite iCloud.'
      },
      {
        q: 'Mi avvisa prima della fine di una prova gratuita?',
        a: 'Sì. Segna un abbonamento come prova e Recurred ti avvisa prima che diventi a pagamento, proprio come fa prima di ogni rinnovo.'
      },
      {
        q: 'Posso tenere traccia delle bollette che pago a mano?',
        a: "Sì. Segna affitto, luce o una fattura come pagamento manuale. Recurred ti avvisa se la scadenza passa senza pagamento e registra l'importo reale quando la segni come pagata."
      },
      {
        q: 'Recurred mi aiuta a disdire gli abbonamenti che non uso?',
        a: "Sì. Per un periodo che scegli tu, registri quanto spesso usi ogni servizio. Poi l'Optimizer li ordina per utilizzo e ti mostra quanto risparmieresti in un anno tagliando quelli che apri a malapena."
      },
      {
        q: 'Mi serve Apple Intelligence?',
        a: "No. Serve solo per descrivere i tuoi abbonamenti a parole e suggerire un'icona, in entrambi i casi sul tuo dispositivo. Tutto il resto, compresa l'importazione di un CSV, funziona anche senza."
      },
      {
        q: 'Esiste una versione per Android?',
        a: 'No, e non è prevista. Recurred è pensata per essere completamente nativa su iPhone, iPad e Mac.'
      },
      {
        q: 'Chi sviluppa Recurred?',
        a: "Un progetto indipendente di una sola persona. L'ho creata per tenere sotto controllo i miei abbonamenti, poi l'ho rifinita abbastanza da volerla condividere."
      }
    ]
  },
  cta: {
    title: 'Prendi il controllo dei tuoi abbonamenti.',
    text: "Nessun abbonamento necessario per tenere d'occhio i tuoi abbonamenti.",
    requirements:
      'Gratis su App Store. Richiede iOS 18, iPadOS 18 o macOS 15 o versioni successive.'
  },
  sticky: { tagline: 'Gestione abbonamenti', get: 'Ottieni' },
  footer: {
    tagline: 'Gestione abbonamenti per iPhone, iPad e Mac',
    app: 'Recurred',
    elsewhere: 'Altrove',
    follow: 'Seguici',
    privacyPolicy: 'Informativa sulla privacy',
    englishOnly: 'in inglese'
  }
} satisfies LandingCopy
