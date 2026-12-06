import type { FeaturesCopy } from './types'

export default {
  hub: {
    metaTitle: 'Control de suscripciones y facturas: funciones de Recurred',
    metaDescription:
      'Calendario de pagos, avisos de pruebas gratis, facturas vencidas, multimoneda, widgets y el Optimizer. iPhone, iPad, Mac y iPhone Duo. Sin acceso al banco.',
    h1: 'Todo lo que hace Recurred, función a función',
    intro:
      'Recurred reúne tus suscripciones y facturas en una lista privada, te avisa antes de que salga el dinero y te muestra qué vale la pena cancelar. Elige una función para verla en detalle.',
    faq: [
      {
        q: '¿Es gratis Recurred?',
        a: 'Sí. Recurred se descarga gratis, no tiene anuncios y no necesitas ninguna suscripción para controlar las tuyas.'
      },
      {
        q: '¿Recurred necesita acceso a mi banco?',
        a: 'No. Lo que pagas lo añades tú: con una frase, desde una lista de servicios populares o con un archivo CSV. No se conecta a ningún banco ni tienes que crear una cuenta.'
      },
      {
        q: '¿En qué dispositivos funciona?',
        a: 'En iPhone con iOS 18 o posterior, en iPhone Duo plegado o abierto, en iPad con iPadOS 18 o posterior y en Mac con macOS 15 o posterior. Una sola descarga sirve para todos, sincronizados a través de tu iCloud.'
      },
      {
        q: '¿En qué idiomas está disponible Recurred?',
        a: 'Recurred está traducida a 24 idiomas y funciona con 160 monedas.'
      }
    ]
  },
  ui: {
    features: 'Funciones',
    howItWorks: 'Cómo funciona',
    limitsTitle: 'Lo que Recurred no hace',
    faqTitle: 'Tus dudas, resueltas.',
    related: 'Funciones relacionadas',
    allFeatures: 'Ver todas las funciones',
    learnMore: 'Más información',
    ctaTitle: 'Pruébala con tus propias suscripciones.'
  },
  pages: {
    'free-trial-reminders': {
      metaTitle: 'Recordatorio de pruebas gratis para iPhone | Recurred',
      metaDescription:
        'Un aviso antes de que tu prueba gratis pase a ser de pago, y su primer cargo en el calendario. Sin cuenta ni acceso al banco. Gratis en el App Store.',
      name: 'Avisos de pruebas gratis',
      h1: 'Recordatorios de pruebas gratis, antes del primer cobro',
      intro:
        'Añade una prueba gratis con su fecha de fin y Recurred te avisa antes de que pase a ser de pago. Decides a tiempo si te la quedas y, en cualquier caso, el primer cargo ya está en tu calendario.',
      card: 'Un aviso antes de que la prueba pase a ser de pago, con la antelación que quieras.',
      alts: [
        'Añadir una suscripción en Recurred, con servicios populares para elegir',
        'Calendario de pagos con el día en que se cobra cada suscripción',
        'Widget Próximos con los cargos siguientes y sus precios'
      ],
      steps: [
        {
          title: 'Añade la prueba',
          text: 'Elige el servicio o escribe su nombre, e indica el día en que acaba la prueba y lo que costará después.'
        },
        {
          title: 'Elige cuándo quieres el aviso',
          text: 'Activa su recordatorio: el mismo día o 1, 2, 3, 7, 14, 30 o 90 días antes.'
        },
        {
          title: 'Decide a tiempo',
          text: 'Cancélala en el servicio antes de que te cobre, o quédatela y, desde entonces, Recurred la tratará como un plan de pago más.'
        }
      ],
      sections: [
        {
          title: 'Por qué una app de recordatorios es mejor que una alarma en el calendario',
          body: [
            'Una alerta en Calendario o en Recordatorios solo existe si te acuerdas de crearla, y no sabe nada del precio. Y las pruebas que empiezas en una web, en el gimnasio o en otra tienda ni siquiera aparecen en los ajustes del iPhone.',
            'En Recurred, la prueba está junto a todo lo demás que pagas, con su fecha de fin, el precio que tendrá después y un aviso a la hora que elijas.'
          ],
          bullets: [
            'Cada prueba destaca con «La prueba acaba mañana» o «en 3 días»',
            'El primer cargo tras la prueba, ya en el calendario de pagos',
            'Sirve para pruebas del App Store y de cualquier otro servicio'
          ]
        },
        {
          title: 'El primer cargo, ya en tu calendario',
          body: [
            'Una prueba que pasa a ser de pago empieza a cobrarse el día en que acaba. Ese cargo aparece en el calendario de pagos y en el total del mes, así que lo ves venir con tiempo.'
          ]
        },
        {
          title: 'También en tu pantalla de inicio',
          body: [
            'Sin abrir la app, el widget Próximos te muestra los cargos más cercanos, incluido el primero tras una prueba.'
          ]
        }
      ],
      limits:
        'Recurred no encuentra tus pruebas ni las cancela por ti. No tiene acceso a tus cuentas, así que cada prueba la añades tú y la cancelas en el servicio.',
      faq: [
        {
          q: '¿Con cuánta antelación hay que cancelar una prueba gratis?',
          a: 'La mayoría de las suscripciones del App Store se renuevan si no cancelas al menos 24 horas antes de que acabe la prueba, y otros servicios tienen sus propias reglas. Con un aviso de 1 a 3 días antes de la fecha de fin tienes margen en cualquier caso.'
        },
        {
          q: '¿Dónde veo cuándo acaban mis pruebas del App Store?',
          a: 'En el iPhone, abre Ajustes, toca tu nombre y luego Suscripciones. En Recurred las tienes todas juntas, con las pruebas de webs y de otras tiendas.'
        },
        {
          q: '¿Recurred me avisa automáticamente?',
          a: 'Sí, en cuanto activas el recordatorio de una suscripción. Tú eliges cuántos días antes y, en Ajustes, una sola hora del día para todos los avisos.'
        },
        {
          q: '¿Qué pasa en Recurred cuando acaba la prueba?',
          a: 'Si la añadiste como parte de un plan, pasa a ser ese plan de pago y sigue renovándose en tu lista hasta que le pongas fin. Si es una prueba independiente, simplemente termina.'
        }
      ]
    },
    'payment-calendar': {
      metaTitle: 'Calendario de pagos de suscripciones en iPhone | Recurred',
      metaDescription:
        'Cada renovación y factura en su día, con el total del mes en tu moneda y los meses que vienen. Widgets y sincronización con iCloud. Sin acceso al banco.',
      name: 'Calendario de pagos',
      h1: 'Un calendario de pagos para cada suscripción y factura',
      intro:
        'Recurred pone cada cargo en su día, con el total del mes, lo pendiente y lo vencido, todo convertido a tu moneda. Desliza hacia delante para ver qué meses vienen cargados.',
      card: 'Cada cargo en su día, con el total del mes y los meses que vienen.',
      alts: [
        'Calendario de pagos con el icono de cada suscripción en el día en que se cobra',
        'Widget Este mes con lo que llevas pagado del mes',
        'Recurred en Mac con el mes y todas las suscripciones en una sola ventana'
      ],
      steps: [
        {
          title: 'Añade lo que pagas',
          text: 'Suscripciones, alquiler, suministros, seguros: cada uno con su precio, su ciclo de facturación y la fecha del próximo cobro.'
        },
        {
          title: 'Abre el calendario',
          text: 'Cada día muestra los iconos de lo que se cobra, y arriba ves el total del mes, lo pendiente y lo vencido.'
        },
        {
          title: 'Mira hacia delante',
          text: 'Desliza hasta cualquier mes de los próximos dos años para ver cuándo se acumulan los planes anuales y las facturas.'
        }
      ],
      sections: [
        {
          title: 'Anticípate a los meses caros',
          body: [
            'Los planes anuales se olvidan con facilidad, hasta que te caen tres en la misma semana. En el calendario aparecen en su día, con meses de antelación, junto a los cargos mensuales.'
          ],
          bullets: [
            'Ciclos de facturación mensuales, anuales, semanales y personalizados',
            'Facturas que pagas a mano, con las vencidas señaladas',
            'Importes en la moneda de cada suscripción y totales en la tuya'
          ]
        },
        {
          title: 'El mes de un vistazo, sin abrir la app',
          body: [
            'El widget Este mes muestra cuánto llevas gastado en lo que va de mes y una previsión del siguiente.'
          ]
        },
        {
          title: 'El mismo calendario en todos tus dispositivos',
          body: [
            'En iPad y Mac, el calendario cabe junto a tu lista y tus totales. Y todo se sincroniza con tu propio iCloud.'
          ]
        }
      ],
      limits:
        'Recurred no lee tus extractos del banco ni de la tarjeta. El calendario muestra lo que añades, así que estará tan completo como tu lista.',
      faq: [
        {
          q: '¿Puedo ver todas las renovaciones de mis suscripciones en un calendario?',
          a: 'Sí. Cada suscripción y factura aparece el día en que se cobra, y la cabecera del mes muestra el total, lo que aún está por llegar y lo vencido.'
        },
        {
          q: '¿El calendario incluye facturas como el alquiler?',
          a: 'Sí. Marca una factura como pago manual y aparecerá en el calendario como cualquier suscripción, señalada si pasa su día sin pagarse.'
        },
        {
          q: '¿Con cuánta antelación puedo ver los pagos?',
          a: 'Hasta dos años hacia delante o hacia atrás, mes a mes.'
        },
        {
          q: '¿Se sincroniza entre iPhone y Mac?',
          a: 'Sí, a través de tu propio iCloud privado. No hay cuenta que crear.'
        }
      ]
    },
    'bill-reminders': {
      metaTitle: 'Recordatorio de pago de facturas para iPhone | Recurred',
      metaDescription:
        'Controla el alquiler, los suministros y otras facturas junto a tus suscripciones: avisos, pagos vencidos y lo que costó cada una. Sin acceso al banco.',
      name: 'Avisos de facturas',
      h1: 'Recordatorios de facturas que te avisan si no has pagado',
      intro:
        'Algunas facturas no se cobran solas. Marca el alquiler, la luz o cualquier otra factura como pago manual y Recurred te avisa antes de que venza, te dice si pasa el día sin pagarla y anota lo que pagaste realmente.',
      card: 'El alquiler y los suministros junto a tus suscripciones, con las facturas vencidas señaladas.',
      alts: [
        'Facturas vencidas en Recurred pendientes de marcar como pagadas',
        'Inicio de Recurred con los próximos cargos y todas las suscripciones',
        'Widget Próximos con los cargos siguientes y sus precios'
      ],
      steps: [
        {
          title: 'Añade la factura',
          text: 'Elige Alquiler, Electricidad, Agua u otra factura, o escribe la tuya, con su importe habitual y su fecha de vencimiento.'
        },
        {
          title: 'Márcala como pago manual',
          text: 'Así Recurred espera a que confirmes cada pago en lugar de dar por hecho que se ha cobrado.'
        },
        {
          title: 'Confirma lo que has pagado',
          text: 'Al marcarla como pagada, indica el importe real si ha cambiado. Recurred lo guarda en el historial de precios de la factura.'
        }
      ],
      sections: [
        {
          title: 'Lo vencido no se da por pagado',
          body: [
            'Una factura olvidada no desaparece sin más. Cada cargo sin pagar sigue en la lista de vencidos hasta que lo marcas como pagado, y Recurred te lo recuerda al día siguiente del vencimiento.'
          ]
        },
        {
          title: 'Facturas que cambian cada mes',
          body: [
            'La luz y el agua casi nunca cuestan lo mismo dos meses seguidos. Anota el importe real al pagar y tus totales y tu historial reflejarán lo que gastaste, no una estimación.'
          ],
          bullets: [
            'Una sola lista para suscripciones y facturas',
            'Un aviso antes de que venza cada factura, con la antelación que quieras',
            'Cada importe convertido a un único total en tu moneda'
          ]
        },
        {
          title: 'Lo que vence, en tu pantalla de inicio',
          body: [
            'El widget Próximos muestra los siguientes cargos y sus importes, facturas incluidas, sin abrir la app.'
          ]
        }
      ],
      limits:
        'Recurred no paga facturas ni se conecta a tu banco ni a tus compañías de suministros. Te avisa y lleva el registro; tú pagas la factura donde siempre.',
      faq: [
        {
          q: '¿Puedo controlar facturas que cambian cada mes, como la luz?',
          a: 'Sí. Al marcar la factura como pagada, indica lo que costó de verdad. Recurred guarda ese importe para ese mes y mantiene tus totales exactos.'
        },
        {
          q: '¿Qué pasa si se me olvida una factura?',
          a: 'Sigue en la lista de vencidos hasta que la marcas como pagada, y Recurred te lo recuerda al día siguiente del vencimiento.'
        },
        {
          q: '¿Tengo que conectar mi banco para controlar facturas?',
          a: 'No. Recurred nunca se conecta a tu banco. Añades cada factura una vez y confirmas tú los pagos.'
        },
        {
          q: '¿Puede recordarme el pago del alquiler?',
          a: 'Sí. Añade Alquiler con su día de pago, activa el recordatorio y elige cuántos días antes lo quieres.'
        }
      ]
    },
    'no-bank-login': {
      metaTitle: 'Controlar suscripciones sin conectar el banco | Recurred',
      metaDescription:
        'Controla tus suscripciones sin conectar el banco ni crear cuenta. Todo se queda en tu dispositivo y tu iCloud. Añádelas con una frase, un toque o un CSV.',
      name: 'Sin acceso al banco',
      h1: 'Una app de suscripciones que nunca te pide acceso al banco',
      intro:
        'Recurred no tiene conexión bancaria ni cuenta. Tus suscripciones se quedan en tu dispositivo y en tu propio iCloud, y nunca nos llegan. Y añadirlas lleva minutos, no una tarde entera.',
      card: 'Sin acceso al banco ni cuenta, y tu lista no sale de tus dispositivos ni de tu iCloud.',
      alts: [
        'Suscripciones que Recurred ha rellenado a partir de una frase que las describe',
        'Añadir una suscripción en Recurred, con servicios populares para elegir',
        'Recurred en iPad con el panel junto a la lista de suscripciones'
      ],
      steps: [
        {
          title: 'Describe lo que pagas',
          text: 'Escríbelo o díctalo con tus palabras, como «Netflix 15,49 al mes, gimnasio 40 el día 1». Apple Intelligence rellena los detalles en tu dispositivo.'
        },
        {
          title: 'O elige de la lista',
          text: 'Elige entre más de 1000 servicios incluidos, busca cualquier empresa para que aparezca con su logo o importa un archivo CSV.'
        },
        {
          title: 'Sincroniza en privado',
          text: 'Activa la sincronización iCloud y tu lista aparece en tus otros dispositivos, a través de tu propio iCloud privado.'
        }
      ],
      sections: [
        {
          title: 'Lo que te costaría conectar el banco',
          body: [
            'Las apps conectadas al banco encuentran las suscripciones leyendo tus movimientos, lo que supone dar a un tercero acceso a tus cuentas. Recurred va por el otro camino: tú le dices lo que pagas, una sola vez, y ningún dato financiero sale de tus manos.',
            'Eso sí, seamos sinceros: Recurred no puede descubrir una suscripción que hayas olvidado. Para dar con la mayoría, basta con abrir Ajustes > tu nombre > Suscripciones en el iPhone y repasar el extracto del mes pasado.'
          ]
        },
        {
          title: 'Dónde se guardan tus datos',
          body: [
            'Todo lo que añades se guarda en tu dispositivo. Con la sincronización iCloud activada, pasa entre tu iPhone, tu iPad y tu Mac a través de tu propio iCloud privado. No existe una cuenta de Recurred ni un servidor de Recurred que guarde tu lista.'
          ],
          bullets: [
            'Sin anuncios ni rastreo',
            'Datos de uso anónimos, solo si tú quieres',
            'Al buscar un logo en internet solo se envía el nombre que escribes, y puedes desactivarlo'
          ]
        },
        {
          title: 'Pantallas más grandes, la misma privacidad',
          body: [
            'En iPad y Mac ves más de tu lista y tus totales a la vez, con el mismo almacenamiento local y la misma sincronización iCloud.'
          ]
        }
      ],
      limits:
        'Sin acceso bancario, Recurred no puede detectar suscripciones automáticamente ni darse cuenta de un cargo que no hayas añadido. La lista la controlas tú.',
      faq: [
        {
          q: '¿Hay alguna app de suscripciones que no necesite acceso al banco?',
          a: 'Sí. Recurred funciona solo con lo que añades tú, sin conexión bancaria ni cuenta.'
        },
        {
          q: '¿Recurred encuentra mis suscripciones automáticamente?',
          a: 'No, sin acceso al banco no puede. Pero añadirlas es rápido: descríbelas en una frase, elígelas de la lista incluida o importa un CSV.'
        },
        {
          q: '¿Dónde se guardan mis datos y necesito una cuenta para sincronizar?',
          a: 'En tu dispositivo y, si activas la sincronización, en tu propio iCloud privado. No hace falta ninguna cuenta, y tus suscripciones nunca nos llegan.'
        },
        {
          q: '¿Puedo importar mis suscripciones desde una hoja de cálculo?',
          a: 'Sí. Importa un CSV con columnas de nombre, precio, moneda, ciclo de facturación, fecha de inicio y categoría. Recurred también puede darte un prompt listo para que una herramienta de IA convierta cualquier lista en ese archivo.'
        }
      ]
    },
    optimizer: {
      metaTitle: 'Qué suscripciones cancelar: el Optimizer de Recurred',
      metaDescription:
        'Registra cuánto usas cada suscripción durante una semana o unos meses. El Optimizer te muestra qué cancelar y cuánto ahorrarías al año. Sin acceso al banco.',
      name: 'El Optimizer',
      h1: 'Descubre qué suscripciones cancelar y cuánto ahorras',
      intro:
        'Todo el mundo dice que canceles lo que no usas, pero nadie explica cómo saberlo. El Optimizer te pide que anotes el uso real durante un tiempo, ordena tus suscripciones según ese uso y te dice cuánto ahorrarías al año si cancelaras las que sobran.',
      card: 'Registra el uso real durante un tiempo y mira qué recortar y cuánto ahorras al año.',
      alts: [
        'Resumen del Optimizer con el ahorro anual de las suscripciones canceladas',
        'Barras de gasto mensual y el resumen anual en Recurred'
      ],
      steps: [
        {
          title: 'Elige las suscripciones y un periodo',
          text: 'Elige qué quieres revisar y durante cuánto tiempo: 1 o 2 semanas, 1, 3 o 6 meses, o un año.'
        },
        {
          title: 'Registra los días que las usas',
          text: 'Toca Hoy o marca los días en el calendario. Si quieres, Recurred te lo recuerda cada día o cada semana.'
        },
        {
          title: 'Mira el resultado',
          text: 'Cada servicio se valora según cuánto lo usaste. Los que casi no usaste o nunca abriste son los que sobran.'
        },
        {
          title: 'Recorta y guarda el informe',
          text: 'Marca lo que vas a cancelar para ver el ahorro anual, y guarda el informe para consultarlo más adelante.'
        }
      ],
      sections: [
        {
          title: 'Según lo que hiciste, no lo que recuerdas',
          body: [
            'Pasado un mes, casi todo el mundo cree que usa un servicio más de lo que en realidad lo usa. Anotar los días sobre la marcha te da datos reales para decidir, y el Optimizer se encarga de ordenarlos.'
          ],
          bullets: [
            'Uso alto, medio o bajo, de un vistazo',
            'Primero, las suscripciones que nunca abriste',
            'El ahorro anual, en tu moneda'
          ]
        },
        {
          title: 'La diferencia, en tu total anual',
          body: [
            'En cuanto terminas una suscripción, tus barras mensuales y tus totales anuales en Análisis bajan con ella, así que el ahorro se ve, no solo se promete.'
          ]
        }
      ],
      limits:
        'Recurred no vigila cómo usas tus apps ni cancela nada por ti. El uso lo anotas tú, y la cancelación la haces en cada servicio.',
      faq: [
        {
          q: '¿Cómo sé qué suscripciones no estoy usando?',
          a: 'Revísalas durante un tiempo en el Optimizer y marca cada día que las uses. Al final verás cuáles apenas has tocado.'
        },
        {
          q: '¿Recurred puede cancelar suscripciones por mí?',
          a: 'No. Te muestra qué cancelar y cuánto ahorrarías; las cancelas tú en el propio servicio y después las marcas como terminadas en Recurred.'
        },
        {
          q: '¿Cuánto tiempo conviene registrar el uso antes de decidir?',
          a: 'Un mes va bien para la mayoría de suscripciones de streaming y apps. Para un gimnasio o un plan anual, tres meses dan una idea más fiel.'
        },
        {
          q: '¿El Optimizer registra automáticamente lo que uso en el iPhone?',
          a: 'No. Recurred nunca vigila lo que haces en otras apps. Tú tocas los días en que usaste cada servicio.'
        }
      ]
    },
    'multi-currency': {
      metaTitle: 'Control de suscripciones en varias monedas | Recurred',
      metaDescription:
        'Pon cada suscripción en su moneda y mira un único total en la tuya. 160 monedas, tipos de cambio al día, 24 idiomas. Sin acceso al banco, en cualquier país.',
      name: 'Cualquier moneda',
      h1: 'Controla suscripciones en cualquier moneda, con un solo total',
      intro:
        '¿Pagas un servicio en dólares, otro en euros y el alquiler en la moneda de tu país? Recurred guarda cada suscripción en la moneda en la que la pagas y lo suma todo en la tuya.',
      card: 'Cada suscripción en su moneda, todos los totales en la tuya.',
      alts: [
        'Gasto mensual, el resumen anual y un desglose por moneda',
        'Inicio de Recurred con los próximos cargos y las suscripciones'
      ],
      steps: [
        {
          title: 'Elige tu moneda base',
          text: 'De entrada, Recurred usa la moneda de tu dispositivo. Puedes cambiarla cuando quieras en Ajustes.'
        },
        {
          title: 'Añade cada suscripción tal como la pagas',
          text: 'Elige su moneda entre las 160 disponibles para que el precio coincida con el de tu extracto.'
        },
        {
          title: 'Consulta un único total',
          text: 'Los totales del mes y del año, el calendario y el ahorro del Optimizer aparecen en tu moneda base.'
        }
      ],
      sections: [
        {
          title: 'Tipos de cambio al día, incluso sin conexión',
          body: [
            'Recurred actualiza los tipos de cambio en cuanto tienen un día de antigüedad, desde un servicio de su propio desarrollador. Sin conexión, sigue usando los últimos que descargó y te avisa si se quedan desfasados.'
          ],
          bullets: [
            'Un desglose de lo que pagas en cada moneda',
            'Funciona igual en todos los países, sin necesidad de banco',
            'Recurred habla 24 idiomas'
          ]
        },
        {
          title: 'Pensada para quien vive entre dos países',
          body: [
            'Expatriados, estudiantes en el extranjero y cualquiera que pague servicios en dos países tienen una sola cifra fiable, sin hacer cuentas de cabeza cada vez.'
          ]
        }
      ],
      limits:
        'Recurred convierte solo para mostrar importes y totales. No mueve dinero ni muestra las comisiones que tu banco añade a los pagos en el extranjero.',
      faq: [
        {
          q: '¿El total se convierte a mi moneda?',
          a: 'Sí. Todos los totales, gráficos y ahorros se muestran en tu moneda base, mientras que cada suscripción conserva la suya.'
        },
        {
          q: '¿De dónde salen los tipos de cambio?',
          a: 'De un servicio del propio desarrollador de Recurred. Se actualizan en cuanto tienen un día de antigüedad, y solo se descargan los tipos: no se envía nada sobre ti.'
        },
        {
          q: '¿Cuántas monedas admite?',
          a: 'Ciento sesenta, desde el dólar estadounidense y el euro hasta la grivna ucraniana y la rupia india.'
        },
        {
          q: '¿Funciona en cualquier país?',
          a: 'Sí. Como no necesita conexión bancaria, funciona igual en todas partes, y en 24 idiomas.'
        }
      ]
    },
    widgets: {
      metaTitle: 'Widgets de suscripciones para iPhone: Próximos y Este mes',
      metaDescription:
        'Tus próximos cargos y el gasto del mes en la pantalla de inicio: qué muestran los widgets Próximos y Este mes de Recurred, sus tamaños y cómo añadirlos.',
      name: 'Widgets',
      h1: 'Widgets de suscripciones para tu pantalla de inicio',
      intro:
        'Los widgets de Recurred muestran lo que está a punto de cobrarse y cómo va el mes, sin abrir la app. Próximos viene en tamaño pequeño y mediano, y Este mes en mediano.',
      card: 'Tus próximos cargos y el gasto del mes, directamente en tu pantalla de inicio.',
      alts: [
        'Widget Próximos con los tres cargos siguientes y sus precios',
        'Widget Este mes con lo que llevas pagado hasta ahora',
        'Inicio de Recurred con los próximos cargos y las suscripciones'
      ],
      steps: [
        {
          title: 'Mantén pulsada la pantalla de inicio',
          text: 'Espera a que las apps empiecen a moverse, toca Editar y luego Añadir widget.'
        },
        {
          title: 'Busca Recurred',
          text: 'Elige Próximos o Este mes y desliza hasta el tamaño que quieras.'
        },
        {
          title: 'Colócalo',
          text: 'Toca Añadir widget y arrástralo donde quieras. Se mantiene al día por sí solo.'
        }
      ],
      sections: [
        {
          title: 'Próximos: lo primero que se cobra',
          body: [
            'El widget pequeño reúne todo lo que vence el próximo día de cobro, con el importe. El mediano muestra los tres siguientes pagos con sus nombres y precios.'
          ]
        },
        {
          title: 'Este mes: cómo va el mes',
          body: [
            'Este mes muestra cuánto llevas gastado en el mes y una previsión de lo que costará el siguiente.'
          ],
          bullets: [
            'Pantalla de inicio en modo claro, oscuro o tintado',
            'Importes en tu moneda base',
            'También en iPad y en el escritorio del Mac'
          ]
        }
      ],
      limits:
        'Todavía no hay widgets para la pantalla de bloqueo, y los widgets son para consultar, no para editar: los cambios se hacen en la app.',
      faq: [
        {
          q: '¿Qué muestran los widgets de Recurred?',
          a: 'Próximos muestra los cargos que están a punto de llegar, con sus importes. Este mes muestra cuánto llevas pagado en lo que va de mes y una previsión del siguiente.'
        },
        {
          q: '¿Qué tamaños hay?',
          a: 'Próximos viene en pequeño y mediano, y Este mes en mediano.'
        },
        {
          q: '¿Hay widgets para la pantalla de bloqueo?',
          a: 'Todavía no. Los dos widgets son para la pantalla de inicio, en iPhone y iPad, y para el escritorio en Mac.'
        },
        {
          q: '¿Los widgets son gratis?',
          a: 'Sí, vienen con la descarga gratuita.'
        }
      ]
    },
    'iphone-duo': {
      metaTitle: 'Control de suscripciones para iPhone Duo | Recurred',
      metaDescription:
        'Recurred tiene diseños propios para iPhone Duo, plegado y abierto: toda la pantalla exterior y dos columnas divididas en el pliegue. Gratis en el App Store.',
      name: 'iPhone Duo',
      h1: 'Una app de suscripciones hecha para iPhone Duo',
      intro:
        'La mayoría de las apps simplemente se estiran en el iPhone Duo. Recurred tiene un diseño para cada postura: toda la pantalla exterior cuando está plegado, y dos columnas que se juntan justo en la bisagra cuando lo abres.',
      card: 'Su propio diseño plegado y abierto, con columnas que se dividen en el pliegue.',
      alts: [
        'Recurred en un iPhone Duo abierto con el mes y los próximos cargos en dos columnas',
        'Recurred ocupando toda la pantalla exterior de un iPhone Duo plegado',
        'Calendario de pagos con el día en que se cobra cada suscripción'
      ],
      steps: [
        {
          title: 'Úsalo plegado',
          text: 'En la pantalla exterior tienes la app completa, junto a la columna del sistema y con la barra de herramientas en el lateral.'
        },
        {
          title: 'Despliégalo para ver más',
          text: 'Inicio, Análisis y los detalles de una suscripción se dividen en dos columnas que se juntan justo en el pliegue.'
        },
        {
          title: 'Gíralo como quieras',
          text: 'En vertical u horizontal, con el texto de izquierda a derecha o de derecha a izquierda: cada postura tiene su propio diseño.'
        }
      ],
      sections: [
        {
          title: 'Dos columnas, divididas en la bisagra',
          body: [
            'Abierto, Recurred pone tu mes junto a lo próximo que vence, y tu lista junto a sus detalles. Nada queda sobre el pliegue, así que ninguna de las dos mitades es incómoda de leer.'
          ]
        },
        {
          title: 'Plegado, sin espacio desperdiciado',
          body: [
            'La pantalla exterior es estrecha y alta, con la columna del sistema en un lateral. Recurred coloca todo a su alrededor, así que los botones y los importes quedan lejos del reloj y de la cámara.'
          ]
        },
        {
          title: 'La misma lista en todos tus dispositivos',
          body: [
            'Todo lo que añades en el iPhone Duo también está en tu iPad y tu Mac, a través de tu propio iCloud.'
          ]
        }
      ],
      limits:
        'Los diseños para iPhone Duo necesitan la versión de iOS con la que se vende el iPhone Duo. En otros iPhone, Recurred usa su diseño habitual de iPhone.',
      faq: [
        {
          q: '¿Recurred está optimizada para iPhone Duo?',
          a: 'Sí. Tiene diseños propios para la pantalla exterior plegada y la pantalla interior abierta, incluidas dos columnas que se dividen en el pliegue.'
        },
        {
          q: '¿Qué cambia cuando lo despliego?',
          a: 'Inicio, Análisis y los detalles de las suscripciones se reparten en dos columnas, una a cada lado de la bisagra, para que veas más a la vez.'
        },
        {
          q: '¿Mis datos se sincronizan entre el iPhone Duo y mis otros dispositivos?',
          a: 'Sí, a través de tu propio iCloud privado, sin cuenta que crear.'
        },
        {
          q: '¿Es gratis en iPhone Duo?',
          a: 'Sí. Es la misma descarga gratuita que en cualquier otro iPhone, iPad o Mac.'
        }
      ]
    },
    'mac-ipad': {
      metaTitle: 'Control de suscripciones para Mac, iPad y iPhone | Recurred',
      metaDescription:
        'App nativa de Mac, además de iPad, iPhone y iPhone Duo, sincronizados con tu propio iCloud. Una descarga gratis, sin cuenta que crear ni banco que conectar.',
      name: 'Mac y iPad',
      h1: 'Una sola app de suscripciones para Mac, iPad y iPhone',
      intro:
        'Recurred es una app nativa en cada dispositivo, no una versión de iPhone estirada para que encaje. Añade una suscripción en tu iPhone y ya está en tu Mac y tu iPad, a través de tu propio iCloud.',
      card: 'Una app nativa en Mac, iPad, iPhone y iPhone Duo, sincronizada por iCloud.',
      alts: [
        'Recurred como app nativa de Mac con el mes, los próximos cargos y todas las suscripciones',
        'Recurred en iPad con el panel junto a la lista de suscripciones',
        'Recurred en un iPhone Duo abierto con dos columnas'
      ],
      steps: [
        {
          title: 'Descárgala una vez',
          text: 'La misma descarga del App Store sirve para iPhone, iPad y Mac, y es gratis.'
        },
        {
          title: 'Activa la sincronización iCloud',
          text: 'En cada dispositivo, con la sesión iniciada en la misma Cuenta de Apple. No hace falta una cuenta de Recurred.'
        },
        {
          title: 'Usa el que tengas más a mano',
          text: 'Los cambios en un dispositivo aparecen en los demás.'
        }
      ],
      sections: [
        {
          title: 'Una app de Mac de verdad',
          body: [
            'En macOS 15 o posterior, Recurred funciona como app nativa de Mac en una ventana que puedes redimensionar, con tus totales, el calendario y la lista repartidos por la pantalla. Incluye widgets para el escritorio.'
          ]
        },
        {
          title: 'Más espacio en el iPad',
          body: [
            'En el iPad, el panel, los próximos cargos y las suscripciones están uno junto a otro, y los detalles de una suscripción se abren al lado de la lista.'
          ],
          bullets: [
            'iPadOS 18 o posterior',
            'La misma lista y los mismos ajustes a través de iCloud'
          ]
        },
        {
          title: 'Y en el iPhone Duo',
          body: [
            'Plegado o abierto, el iPhone Duo tiene sus propios diseños, con dos columnas que se dividen en el pliegue.'
          ]
        }
      ],
      limits:
        'La sincronización necesita iCloud en cada dispositivo con la misma Cuenta de Apple. No hay versión para Android, Windows ni web.',
      faq: [
        {
          q: '¿Hay una app de Mac de verdad?',
          a: 'Sí. Recurred es una app nativa de Mac para macOS 15 o posterior, no una app de iPad funcionando en el Mac.'
        },
        {
          q: '¿La sincronización iCloud funciona entre iPhone, iPad y Mac?',
          a: 'Sí. Activa la sincronización en cada dispositivo con la misma Cuenta de Apple, y tu lista se mantiene al día a través de tu iCloud privado.'
        },
        {
          q: '¿Tengo que comprarla otra vez para cada dispositivo?',
          a: 'No. Es una sola descarga gratuita del App Store para iPhone, iPad y Mac.'
        },
        {
          q: '¿Hay versión para Android o Windows?',
          a: 'No. Recurred está hecha solo para dispositivos Apple, para ser totalmente nativa en cada uno.'
        }
      ]
    }
  }
} satisfies FeaturesCopy
