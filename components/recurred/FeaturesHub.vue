<script setup lang="ts">
import type { LandingCopy } from '~/utils/recurred/copy/types'
import type { FeaturesCopy } from '~/utils/recurred/features/types'
import { FEATURE_META, FEATURE_SLUGS, recurredFeaturePath } from '~/utils/recurred/features/meta'
import { recurredPath, type RecurredLocale } from '~/utils/recurred/locales'

// The features hub: every feature page as a card with its own screen, then the general questions.
const props = defineProps<{ locale: RecurredLocale; copy: LandingCopy; features: FeaturesCopy }>()
const home = computed(() => recurredPath(props.locale))

const root = ref<HTMLElement>()
useRecurredReveal(root)
</script>

<template>
  <div ref="root" class="overflow-x-clip">
    <section class="relative">
      <div
        class="pointer-events-none absolute inset-x-0 -top-24 h-[36rem] bg-[radial-gradient(55%_55%_at_50%_30%,rgb(100_85_224/0.32),transparent_70%)]"
        aria-hidden="true"
      ></div>
      <div class="relative mx-auto max-w-6xl px-5 pt-2 pb-14 md:pt-6 md:pb-20">
        <nav :aria-label="features.ui.features" class="text-sm text-rc-muted">
          <ol class="flex flex-wrap items-center gap-1.5">
            <li><NuxtLink :to="home" class="hover:text-rc-text">Recurred</NuxtLink></li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" class="text-rc-text">{{ features.ui.features }}</li>
          </ol>
        </nav>
        <h1
          class="rc-display mx-auto mt-5 max-w-[22ch] text-center md:mx-0 md:text-start sm:mt-8 text-[2.2rem] leading-[1.06] font-bold text-balance min-[360px]:text-[2.5rem] sm:text-5xl lg:text-6xl"
        >
          {{ features.hub.h1 }}
        </h1>
        <p
          class="mx-auto mt-5 max-w-[52ch] text-center text-lg md:mx-0 md:text-start leading-relaxed text-pretty text-rc-muted"
        >
          {{ features.hub.intro }}
        </p>
        <div class="mt-7 flex flex-col items-center gap-2 md:flex-row md:flex-wrap md:gap-x-4">
          <div data-rc-cta="hero">
            <RecurredBadge :locale="locale" :alt="copy.badgeAlt" position="top" />
          </div>
          <p class="text-sm leading-snug text-rc-muted md:max-w-[14rem]">{{ copy.hero.note }}</p>
        </div>
      </div>
    </section>

    <section class="mx-auto max-w-6xl px-5 pb-20 md:pb-28">
      <ul class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <li
          v-for="(slug, index) in FEATURE_SLUGS"
          :key="slug"
          data-reveal
          :style="{ '--reveal-index': index % 3 }"
        >
          <NuxtLink
            :to="recurredFeaturePath(home, slug)"
            class="group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-rc-line bg-rc-surface transition-colors hover:border-white/20"
          >
            <div class="p-6 pb-0">
              <Icon
                :name="FEATURE_META[slug].icon"
                class="text-2xl text-rc-accent"
                aria-hidden="true"
              />
              <h2 class="mt-4 text-xl font-semibold tracking-tight">
                {{ features.pages[slug].name }}
              </h2>
              <p class="mt-2 leading-relaxed text-pretty text-rc-muted">
                {{ features.pages[slug].card }}
              </p>
              <span class="mt-4 inline-flex items-center gap-1 font-medium text-rc-accent">
                {{ features.ui.learnMore }}
                <Icon
                  name="i-tabler:arrow-right"
                  class="transition-transform group-hover:translate-x-0.5 rtl:-scale-x-100"
                  aria-hidden="true"
                />
              </span>
            </div>
            <!-- The top of the page's own screen, cropped by the card. -->
            <div class="relative mt-6 h-52 overflow-hidden">
              <RecurredShot
                :locale="locale"
                :name="FEATURE_META[slug].assets[0]"
                :alt="features.pages[slug].alts[0] ?? features.pages[slug].name"
                class="absolute top-0 left-1/2 -translate-x-1/2"
                :class="
                  FEATURE_META[slug].assets[0].startsWith('iphone-')
                    ? 'w-[62%] max-w-[15rem]'
                    : 'w-[88%] max-w-md'
                "
              />
            </div>
          </NuxtLink>
        </li>
      </ul>
    </section>

    <section class="mx-auto max-w-3xl px-5 pb-20 md:pb-28">
      <h2 data-reveal class="rc-display text-3xl leading-[1.1] font-bold md:text-4xl">
        {{ features.ui.faqTitle }}
      </h2>
      <div class="mt-8 border-t border-rc-line">
        <details
          v-for="(item, index) in features.hub.faq"
          :key="item.q"
          class="group border-b border-rc-line"
          :open="index === 0"
        >
          <summary
            class="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-lg font-semibold [&::-webkit-details-marker]:hidden"
          >
            {{ item.q }}
            <Icon
              name="i-tabler:plus"
              class="shrink-0 text-xl text-rc-muted transition-transform duration-200 group-open:rotate-45"
              aria-hidden="true"
            />
          </summary>
          <p class="pe-8 pb-5 leading-relaxed text-pretty text-rc-muted">{{ item.a }}</p>
        </details>
      </div>
    </section>

    <RecurredClosingCta
      :locale="locale"
      :title="features.ui.ctaTitle"
      :text="copy.cta.text"
      :requirements="copy.cta.requirements"
      :badge-alt="copy.badgeAlt"
    />
    <RecurredStickyCta :locale="locale" :tagline="copy.sticky.tagline" :get="copy.sticky.get" />
  </div>
</template>
