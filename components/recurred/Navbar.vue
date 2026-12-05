<script setup lang="ts">
import en from '~/utils/recurred/copy/en'
import type { LandingCopy } from '~/utils/recurred/copy/types'
import {
  RECURRED_DEFAULT_LOCALE,
  recurredPath,
  type RecurredLocale
} from '~/utils/recurred/locales'
import { recurredFeaturesPath } from '~/utils/recurred/features/meta'

// Recurred-only navigation: links stay within the app's pages, the wider site is reachable from
// the footer. On a phone it is just the brand and the language: someone arriving from an ad has
// one thing to do, and the hero's App Store button is right below.
// Support and Privacy are English only and pass nothing.
const props = withDefaults(defineProps<{ locale?: RecurredLocale; nav?: LandingCopy['nav'] }>(), {
  locale: () => RECURRED_DEFAULT_LOCALE,
  nav: () => en.nav
})
const home = computed(() => recurredPath(props.locale))
</script>

<template>
  <header class="relative z-20 mx-auto w-full max-w-6xl px-5">
    <nav class="flex h-16 items-center justify-between gap-4">
      <NuxtLink :to="home" class="flex items-center gap-2.5 select-none" title="Recurred">
        <RecurredAppIcon class="h-8 w-8" />
        <span class="text-lg font-semibold tracking-tight">Recurred</span>
      </NuxtLink>
      <div class="flex items-center gap-1 text-sm font-medium text-rc-muted">
        <NuxtLink
          :to="recurredFeaturesPath(home)"
          class="hidden rounded-full px-3 py-2 transition-colors hover:text-rc-text sm:block"
          >{{ nav.features }}</NuxtLink
        >
        <NuxtLink
          to="/apps/recurred/privacy"
          class="hidden rounded-full px-3 py-2 transition-colors hover:text-rc-text sm:block"
          active-class="text-rc-text"
          >{{ nav.privacy }}</NuxtLink
        >
        <NuxtLink
          to="/apps/recurred/support"
          class="hidden rounded-full px-3 py-2 transition-colors hover:text-rc-text sm:block"
          active-class="text-rc-text"
          >{{ nav.support }}</NuxtLink
        >
        <NuxtLink
          :to="`${home}#languages`"
          class="ms-1 inline-flex items-center gap-1.5 rounded-full border border-rc-line px-3 py-1.5 transition-colors hover:border-white/20 hover:text-rc-text"
        >
          <Icon name="i-tabler:world" class="text-base" aria-hidden="true" />
          <span class="sr-only">{{ nav.language }}: </span>
          <span>{{ locale.name }}</span>
        </NuxtLink>
      </div>
    </nav>
  </header>
</template>
