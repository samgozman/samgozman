<script setup lang="ts">
import { findRecurredLocale } from '~/utils/recurred/locales'

// The landing page in one of the app's other languages, at /apps/recurred/<slug> (uk, de, ja…),
// so an ad aimed at a region can land in its language. support.vue and privacy.vue are static
// routes and win over this one; anything that is not a known language is a 404.
definePageMeta({
  layout: 'recurred',
  validate: (route) => {
    const slug = String(route.params.lang)
    return slug !== 'en' && Boolean(findRecurredLocale(slug))
  }
})

const route = useRoute()
const { locale, copy } = await useRecurredCopy(String(route.params.lang))
useRecurredLandingSeo(locale, copy)
</script>

<template>
  <div class="flex flex-1 flex-col">
    <RecurredNavbar :locale="locale" :nav="copy.nav" />
    <main class="flex-1">
      <RecurredLanding :locale="locale" :copy="copy" />
    </main>
    <RecurredFooter :slug="locale.slug" :nav="copy.nav" :footer="copy.footer" />
  </div>
</template>
