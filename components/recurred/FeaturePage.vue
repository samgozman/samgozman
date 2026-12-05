<script setup lang="ts">
import type sizes from '~/utils/recurred/asset-sizes.json'
import type { LandingCopy } from '~/utils/recurred/copy/types'
import type { FeaturesCopy } from '~/utils/recurred/features/types'
import {
  FEATURE_META,
  recurredFeaturePath,
  recurredFeaturesPath,
  type FeatureAsset,
  type FeatureSlug
} from '~/utils/recurred/features/meta'
import { recurredPath, type RecurredLocale } from '~/utils/recurred/locales'

// One feature page, built to rank for the job it does ("free trial reminder app") and to sell it:
// the answer and the App Store button first, how it works, the details beside this language's own
// screens, what it does not do, the questions searchers ask, then its sibling pages.
const props = defineProps<{
  locale: RecurredLocale
  copy: LandingCopy
  features: FeaturesCopy
  slug: FeatureSlug
}>()

const page = computed(() => props.features.pages[props.slug])
const meta = computed(() => FEATURE_META[props.slug])
const home = computed(() => recurredPath(props.locale))
const hub = computed(() => recurredFeaturesPath(home.value))

// How wide each kind of image sits: phones narrow, widgets and wide devices broader.
function shotClass(name: FeatureAsset) {
  if (name.startsWith('iphone-')) return 'w-[72%] max-w-[19rem]'
  if (name === 'duo-folded') return 'w-[58%] max-w-[17rem]'
  if (name.startsWith('widget-')) return 'w-full max-w-md'
  return 'w-full max-w-2xl'
}
const asset = (index: number) => meta.value.assets[index] as keyof typeof sizes | undefined
// The image index a section shows (meta.sectionImages, else the next one along), or -1 for none.
const imageFor = (section: number) => meta.value.sectionImages?.[section] ?? section + 1

const root = ref<HTMLElement>()
useRecurredReveal(root)
</script>

