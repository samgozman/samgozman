<script setup lang="ts">
import { isFeatureSlug } from '~/composables/useRecurredFeatures'
import { findRecurredLocale } from '~/utils/recurred/locales'
// One feature page in another language, at /apps/recurred/<lang>/features/<slug>; anything that is not a known feature is a 404.
definePageMeta({
  layout: 'recurred',
  validate: (route) =>
    isFeatureSlug(String(route.params.feature)) &&
    String(route.params.lang) !== 'en' &&
    Boolean(findRecurredLocale(String(route.params.lang)))
})

const route = useRoute()
const slug = String(route.params.feature)
if (!isFeatureSlug(slug))
  throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })
const { locale, copy, features } = await useRecurredFeatures(String(route.params.lang))
useRecurredFeatureSeo(locale, features, slug)
</script>

<template>
  <div class="flex flex-1 flex-col">
    <RecurredNavbar :locale="locale" :nav="copy.nav" />
    <main class="flex-1">
      <RecurredFeaturePage :locale="locale" :copy="copy" :features="features" :slug="slug" />
    </main>
    <RecurredFooter :slug="locale.slug" :nav="copy.nav" :footer="copy.footer" />
  </div>
</template>
