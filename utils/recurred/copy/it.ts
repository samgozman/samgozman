import type { LandingCopy } from './types'

export default {
  meta: {
    title: 'Recurred: gestione abbonamenti per iPhone, iPad e Mac',
    description:
      'Ogni rinnovo lo vedi prima di pagarlo: avvisi sulle prove gratuite in scadenza, calendario dei pagamenti e Optimizer. Senza account né login bancario.'
  },
  nav: { features: 'Funzioni', privacy: 'Privacy', support: 'Supporto', language: 'Lingua' },
  hero: {
    eyebrow: 'Gestione abbonamenti per iPhone, iPad e Mac',
    title: 'Ogni rinnovo lo vedi *prima di pagarlo.*',
    text: 'Scopri cosa si rinnova a breve, ricevi un avviso prima che scada una prova gratuita e capisci cosa disdire.',
    chips: ['Senza account', 'Senza login bancario', 'In italiano'],
    note: 'Gratis, senza pubblicità.',
    alt: 'Recurred su iPhone: i prossimi rinnovi e tutti gli abbonamenti, con prezzo e data di rinnovo'
  },
  badgeAlt: 'Scarica su App Store',
  tour: {
    title: 'Tutti gli addebiti sott’occhio.',
    text: 'Cosa si rinnova a breve, ogni pagamento nel suo giorno, quanto spendi in un anno e cosa potresti tagliare.',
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
        text: 'Scegli tra oltre 1.000 servizi conosciuti, oppure cerca qualsiasi azienda e usa il suo logo.',
        alt: 'La schermata di Recurred per aggiungere un abbonamento, con una griglia di servizi conosciuti'
      },
      {
        screen: 'import-describe-result',
        title: 'Oppure descrivili a parole',
        text: 'Scrivi o detta l’elenco come ti viene: ai dettagli pensa Apple Intelligence, direttamente sul dispositivo.',
        alt: 'Abbonamenti inseriti da Recurred partendo da una frase che li descrive'
      },
      {
        screen: 'analytics-calendar',
        title: 'Ogni addebito nel suo giorno',
        text: 'Il calendario del mese ti mostra il giorno esatto in cui escono i soldi, così non hai sorprese.',
        alt: 'Calendario dei pagamenti con ogni abbonamento nel giorno dell’addebito'
      },
      {
        screen: 'overdue',
        title: 'Le bollette che paghi a mano',
        text: 'Affitto, luce, una fattura: Recurred ti segnala quelle non pagate e registra quanto ti sono costate davvero.',
        alt: 'Una bolletta in ritardo, ancora da segnare come pagata'
      },
      {
        screen: 'analytics-trends',
        title: 'Qualsiasi valuta, un solo totale',
        text: 'Euro, dollari, sterline: il mese e l’anno li vedi nella tua valuta, con i cambi aggiornati.',
        alt: 'Grafico a barre della spesa mensile, riepilogo annuale e ripartizione per valuta'
      },
      {
        screen: 'optimizer-summary',
        title: 'Disdici quello che non usi',
        text: 'Segna per un po’ quante volte usi ogni servizio: l’Optimizer ti dice cosa eliminare e quanto risparmi.',
        alt: 'Riepilogo dell’Optimizer con il risparmio annuo sugli abbonamenti disdetti'
      }
    ]
  },
  reminders: {
    title: 'Ti avvisa prima dell’addebito.',
    text: 'Un promemoria ti arriva prima di ogni rinnovo e prima che una prova gratuita diventi a pagamento. E con i widget hai le prossime scadenze sulla schermata Home.',
    upNextAlt: 'Widget Prossimi con i tre addebiti in arrivo e i loro prezzi',
    thisMonthAlt: 'Widget Questo mese con quanto hai pagato finora'
  },
  devices: {
    title: 'Lo stesso elenco su tutti i tuoi dispositivi.',
    text: 'iPhone, iPad e Mac restano allineati grazie al tuo iCloud: aggiungi un abbonamento su uno e lo ritrovi subito sugli altri.',
    macAlt:
      'Recurred, app nativa per Mac, con il mese, i prossimi addebiti e tutti gli abbonamenti',
    ipadAlt: 'Recurred su iPad con la dashboard e gli abbonamenti affiancati',
    iphoneAlt: 'Recurred su iPhone'
  },
  duo: {
    eyebrow: 'Pensata per iPhone Duo',
    title: 'Chiuso o aperto, calza a pennello.',
    text: 'Da chiuso, Recurred occupa tutto lo schermo esterno. Quando lo apri, le due colonne si dividono proprio sulla cerniera: da una parte il mese, dall’altra le prossime scadenze.',
    points: [
      'A tutta larghezza sullo schermo esterno',
      'Due colonne divise sulla piega',
      'Ogni posizione, in verticale o in orizzontale'
    ],
    videoLabel: 'Recurred su iPhone Duo mentre si apre, dallo schermo esterno a quello interno',
    foldedAlt: 'Recurred su un iPhone Duo chiuso, che occupa tutto lo schermo esterno',
    openAlt: 'Recurred su un iPhone Duo aperto, con il mese e i prossimi addebiti su due colonne'
  },
  privacy: {
    title: 'I tuoi abbonamenti sono affar tuo.',
    text: 'Restano sul tuo dispositivo e nel tuo iCloud: a noi non arrivano mai.',
    points: [
      'Nessun account da creare',
      'Nessun login bancario, mai',
      'Né pubblicità né tracciamento',
      'Dati di utilizzo solo con il tuo consenso'
    ],
    link: 'Leggi l’informativa sulla privacy'
  },
  languages: {
    title: 'Parla la tua lingua.',
    text: 'Recurred è tradotta in 24 lingue e funziona con qualsiasi valuta.'
  },
  faq: {
    title: 'Domande frequenti.',
    items: [
      {
        q: 'Recurred è gratuita?',
        a: 'Sì. Si scarica gratis, senza pubblicità, e non serve nessun abbonamento per tenere d’occhio i tuoi abbonamenti.'
      },
      {
        q: 'Recurred si collega alla mia banca?',
        a: 'No. Non c’è nessun login bancario né un account da creare. Quello che paghi lo inserisci tu, quindi Recurred non accede mai ai tuoi conti.'
      },
      {
        q: 'Dove vengono salvati i miei dati?',
        a: 'Sul tuo dispositivo e, se attivi la sincronizzazione, nel tuo iCloud. I tuoi abbonamenti non ci vengono mai inviati. Se cerchi online il logo di un’azienda, viene inviato solo il nome che digiti, e puoi disattivare questa ricerca.'
      },
      {
        q: 'Su quali dispositivi funziona?',
        a: 'Su iPhone con iOS 18 o versioni successive (anche iPhone Duo, chiuso o aperto), su iPad con iPadOS 18 o versioni successive e su Mac con macOS 15 o versioni successive. Basta un solo download da App Store per tutti e tre, sincronizzati con iCloud.'
      },
      {
        q: 'Mi avvisa prima che scada una prova gratuita?',
        a: 'Sì. Segna l’abbonamento come prova e Recurred ti avvisa prima che diventi a pagamento, come fa prima di ogni rinnovo.'
      },
      {
        q: 'Posso gestire anche le bollette che pago a mano?',
        a: 'Sì. Imposta affitto, luce o una fattura come pagamento manuale: se la scadenza passa e non hai pagato, Recurred te lo segnala, e quando la segni come pagata registra l’importo reale.'
      },
      {
        q: 'Recurred mi aiuta a disdire gli abbonamenti che non uso?',
        a: 'Sì. Per un periodo che scegli tu, segni quante volte usi ogni servizio. Poi l’Optimizer li ordina in base all’uso e ti mostra quanto risparmieresti in un anno eliminando quelli che non apri quasi mai.'
      },
      {
        q: 'Mi serve Apple Intelligence?',
        a: 'No. Serve solo per descrivere i tuoi abbonamenti a parole e per suggerire un’icona, sempre sul dispositivo. Tutto il resto, compresa l’importazione da CSV, funziona anche senza.'
      },
      {
        q: 'C’è una versione per Android?',
        a: 'No, e non è in programma: Recurred è pensata per essere completamente nativa su iPhone, iPad e Mac.'
      },
      {
        q: 'Chi c’è dietro Recurred?',
        a: 'Un solo sviluppatore indipendente. L’ho creata per tenere a bada i miei abbonamenti, poi l’ho rifinita finché non mi è sembrata pronta per essere condivisa.'
      }
    ]
  },
  cta: {
    title: 'Metti ordine nei tuoi abbonamenti.',
    text: 'Per tenere d’occhio i tuoi abbonamenti non serve un altro abbonamento.',
    requirements:
      'Gratis su App Store. Richiede iOS 18, iPadOS 18, macOS 15 o versioni successive.'
  },
  sticky: { tagline: 'Gestione abbonamenti', get: 'Ottieni' },
  footer: {
    tagline: 'Gestione abbonamenti per iPhone, iPad e Mac',
    app: 'Recurred',
    elsewhere: 'Altri link',
    follow: 'Seguici',
    privacyPolicy: 'Informativa sulla privacy',
    englishOnly: 'in inglese'
  }
} satisfies LandingCopy
