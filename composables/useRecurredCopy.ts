import en from '~/utils/recurred/copy/en'
import type { LandingCopy } from '~/utils/recurred/copy/types'
import { findRecurredLocale } from '~/utils/recurred/locales'

// Each language's copy is its own chunk, so a page only downloads the one it shows. English is
// bundled: it is the default page, and Support and Privacy (English only) use its nav and footer.
const loaders = import.meta.glob<{ default: LandingCopy }>([
  '../utils/recurred/copy/*.ts',
  '!../utils/recurred/copy/types.ts',
  '!../utils/recurred/copy/en.ts'
])

async function loadCopy(slug: string): Promise<LandingCopy> {
  if (slug === 'en') return en
  const load = loaders[`../utils/recurred/copy/${slug}.ts`]
  if (!load) throw createError({ statusCode: 404, statusMessage: 'Page not found' })
  return (await load()).default
}

/** Loads the landing copy for a language slug (404 for an unknown one). */
export async function useRecurredCopy(slug: string) {
  const locale = findRecurredLocale(slug)
  if (!locale) throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })
  const { data } = await useAsyncData(`recurred-copy-${slug}`, () => loadCopy(slug))
  const copy = data.value
  if (!copy) throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })
  return { locale, copy }
}
