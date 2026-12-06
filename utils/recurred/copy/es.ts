import type { LandingCopy } from './types'

export default {
  meta: {
    title: 'Recurred: control de suscripciones para iPhone, iPad y Mac',
    description:
      'Entérate de cada renovación antes del cobro. Avisos antes de que acabe una prueba gratis, calendario de pagos y el Optimizer. Sin cuenta ni acceso al banco.'
  },
  nav: { features: 'Funciones', privacy: 'Privacidad', support: 'Soporte', language: 'Idioma' },
  hero: {
    eyebrow: 'Control de suscripciones para iPhone, iPad y Mac',
    title: 'Cada renovación, *antes de que te cobren.*',
    text: 'Mira qué toca pagar, recibe un aviso antes de que acabe una prueba gratis y descubre qué puedes cancelar.',
    chips: ['Sin cuenta', 'Sin acceso al banco', '24 idiomas'],
    note: 'Descarga gratuita. Sin anuncios.',
    alt: 'Recurred en iPhone: lo que se renueva pronto y cada suscripción con su precio y fecha de renovación'
  },
  badgeAlt: 'Consíguelo en el App Store',
  tour: {
    title: 'Cada cargo, a la vista.',
    text: 'Lo que se renueva pronto, cada pago en su día, el año entero en un solo total y lo que podrías recortar.',
    label: 'Un breve recorrido por Recurred en iPhone',
    play: 'Reproducir el recorrido',
    pause: 'Pausar el recorrido'
  },
  features: {
    title: 'Pensada para tu forma de pagar.',
    learnMore: 'Más información',
    all: 'Ver todas las funciones',
    items: [
      {
        screen: 'add-subscription',
        title: 'Añade en segundos',
        text: 'Elige entre más de 1000 servicios populares o busca cualquier empresa para que aparezca con su logo.',
        alt: 'Pantalla de añadir de Recurred con una cuadrícula de servicios populares para elegir'
      },
      {
        screen: 'import-describe-result',
        title: 'O descríbelas sin más',
        text: 'Escribe o dicta tu lista con tus propias palabras. Apple Intelligence completa los detalles en tu dispositivo.',
        alt: 'Suscripciones que Recurred ha rellenado a partir de una frase que las describe'
      },
      {
        screen: 'analytics-calendar',
        title: 'Cada cargo en su día',
        text: 'El calendario del mes te muestra qué día sale cada pago, para que nada te sorprenda.',
        alt: 'Calendario de pagos con cada suscripción en el día en que se cobra'
      },
      {
        screen: 'overdue',
        title: 'Facturas que pagas a mano',
        text: 'El alquiler, la luz o cualquier otra factura: Recurred te avisa si alguna se queda sin pagar y anota lo que costó de verdad.',
        alt: 'Una factura vencida pendiente de marcar como pagada'
      },
      {
        screen: 'analytics-trends',
        title: 'Cualquier moneda, un solo total',
        text: 'Pagues en euros, dólares o libras, verás el mes y el año en tu moneda, con los tipos de cambio al día.',
        alt: 'Barras de gasto mensual, el resumen anual y un desglose por moneda'
      },
      {
        screen: 'optimizer-summary',
        title: 'Cancela lo que no usas',
        text: 'Anota durante un tiempo cuánto usas cada servicio y el Optimizer te dirá qué sobra y cuánto ahorrarías.',
        alt: 'Resumen del Optimizer con el ahorro anual de las suscripciones canceladas'
      }
    ]
  },
  reminders: {
    title: 'Te avisa antes de cada cargo.',
    text: 'Te llega un aviso antes de cada renovación y antes de que una prueba gratis pase a ser de pago. Con los widgets, lo que toca pagar queda a la vista en tu pantalla de inicio.',
    upNextAlt: 'Widget Próximos con los tres cargos siguientes y sus precios',
    thisMonthAlt: 'Widget Este mes con lo que llevas pagado hasta ahora'
  },
  devices: {
    title: 'La misma lista en todos tus dispositivos.',
    text: 'iPhone, iPad y Mac, sincronizados con tu propio iCloud. Añade una suscripción en uno y ya la tienes en los demás.',
    macAlt:
      'Recurred como app nativa de Mac con el mes, los próximos cargos y todas las suscripciones',
    ipadAlt: 'Recurred en iPad con el panel junto a la lista de suscripciones',
    iphoneAlt: 'Recurred en iPhone'
  },
  duo: {
    eyebrow: 'Hecha para iPhone Duo',
    title: 'Plegado o abierto, siempre encaja.',
    text: 'Plegado, Recurred ocupa toda la pantalla exterior. Al desplegarlo, las dos columnas se juntan justo en la bisagra: tu mes a un lado y lo que vence pronto al otro.',
    points: [
      'Todo el ancho en la pantalla plegada',
      'Dos columnas divididas en el pliegue',
      'Cualquier postura, en vertical u horizontal'
    ],
    videoLabel: 'Recurred en iPhone Duo, desplegándose de la pantalla exterior a la interior',
    foldedAlt: 'Recurred ocupando toda la pantalla exterior de un iPhone Duo plegado',
    openAlt: 'Recurred en un iPhone Duo abierto con el mes y los próximos cargos en dos columnas'
  },
  privacy: {
    title: 'Tus suscripciones, solo tuyas.',
    text: 'Se quedan en tu dispositivo y en tu propio iCloud, y nunca nos llegan.',
    points: [
      'Sin registrarte',
      'Nunca pide acceso al banco',
      'Sin anuncios ni rastreo',
      'Datos de uso, solo si tú quieres'
    ],
    link: 'Lee la política de privacidad'
  },
  languages: {
    title: 'Habla tu idioma.',
    text: 'Recurred está traducida a 24 idiomas y funciona con cualquier moneda.'
  },
  faq: {
    title: 'Tus dudas, resueltas.',
    items: [
      {
        q: '¿Es gratis Recurred?',
        a: 'Sí. Se descarga gratis, no tiene anuncios y no necesitas ninguna suscripción para controlar las tuyas.'
      },
      {
        q: '¿Recurred se conecta a mi banco?',
        a: 'No. No te pide acceso al banco ni tienes que crear una cuenta. Lo que pagas lo añades tú, así que Recurred nunca toca tus cuentas bancarias.'
      },
      {
        q: '¿Dónde se guardan mis datos?',
        a: 'En tu dispositivo y, si activas la sincronización, en tu propio iCloud. Tus suscripciones nunca nos llegan. Si buscas en internet el logo de una empresa, solo se envía el nombre que escribes, y puedes desactivar esa búsqueda.'
      },
      {
        q: '¿En qué dispositivos funciona?',
        a: 'En iPhone con iOS 18 o posterior (iPhone Duo incluido, plegado o abierto), en iPad con iPadOS 18 o posterior y en Mac con macOS 15 o posterior. Una sola descarga del App Store sirve para los tres, sincronizados por iCloud.'
      },
      {
        q: '¿Me avisa antes de que acabe una prueba gratis?',
        a: 'Sí. Marca la suscripción como prueba y Recurred te avisará antes del primer cobro, igual que hace con cada renovación.'
      },
      {
        q: '¿Puedo controlar las facturas que pago a mano?',
        a: 'Sí. Marca el alquiler, la luz o cualquier otra factura como pago manual. Si vence y no la has pagado, Recurred te avisa, y cuando la marcas como pagada guarda el importe real.'
      },
      {
        q: '¿Recurred me ayuda a cancelar las suscripciones que no uso?',
        a: 'Sí. Durante el periodo que elijas, registras con qué frecuencia usas cada servicio. Después, el Optimizer los ordena por uso y te muestra cuánto ahorrarías al año si cancelaras los que apenas abres.'
      },
      {
        q: '¿Necesito Apple Intelligence?',
        a: 'No. Solo se usa para describir tus suscripciones con tus propias palabras y para sugerir un icono, y ambas cosas ocurren en tu dispositivo. Todo lo demás, incluida la importación desde un CSV, funciona sin ella.'
      },
      {
        q: '¿Hay versión para Android?',
        a: 'No, ni está prevista. Recurred está pensada para ser totalmente nativa en iPhone, iPad y Mac.'
      },
      {
        q: '¿Quién está detrás de Recurred?',
        a: 'Un único desarrollador independiente. La creé para poner orden en mis propias suscripciones y luego la fui puliendo hasta que estuvo lista para compartirla.'
      }
    ]
  },
  cta: {
    title: 'Toma el control de tus suscripciones.',
    text: 'No necesitas ninguna suscripción para controlar las tuyas.',
    requirements: 'Gratis en el App Store. Para iOS 18, iPadOS 18 y macOS 15 o posterior.'
  },
  sticky: { tagline: 'Control de suscripciones', get: 'Obtener' },
  footer: {
    tagline: 'Control de suscripciones para iPhone, iPad y Mac',
    app: 'Recurred',
    elsewhere: 'En otros sitios',
    follow: 'Síguenos',
    privacyPolicy: 'Política de privacidad',
    englishOnly: 'en inglés'
  }
} satisfies LandingCopy