<template>
  <div ref="root" class="overflow-x-clip">
    <!-- Hero: the answer to the search and the App Store button, on the first screen. -->
    <section class="relative">
      <div
        class="pointer-events-none absolute inset-x-0 -top-24 h-[40rem] bg-[radial-gradient(55%_55%_at_75%_35%,rgb(100_85_224/0.34),transparent_70%)]"
        aria-hidden="true"
      ></div>
      <div class="relative mx-auto max-w-6xl px-5 pt-2 pb-16 md:pt-6 md:pb-24">
        <nav :aria-label="features.ui.features" class="text-sm text-rc-muted">
          <ol class="flex flex-wrap items-center gap-1.5">
            <li><NuxtLink :to="home" class="hover:text-rc-text">Recurred</NuxtLink></li>
            <li aria-hidden="true">/</li>
            <li>
              <NuxtLink :to="hub" class="hover:text-rc-text">{{ features.ui.features }}</NuxtLink>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" class="text-rc-text">{{ page.name }}</li>
          </ol>
        </nav>
        <div
          class="mt-5 grid items-center gap-y-10 sm:mt-8 md:mt-10 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] md:gap-x-10"
        >
          <div class="text-center md:text-start">
            <span
              class="hidden h-12 w-12 items-center justify-center rounded-2xl bg-rc-deep/25 text-rc-accent sm:inline-flex"
            >
              <Icon :name="meta.icon" class="text-2xl" aria-hidden="true" />
            </span>
            <h1
              class="rc-display text-[2.2rem] leading-[1.06] font-bold text-balance min-[400px]:text-[2.5rem] sm:mt-5 sm:text-5xl lg:text-6xl"
            >
              {{ page.h1 }}
            </h1>
            <p
              class="mx-auto mt-5 max-w-[46ch] text-base md:mx-0 leading-relaxed text-pretty text-rc-muted sm:text-lg"
            >
              {{ page.intro }}
            </p>
            <div class="mt-7 flex flex-col items-center gap-2 md:flex-row md:flex-wrap md:gap-x-4">
              <div data-rc-cta="hero">
                <RecurredBadge :locale="locale" :alt="copy.badgeAlt" position="top" />
              </div>
              <p class="text-sm leading-snug text-rc-muted md:max-w-[14rem]">
                {{ copy.hero.note }}
              </p>
            </div>
          </div>
          <!-- On a phone a tall iPhone hero is cropped and fades out, so "How it works" isn't pushed
               a whole screen down; Mac, Duo and widget heroes are short and stay whole. -->
          <div
            class="flex justify-center"
            :class="
              meta.assets[0].startsWith('iphone-')
                ? 'max-sm:h-[22rem] max-sm:items-start max-sm:overflow-hidden max-sm:[mask-image:linear-gradient(to_bottom,black_70%,transparent)]'
                : ''
            "
          >
            <RecurredShot
              :locale="locale"
              :name="asset(0)!"
              :alt="page.alts[0] ?? page.h1"
              eager
              :class="shotClass(meta.assets[0])"
              class="rc-rise"
            />
          </div>
        </div>
      </div>
    </section>

    <!-- How it works: the steps in the order a user takes them. -->
    <section class="mx-auto max-w-6xl px-5 pb-20 md:pb-28">
      <h2 data-reveal class="rc-display text-3xl leading-[1.1] font-bold md:text-4xl">
        {{ features.ui.howItWorks }}
      </h2>
      <ol
        class="mt-8 grid gap-4 sm:grid-cols-2"
        :class="page.steps.length > 3 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'"
      >
        <li
          v-for="(step, index) in page.steps"
          :key="step.title"
          data-reveal
          :style="{ '--reveal-index': index }"
          class="rounded-[1.75rem] border border-rc-line bg-rc-surface p-6"
        >
          <span
            class="inline-flex h-9 w-9 items-center justify-center rounded-full bg-rc-deep text-sm font-semibold text-white"
            aria-hidden="true"
            >{{ index + 1 }}</span
          >
          <h3 class="mt-4 text-lg font-semibold tracking-tight">{{ step.title }}</h3>
          <p class="mt-2 leading-relaxed text-pretty text-rc-muted">{{ step.text }}</p>
        </li>
      </ol>
    </section>

    <!-- The details, each beside one of this language's screens (alternating sides). -->
    <section
      v-for="(section, index) in page.sections"
      :key="section.title"
      class="mx-auto max-w-6xl px-5 pb-20 md:pb-28"
    >
      <div
        class="grid items-center gap-10"
        :class="asset(imageFor(index)) ? 'md:grid-cols-2 md:gap-16' : 'max-w-3xl'"
      >
        <div data-reveal :class="asset(imageFor(index)) && index % 2 === 1 ? 'md:order-2' : ''">
          <h2 class="rc-display text-3xl leading-[1.1] font-bold text-balance md:text-4xl">
            {{ section.title }}
          </h2>
          <p
            v-for="paragraph in section.body"
            :key="paragraph"
            class="mt-4 text-lg leading-relaxed text-pretty text-rc-muted"
          >
            {{ paragraph }}
          </p>
          <ul v-if="section.bullets?.length" class="mt-6 space-y-3">
            <li v-for="bullet in section.bullets" :key="bullet" class="flex items-start gap-3">
              <span
                class="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-rc-deep/25 text-rc-accent"
              >
                <Icon name="i-tabler:check" class="text-sm" aria-hidden="true" />
              </span>
              <span class="leading-relaxed">{{ bullet }}</span>
            </li>
          </ul>
        </div>
        <div v-if="asset(imageFor(index))" data-reveal class="flex justify-center">
          <RecurredShot
            :locale="locale"
            :name="asset(imageFor(index))!"
            :alt="page.alts[imageFor(index)] ?? section.title"
            :class="shotClass(meta.assets[imageFor(index)]!)"
          />
        </div>
      </div>
    </section>

    <!-- Honest limits: what Recurred does not do here. -->
    <section class="mx-auto max-w-3xl px-5 pb-20 md:pb-28">
      <div
        data-reveal
        class="flex flex-col gap-3 rounded-[1.75rem] border border-rc-line bg-rc-surface p-6 sm:flex-row sm:gap-4 md:p-8"
      >
        <Icon
          name="i-tabler:info-circle"
          class="shrink-0 text-2xl text-rc-accent sm:mt-1"
          aria-hidden="true"
        />
        <div>
          <h2 class="text-lg font-semibold tracking-tight">{{ features.ui.limitsTitle }}</h2>
          <p class="mt-2 leading-relaxed text-pretty text-rc-muted">{{ page.limits }}</p>
        </div>
      </div>
    </section>

    <!-- The questions searchers ask; the first answer starts open. -->
    <section class="mx-auto max-w-3xl px-5 pb-20 md:pb-28">
      <h2 data-reveal class="rc-display text-3xl leading-[1.1] font-bold md:text-4xl">
        {{ features.ui.faqTitle }}
      </h2>
      <div class="mt-8 border-t border-rc-line">
        <details
          v-for="(item, index) in page.faq"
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

    <!-- Sibling pages, then every feature. -->
    <section class="mx-auto max-w-6xl px-5 pb-16 md:pb-24">
      <h2 data-reveal class="rc-display text-3xl leading-[1.1] font-bold md:text-4xl">
        {{ features.ui.related }}
      </h2>
      <ul class="mt-8 grid gap-4 md:grid-cols-3">
        <li
          v-for="(related, index) in meta.related"
          :key="related"
          data-reveal
          :style="{ '--reveal-index': index }"
        >
          <NuxtLink
            :to="recurredFeaturePath(home, related)"
            class="group flex h-full flex-col rounded-[1.75rem] border border-rc-line bg-rc-surface p-6 transition-colors hover:border-white/20"
          >
            <Icon
              :name="FEATURE_META[related].icon"
              class="text-2xl text-rc-accent"
              aria-hidden="true"
            />
            <span class="mt-4 text-lg font-semibold tracking-tight">{{
              features.pages[related].name
            }}</span>
            <span class="mt-2 flex-1 leading-relaxed text-pretty text-rc-muted">{{
              features.pages[related].card
            }}</span>
            <span class="mt-4 inline-flex items-center gap-1 font-medium text-rc-accent">
              {{ features.ui.learnMore }}
              <Icon
                name="i-tabler:arrow-right"
                class="transition-transform group-hover:translate-x-0.5 rtl:-scale-x-100"
                aria-hidden="true"
              />
            </span>
          </NuxtLink>
        </li>
      </ul>
      <NuxtLink
        :to="hub"
        class="mt-8 inline-flex items-center gap-1.5 font-medium text-rc-accent hover:underline"
      >
        {{ features.ui.allFeatures }}
        <Icon name="i-tabler:arrow-right" class="rtl:-scale-x-100" aria-hidden="true" />
      </NuxtLink>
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
