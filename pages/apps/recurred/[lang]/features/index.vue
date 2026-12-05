<script setup lang="ts">
import { findRecurredLocale } from '~/utils/recurred/locales'

// The features hub in another language, at /apps/recurred/<lang>/features.
definePageMeta({
  layout: 'recurred',
  validate: (route) =>
    String(route.params.lang) !== 'en' && Boolean(findRecurredLocale(String(route.params.lang)))
})

const route = useRoute()
const { locale, copy, features } = await useRecurredFeatures(String(route.params.lang))
useRecurredFeatureSeo(locale, features, null)
</script>

<template>
  <div class="flex flex-1 flex-col">
    <RecurredNavbar :locale="locale" :nav="copy.nav" />
    <main class="flex-1">
      <RecurredFeaturesHub :locale="locale" :copy="copy" :features="features" />
    </main>
    <RecurredFooter :slug="locale.slug" :nav="copy.nav" :footer="copy.footer" />
  </div>
</template>
