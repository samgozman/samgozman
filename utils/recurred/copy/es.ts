import type { LandingCopy } from './types'

export default {
  meta: {
    title: 'Recurred: control de suscripciones para iPhone, iPad y Mac',
    description:
      'Conoce cada renovación antes de que te cobren. Avisos antes de que acabe una prueba gratis, calendario de pagos y el Optimizer. Sin cuenta ni acceso bancario.'
  },
  nav: { features: 'Funciones', privacy: 'Privacidad', support: 'Soporte', language: 'Idioma' },
  hero: {
    eyebrow: 'Control de suscripciones para iPhone, iPad y Mac',
    title: 'Cada renovación, *antes de que te cobren.*',
    text: 'Mira lo próximo que se renueva, recibe un aviso antes de que acabe una prueba gratis y descubre qué cancelar.',
    chips: ['Sin cuenta', 'Sin acceso bancario', 'Todo en español'],
    note: 'Descarga gratis. Sin anuncios.',
    alt: 'Recurred en iPhone: lo próximo que se renueva y cada suscripción con su precio y fecha de renovación'
  },
  badgeAlt: 'Descárgalo en el App Store',
  tour: {
    title: 'Cada cargo, a la vista.',
    text: 'Lo próximo que se renueva, cada pago en su día, todo el año en un solo total y lo que podrías recortar.',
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
        text: 'Elige entre más de 1300 servicios populares o busca cualquier empresa para usar su logo real.',
        alt: 'Pantalla de añadir de Recurred con una cuadrícula de servicios populares para elegir'
      },
      {
        screen: 'import-describe-result',
        title: 'O simplemente descríbelas',
        text: 'Escribe o dicta tu lista con tus palabras. Apple Intelligence rellena los detalles, en tu dispositivo.',
        alt: 'Suscripciones que Recurred ha rellenado a partir de una frase que las describe'
      },
      {
        screen: 'analytics-calendar',
        title: 'Cada cargo en su día',
        text: 'Un calendario del mes muestra exactamente cuándo sale el dinero, para que nada te pille por sorpresa.',
        alt: 'Calendario de pagos con cada suscripción en el día en que se cobra'
      },
      {
        screen: 'overdue',
        title: 'Facturas que pagas a mano',
        text: 'Alquiler, luz, una factura. Recurred te avisa cuando una queda sin pagar y anota lo que costó de verdad.',
        alt: 'Una factura vencida pendiente de marcar como pagada'
      },
      {
        screen: 'analytics-trends',
        title: 'Cualquier moneda, un total',
        text: 'Paga en euros, dólares y libras. Mira el mes y el año en tu moneda, con tipos de cambio siempre al día.',
        alt: 'Barras de gasto mensual, el resumen anual y un desglose por moneda'
      },
      {
        screen: 'optimizer-summary',
        title: 'Cancela lo que no usas',
        text: 'Registra durante un tiempo cuánto usas cada servicio. El Optimizer te muestra qué quitar y cuánto ahorras.',
        alt: 'Resumen del Optimizer con el ahorro anual de las suscripciones canceladas'
      }
    ]
  },
  reminders: {
    title: 'Te avisa antes de cada cargo.',
    text: 'Recibes un aviso antes de cada renovación y antes de que una prueba gratis pase a cobrarse. Los widgets muestran lo pendiente en tu pantalla de inicio.',
    upNextAlt: 'Widget Próximos con los tres siguientes cargos y sus precios',
    thisMonthAlt: 'Widget Este mes con lo que llevas pagado hasta ahora'
  },
  devices: {
    title: 'Una lista en todos tus dispositivos.',
    text: 'iPhone, iPad y Mac, sincronizados con tu propio iCloud. Añade una suscripción en uno y ya está en los demás.',
    macAlt:
      'Recurred como app nativa de Mac con el mes, los próximos cargos y todas las suscripciones',
    ipadAlt: 'Recurred en iPad con el panel junto a la lista de suscripciones',
    iphoneAlt: 'Recurred en iPhone'
  },
  duo: {
    eyebrow: 'Hecha para iPhone Duo',
    title: 'Plegado o abierto, siempre encaja.',
    text: 'Plegado, Recurred usa toda la pantalla exterior. Despliégalo y las dos columnas se juntan justo en la bisagra, con tu mes junto a lo próximo que vence.',
    points: [
      'Todo el ancho en la pantalla plegada',
      'Dos columnas divididas en el pliegue',
      'Cualquier postura, en vertical u horizontal'
    ],
    videoLabel: 'Recurred en iPhone Duo, desplegándose de la pantalla exterior a la interior',
    foldedAlt: 'Recurred en un iPhone Duo plegado, usando toda la pantalla exterior',
    openAlt: 'Recurred en un iPhone Duo abierto con el mes y los próximos cargos en dos columnas'
  },
  privacy: {
    title: 'Tus suscripciones, solo tuyas.',
    text: 'Se guardan en tu dispositivo y en tu propio iCloud, y nunca se nos envían.',
    points: [
      'Sin cuenta que crear',
      'Sin acceso bancario, nunca',
      'Sin anuncios ni rastreo',
      'Datos de uso solo si aceptas'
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
        q: '¿Recurred es gratis?',
        a: 'Sí. Se descarga gratis, no tiene anuncios y no hace falta una suscripción para controlar tus suscripciones.'
      },
      {
        q: '¿Recurred se conecta a mi banco?',
        a: 'No. No hay acceso bancario ni cuenta que crear. Tú añades lo que pagas, así que Recurred nunca toca tus cuentas financieras.'
      },
      {
        q: '¿Dónde se guardan mis datos?',
        a: 'En tu dispositivo y, si activas la sincronización, en tu propio iCloud. Tus suscripciones nunca se nos envían. Si buscas en internet el logo de una empresa, solo se envía el nombre que escribes para encontrarlo, y puedes desactivarlo.'
      },
      {
        q: '¿En qué dispositivos funciona?',
        a: 'En iPhone con iOS 18 o posterior (iPhone Duo incluido, plegado o abierto), en iPad con iPadOS 18 o posterior y en Mac con macOS 15 o posterior. Una sola descarga del App Store sirve para los tres, sincronizados por iCloud.'
      },
      {
        q: '¿Me avisa antes de que acabe una prueba gratis?',
        a: 'Sí. Marca una suscripción como prueba y Recurred te avisa antes de que pase a cobrarse, igual que antes de cada renovación.'
      },
      {
        q: '¿Puedo controlar las facturas que pago a mano?',
        a: 'Sí. Marca el alquiler, la luz o una factura como pago manual. Recurred te avisa cuando pasa el día sin que la hayas pagado y anota el importe real cuando la marcas como pagada.'
      },
      {
        q: '¿Recurred me ayuda a cancelar las suscripciones que no uso?',
        a: 'Sí. Durante el periodo que elijas, registras con qué frecuencia usas cada servicio. Después, el Optimizer los ordena por uso y te muestra cuánto ahorrarías al año si cancelaras los que apenas abres.'
      },
      {
        q: '¿Necesito Apple Intelligence?',
        a: 'No. Solo se usa para describir tus suscripciones con tus palabras y sugerir un icono, ambas cosas en tu dispositivo. Todo lo demás, incluida la importación de un CSV, funciona sin ella.'
      },
      {
        q: '¿Hay versión para Android?',
        a: 'No, y no está prevista. Recurred está hecha para ser totalmente nativa en iPhone, iPad y Mac.'
      },
      {
        q: '¿Quién hace Recurred?',
        a: 'Es un proyecto independiente de una sola persona. La creé para controlar mis propias suscripciones y después la pulí hasta que mereció la pena compartirla.'
      }
    ]
  },
  cta: {
    title: 'Toma el control de tus suscripciones.',
    text: 'No hace falta una suscripción para controlar tus suscripciones.',
    requirements:
      'Gratis en el App Store. Requiere iOS 18, iPadOS 18 o macOS 15, o una versión posterior.'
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
