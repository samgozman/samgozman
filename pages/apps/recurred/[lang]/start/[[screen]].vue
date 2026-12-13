<script setup lang="ts">
import { findRecurredLocale, recurredPath } from '~/utils/recurred/locales'

// The landing page for half of the Meta ads' visitors (server/middleware/recurred-ad-landing.ts):
// the same page under a first screen that shows the app as the ad did. /start/calendar is for the
// calendar ads, /start/widget for the widget ads. Hidden from search (nuxt.config routeRules);
// canonical is the language's page.
const SCREENS = {
  calendar: { screen: 'iphone-analytics-calendar', shift: 0.36 },
  widget: { screen: 'widget-upnext', whole: true }
} as const

definePageMeta({
  layout: 'recurred',
  validate: (route) => {
    const slug = String(route.params.lang)
    const screen = route.params.screen ? String(route.params.screen) : undefined
    return slug !== 'en' && Boolean(findRecurredLocale(slug)) && (!screen || screen in SCREENS)
  }
})

const route = useRoute()
const { locale, copy } = await useRecurredCopy(String(route.params.lang))
useRecurredLandingSeo(locale, copy)
const baseUrl = useRuntimeConfig().public.baseUrl
useHead({ link: [{ key: 'canonical', rel: 'canonical', href: `${baseUrl}${recurredPath(locale)}` }] })

const screenParam = route.params.screen ? String(route.params.screen) : undefined
const adHero = screenParam
  ? SCREENS[screenParam as keyof typeof SCREENS]
  : { screen: 'iphone-home' as const }
</script>

<template>
  <div class="flex flex-1 flex-col">
    <RecurredNavbar :locale="locale" :nav="copy.nav" />
    <main class="flex-1">
      <RecurredLanding :locale="locale" :copy="copy" :ad-hero="adHero" />
    </main>
    <RecurredFooter :slug="locale.slug" :nav="copy.nav" :footer="copy.footer" />
  </div>
</template>
