<script setup lang="ts">
import en from '~/utils/recurred/copy/en'
import type { LandingCopy } from '~/utils/recurred/copy/types'
import { RECURRED_SOCIAL } from '~/utils/recurred/locales'

// Support and Privacy are English only and pass nothing; another language marks them "(in English)".
const props = withDefaults(
  defineProps<{ slug?: string; nav?: LandingCopy['nav']; footer?: LandingCopy['footer'] }>(),
  { slug: 'en', nav: () => en.nav, footer: () => en.footer }
)
const englishOnly = computed(() => props.slug !== 'en')
</script>

<template>
  <footer class="border-t border-rc-line">
    <div
      class="mx-auto flex max-w-6xl flex-col gap-10 px-5 pt-12 pb-28 text-sm text-rc-muted sm:flex-row sm:flex-wrap sm:justify-between md:pb-12"
    >
      <div class="flex items-center gap-3">
        <RecurredAppIcon class="h-10 w-10" />
        <div>
          <p class="font-semibold text-rc-text">Recurred</p>
          <p>{{ footer.tagline }}</p>
        </div>
      </div>
      <div class="grid grid-cols-2 gap-x-6 gap-y-8 sm:flex sm:flex-wrap sm:gap-x-14">
        <nav class="flex flex-col gap-2.5">
          <p class="font-semibold text-rc-text">{{ footer.app }}</p>
          <NuxtLink class="hover:text-rc-text" to="/apps/recurred/support">
            {{ nav.support }}
            <span v-if="englishOnly" class="text-xs opacity-70">({{ footer.englishOnly }})</span>
          </NuxtLink>
          <NuxtLink class="hover:text-rc-text" to="/apps/recurred/privacy">
            {{ footer.privacyPolicy }}
            <span v-if="englishOnly" class="text-xs opacity-70">({{ footer.englishOnly }})</span>
          </NuxtLink>
        </nav>
        <nav class="flex flex-col gap-2.5">
          <p class="font-semibold text-rc-text">{{ footer.follow }}</p>
          <!-- Recurred's own accounts: no referrer, so the social sites get no page URL. -->
          <a
            v-for="profile in RECURRED_SOCIAL"
            :key="profile.name"
            :href="profile.href"
            target="_blank"
            rel="noopener noreferrer"
            referrerpolicy="no-referrer"
            class="inline-flex items-center gap-2 hover:text-rc-text"
            data-umami-event="social-click"
            :data-umami-event-network="profile.name.toLowerCase()"
          >
            <Icon :name="profile.icon" class="text-lg" aria-hidden="true" />
            {{ profile.name }}
          </a>
        </nav>
        <nav class="col-span-2 flex flex-col gap-2.5">
          <p class="font-semibold text-rc-text">{{ footer.elsewhere }}</p>
          <NuxtLink class="hover:text-rc-text" to="/">gozman.space</NuxtLink>
          <NuxtLink class="hover:text-rc-text" to="/blog">Blog</NuxtLink>
          <a
            class="hover:text-rc-text"
            href="https://github.com/samgozman"
            target="_blank"
            rel="nofollow noopener noreferrer"
            >GitHub</a
          >
          <a
            class="hover:text-rc-text"
            href="https://x.com/samgozman"
            target="_blank"
            rel="nofollow noopener noreferrer"
            >X (Twitter)</a
          >
        </nav>
      </div>
      <!-- Apple trademark credit lines, required by Apple's marketing guidelines
           when the App Store badge is used (once per website is enough). -->
      <p class="w-full basis-full text-xs leading-relaxed text-rc-muted" lang="en" dir="ltr">
        Apple, the Apple logo, App Store, iPhone, iPad, Mac, and iCloud are trademarks of Apple
        Inc., registered in the U.S. and other countries and regions. IOS is a trademark or
        registered trademark of Cisco in the U.S. and other countries and is used under license.
      </p>
    </div>
  </footer>
</template>
