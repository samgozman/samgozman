<script setup lang="ts">
// The features hub in English, at /apps/recurred/features.
definePageMeta({ layout: 'recurred' })

const { locale, copy, features } = await useRecurredFeatures('en')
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
