<script setup lang="ts">
import type { RecurredLocale } from '~/utils/recurred/locales'

// The last screen of every Recurred page: the icon, one line, the App Store button. Its button
// carries data-rc-cta="closing", which hides the sticky phone bar while it is on screen.
defineProps<{
  locale: RecurredLocale
  title: string
  text: string
  requirements: string
  badgeAlt: string
}>()
</script>

<template>
  <section class="relative overflow-hidden px-5 pt-6 pb-24 text-center md:pb-32">
    <div
      class="pointer-events-none absolute inset-x-0 bottom-0 h-[30rem] bg-[radial-gradient(50%_60%_at_50%_100%,rgb(100_85_224/0.4),transparent_70%)]"
      aria-hidden="true"
    ></div>
    <div data-reveal class="relative mx-auto max-w-2xl">
      <RecurredAppIcon class="mx-auto h-20 w-20 shadow-[0_20px_50px_-10px_rgb(100_85_224/0.7)]" />
      <h2 class="rc-display mt-8 text-4xl leading-[1.08] font-bold text-balance md:text-6xl">
        {{ title }}
      </h2>
      <p class="mt-4 text-lg text-pretty text-rc-muted md:text-xl">{{ text }}</p>
      <div data-rc-cta="closing" class="mt-8">
        <RecurredBadge :locale="locale" :alt="badgeAlt" position="bottom" />
      </div>
      <p class="mt-5 text-sm text-rc-muted">{{ requirements }}</p>
    </div>
  </section>
</template>
