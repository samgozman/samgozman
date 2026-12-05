import type { FeaturesCopy } from '~/utils/recurred/features/types'
import { FEATURE_SLUGS, type FeatureSlug } from '~/utils/recurred/features/meta'

// Each language's feature pages are their own chunk, like the landing copy (useRecurredCopy.ts).
const loaders = import.meta.glob<{ default: FeaturesCopy }>([
  '../utils/recurred/features/*.ts',
  '!../utils/recurred/features/types.ts',
  '!../utils/recurred/features/meta.ts'
])

export const isFeatureSlug = (value: string): value is FeatureSlug =>
  (FEATURE_SLUGS as readonly string[]).includes(value)

/** The landing copy (nav, footer, badges) and the feature copy for one language. */
export async function useRecurredFeatures(slug: string) {
  // Both loads start before any await: after one, this composable is outside the Nuxt instance.
  const landing = useRecurredCopy(slug)
  const featuresData = useAsyncData(`recurred-features-${slug}`, async () => {
    const load = loaders[`../utils/recurred/features/${slug}.ts`]
    if (!load) throw createError({ statusCode: 404, statusMessage: 'Page not found' })
    return (await load()).default
  })
  const [{ locale, copy }, { data }] = await Promise.all([landing, featuresData])
  const features = data.value
  if (!features)
    throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })
  return { locale, copy, features }
}
