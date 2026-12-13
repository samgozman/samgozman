import type { LandingCopy } from './types'
import es from './es'

// Mexico shares the Spanish copy; only lines that name a country's money change.
export default {
  ...es,
  features: {
    ...es.features,
    items: es.features.items.map((item) =>
      item.screen === 'analytics-trends'
        ? {
            ...item,
            text: 'Pagues en pesos, dólares o euros, verás el mes y el año en tu moneda, con los tipos de cambio al día.'
          }
        : item
    )
  }
} satisfies LandingCopy
