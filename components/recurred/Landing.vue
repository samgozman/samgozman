<script setup lang="ts">
import sizes from '~/utils/recurred/asset-sizes.json'
import type { LandingCopy } from '~/utils/recurred/copy/types'
import { RECURRED_LOCALES, recurredPath, type RecurredLocale } from '~/utils/recurred/locales'
import {
  recurredFeaturePath,
  recurredFeaturesPath,
  type FeatureSlug
} from '~/utils/recurred/features/meta'

// The Recurred landing page in one language. Built for someone arriving from an ad on a phone:
// the App Store button is on the first screen, a bar keeps it within reach after that, and every
// section below answers one reason not to tap it yet. Device images are Apple's 3D models with
// this language's own captures (recurred-ios: src/videos/website), so a /uk/ visitor sees the app
// in Ukrainian.
const props = defineProps<{
  locale: RecurredLocale
  copy: LandingCopy
  /** The ad-visitor first screen (pages/apps/recurred/[lang]/start): the app before the pitch. */
  adHero?: {
    screen: 'iphone-home' | 'iphone-analytics-calendar' | 'widget-upnext'
    /** Part of the phone's height to scroll past, so the window opens on what the ad showed. */
    shift?: number
    /** A flat image (a widget) shown whole instead of a phone seen through a window. */
    whole?: boolean
  }
}>()

// Each section links to the feature page that covers it in depth (utils/recurred/features).
const home = computed(() => recurredPath(props.locale))
const featurePath = (slug: FeatureSlug) => recurredFeaturePath(home.value, slug)
const FEATURE_FOR_SCREEN: Record<string, FeatureSlug> = {
  'add-subscription': 'no-bank-login',
  'import-describe-result': 'no-bank-login',
  'analytics-calendar': 'payment-calendar',
  overdue: 'bill-reminders',
  'analytics-trends': 'multi-currency',
  'optimizer-summary': 'optimizer'
}

type Asset = keyof typeof sizes
const asset = (name: Asset) => ({
  src: `/img/recurred/l10n/${props.locale.assets}/${name}.webp`,
  width: sizes[name][0],
  height: sizes[name][1]
})

// Bento rhythm on wide screens: a wide card, a narrow one, three in a row, then a full-width one.
const featureLayout = [
  'md:col-span-4 md:flex-row',
  'md:col-span-2',
  'md:col-span-2',
  'md:col-span-2',
  'md:col-span-2',
  'md:col-span-6 md:flex-row'
]
// Every few cards gets the brand's violet light instead of plain surface, so the grid has texture.
const featureTint = [
  'bg-[radial-gradient(120%_90%_at_85%_100%,rgb(100_85_224/0.45),transparent_60%)] bg-rc-surface',
  'bg-rc-surface',
  'bg-rc-surface',
  'bg-[radial-gradient(110%_80%_at_50%_110%,rgb(139_124_255/0.35),transparent_65%)] bg-rc-surface',
  'bg-rc-surface',
  'bg-[radial-gradient(90%_120%_at_90%_50%,rgb(100_85_224/0.4),transparent_60%)] bg-rc-surface'
]
const chipIcons = ['i-tabler:user-off', 'i-tabler:building-bank', 'i-tabler:language']
const privacyIcons = [
  'i-tabler:user-off',
  'i-tabler:building-bank',
  'i-tabler:eye-off',
  'i-tabler:chart-dots'
]

const root = ref<HTMLElement>()

useRecurredReveal(root)
</script>

<template>
  <div ref="root" class="overflow-x-clip">
    <!-- Ad-visitor hero: the same app screen the ad showed, large, with the button right under it,
         so the first screen continues the ad instead of starting a new pitch. -->
    <section v-if="adHero" class="relative">
      <div
        class="pointer-events-none absolute inset-x-0 -top-24 h-[40rem] bg-[radial-gradient(60%_55%_at_50%_45%,rgb(100_85_224/0.4),transparent_70%)]"
        aria-hidden="true"
      ></div>
      <div class="relative mx-auto max-w-xl px-5 pt-1 pb-14 text-center md:pt-6">
        <h1
          class="rc-display text-balance text-[1.7rem] leading-[1.08] font-bold min-[360px]:text-[1.95rem] sm:text-5xl"
        >
          <RecurredAccentText :text="copy.hero.title" />
        </h1>
        <!-- A window onto the phone at the part the ad showed, fading out above the button. -->
        <div
          v-if="!adHero.whole"
          class="relative mx-auto mt-4 h-[min(21rem,42svh)] w-[86%] max-w-[22rem] overflow-hidden"
          :class="
            adHero.shift
              ? '[mask-image:linear-gradient(to_bottom,transparent,black_10%,black_70%,transparent)]'
              : '[mask-image:linear-gradient(to_bottom,black_70%,transparent)]'
          "
        >
          <div :style="adHero.shift ? { transform: `translateY(-${adHero.shift * 100}%)` } : undefined">
            <img
              v-bind="asset(adHero.screen)"
              :alt="copy.hero.alt"
              fetchpriority="high"
              class="rc-rise relative w-full"
            />
          </div>
        </div>
        <img
          v-else
          v-bind="asset(adHero.screen)"
          :alt="copy.hero.alt"
          fetchpriority="high"
          class="rc-rise relative mx-auto mt-6 mb-7 w-full max-w-[24rem]"
        />
        <div class="relative -mt-3 flex flex-col items-center gap-2">
          <div data-rc-cta="hero">
            <RecurredBadge :locale="locale" :alt="copy.badgeAlt" position="top" />
          </div>
          <p class="text-sm leading-snug text-rc-muted">{{ copy.hero.note }}</p>
        </div>
        <ul class="mt-4 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm text-rc-muted">
          <li
            v-for="(chip, index) in copy.hero.chips"
            :key="chip"
            class="inline-flex items-center gap-1.5"
          >
            <Icon :name="chipIcons[index]!" class="text-base text-rc-accent" aria-hidden="true" />
            {{ chip }}
          </li>
        </ul>
      </div>
    </section>
    <!-- Hero: the promise, the App Store button and three reasons it is safe to tap, all on the
         first screen of a phone; the phone itself rises in below. -->
    <section v-else class="relative">
      <div
        class="pointer-events-none absolute inset-x-0 -top-24 h-[44rem] bg-[radial-gradient(60%_55%_at_70%_35%,rgb(100_85_224/0.38),transparent_70%)] md:bg-[radial-gradient(45%_60%_at_75%_45%,rgb(100_85_224/0.42),transparent_70%)]"
        aria-hidden="true"
      ></div>
      <div
        class="relative mx-auto grid max-w-6xl items-center gap-y-10 px-5 pt-4 pb-16 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] md:gap-x-8 md:pt-8 md:pb-24 xl:pt-14"
      >
        <!-- Phones and tablets: one centred column above the centred phone; desktop: left, beside it. -->
        <div class="text-center md:text-start">
          <p
            class="inline-flex items-center gap-2 rounded-full border border-rc-line bg-white/[0.04] px-3 py-1 text-[0.8rem] font-medium text-rc-muted"
          >
            <Icon name="i-tabler:devices" class="text-sm text-rc-accent" aria-hidden="true" />
            {{ copy.hero.eyebrow }}
          </p>
          <h1
            class="rc-display mt-5 text-balance text-[2.2rem] leading-[1.04] font-bold min-[360px]:text-[2.55rem] sm:text-6xl md:text-5xl lg:text-6xl xl:text-7xl"
          >
            <RecurredAccentText :text="copy.hero.title" />
          </h1>
          <p
            class="mx-auto mt-5 max-w-[36ch] text-base leading-relaxed text-pretty text-rc-muted min-[360px]:text-lg md:mx-0 xl:text-xl"
          >
            {{ copy.hero.text }}
          </p>
          <!-- Free is said right at the button: cold visitors assume a tracker is another subscription. -->
          <div class="mt-7 flex flex-col items-center gap-2 md:flex-row md:flex-wrap md:gap-x-4">
            <div data-rc-cta="hero">
              <RecurredBadge :locale="locale" :alt="copy.badgeAlt" position="top" />
            </div>
            <p class="text-sm leading-snug text-rc-muted md:max-w-[14rem]">{{ copy.hero.note }}</p>
          </div>
          <ul
            class="mt-5 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm text-rc-muted md:justify-start"
          >
            <li
              v-for="(chip, index) in copy.hero.chips"
              :key="chip"
              class="inline-flex items-center gap-1.5"
            >
              <Icon :name="chipIcons[index]!" class="text-base text-rc-accent" aria-hidden="true" />
              {{ chip }}
            </li>
          </ul>
        </div>
        <div
          class="relative mx-auto w-[82%] max-w-[23rem] md:w-full md:max-w-[24rem] xl:max-w-[26rem]"
        >
          <img
            v-bind="asset('iphone-home')"
            :alt="copy.hero.alt"
            fetchpriority="high"
            class="rc-rise relative w-full"
          />
        </div>
      </div>
    </section>

    <!-- The tour: the app moving, in this language, before any feature is named. -->
    <section class="mx-auto max-w-6xl px-5 pb-20 md:pb-28">
      <div class="grid items-center gap-10 md:grid-cols-2 md:gap-16">
        <div data-reveal class="md:order-2">
          <h2 class="rc-display text-balance text-4xl leading-[1.08] font-bold md:text-5xl">
            {{ copy.tour.title }}
          </h2>
          <p class="mt-4 max-w-[42ch] text-pretty text-lg leading-relaxed text-rc-muted">
            {{ copy.tour.text }}
          </p>
        </div>
        <div data-reveal class="mx-auto w-full max-w-md md:order-1">
          <RecurredTourVideo
            :src="`/img/recurred/l10n/${locale.assets}/tour.mp4`"
            :poster="`/img/recurred/l10n/${locale.assets}/tour-poster.webp`"
            :label="copy.tour.label"
            :play-label="copy.tour.play"
            :pause-label="copy.tour.pause"
          />
        </div>
      </div>
    </section>

    <!-- Features: a swipeable row of cards on a phone, a bento grid on wider screens. -->
    <section id="features" class="scroll-mt-6 pb-20 md:pb-28">
      <div class="mx-auto max-w-6xl px-5">
        <h2
          data-reveal
          class="rc-display max-w-[20ch] text-balance text-4xl leading-[1.08] font-bold md:text-5xl"
        >
          {{ copy.features.title }}
        </h2>
      </div>
      <!-- The scroller is a focusable region (Safari won't focus a scroller with nothing focusable
           in it); the list inside keeps its list semantics. -->
      <div
        role="region"
        tabindex="0"
        :aria-label="copy.features.title"
        class="rc-no-scrollbar mx-auto mt-8 max-w-6xl snap-x snap-mandatory scroll-px-5 overflow-x-auto rounded-[1.75rem] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rc-accent md:overflow-visible md:rounded-none"
      >
        <ul class="flex gap-4 px-5 pb-2 md:grid md:grid-cols-6 md:gap-5">
          <li
            v-for="(feature, index) in copy.features.items"
            :key="feature.screen"
            data-reveal
            :style="{ '--reveal-index': index % 3 }"
            :class="[featureLayout[index], featureTint[index]]"
            class="relative flex w-[84%] shrink-0 snap-start flex-col overflow-hidden rounded-[1.75rem] border border-rc-line sm:w-[46%] md:w-auto"
          >
            <div
              class="relative z-10 flex-1 p-6 pb-0 md:flex-none md:p-8 md:pb-0"
              :class="index === 0 || index === 5 ? 'md:basis-1/2 md:self-center md:pb-8' : ''"
            >
              <h3 class="text-xl font-semibold tracking-tight md:text-2xl">{{ feature.title }}</h3>
              <p class="mt-2 text-pretty leading-relaxed text-rc-muted">{{ feature.text }}</p>
              <NuxtLink
                :to="featurePath(FEATURE_FOR_SCREEN[feature.screen]!)"
                class="mt-3 inline-flex items-center gap-1 font-medium text-rc-accent hover:underline"
              >
                {{ copy.features.learnMore }}
                <span class="sr-only">: {{ feature.title }}</span>
                <Icon name="i-tabler:arrow-right" class="rtl:-scale-x-100" aria-hidden="true" />
              </NuxtLink>
            </div>
            <!-- The phone's top two thirds, cropped by the card: enough to read, and it stays light. -->
            <div
              class="relative mt-6 h-72 shrink-0 overflow-hidden md:h-80"
              :class="
                index === 0 || index === 5 ? 'md:mt-0 md:h-auto md:min-h-[22rem] md:basis-1/2' : ''
              "
            >
              <img
                v-bind="asset(`iphone-${feature.screen}` as Asset)"
                :alt="feature.alt"
                loading="lazy"
                decoding="async"
                class="absolute top-0 left-1/2 w-[74%] max-w-[17rem] -translate-x-1/2"
                :class="index === 0 || index === 5 ? 'md:top-8' : ''"
              />
            </div>
          </li>
        </ul>
      </div>
      <div class="mx-auto mt-6 max-w-6xl px-5">
        <NuxtLink
          :to="recurredFeaturesPath(home)"
          class="inline-flex items-center gap-1.5 font-medium text-rc-accent hover:underline"
        >
          {{ copy.features.all }}
          <Icon name="i-tabler:arrow-right" class="rtl:-scale-x-100" aria-hidden="true" />
        </NuxtLink>
      </div>
    </section>

    <!-- Reminders and widgets: the payoff of tracking, without opening the app. -->
    <section class="mx-auto max-w-6xl px-5 pb-20 md:pb-28">
      <div
        data-reveal
        class="grid items-center gap-10 overflow-hidden rounded-[1.75rem] border border-rc-line bg-[radial-gradient(80%_100%_at_100%_0%,rgb(100_85_224/0.3),transparent_60%)] bg-rc-surface p-6 sm:p-10 md:grid-cols-2 md:p-14"
      >
        <div>
          <span
            class="hidden h-12 w-12 items-center justify-center rounded-2xl bg-rc-deep/25 text-rc-accent sm:inline-flex"
          >
            <Icon name="i-tabler:bell-ringing" class="text-2xl" aria-hidden="true" />
          </span>
          <h2 class="rc-display text-balance text-4xl leading-[1.1] font-bold sm:mt-5 md:text-4xl">
            {{ copy.reminders.title }}
          </h2>
          <p class="mt-4 max-w-[44ch] text-pretty text-lg leading-relaxed text-rc-muted">
            {{ copy.reminders.text }}
          </p>
          <NuxtLink
            :to="featurePath('free-trial-reminders')"
            class="mt-4 inline-flex items-center gap-1 font-medium text-rc-accent hover:underline"
          >
            {{ copy.features.learnMore }}
            <Icon name="i-tabler:arrow-right" class="rtl:-scale-x-100" aria-hidden="true" />
          </NuxtLink>
        </div>
        <div class="relative mx-auto flex w-full max-w-md flex-col gap-4">
          <img
            v-bind="asset('widget-upnext')"
            :alt="copy.reminders.upNextAlt"
            loading="lazy"
            decoding="async"
            class="w-full md:-rotate-2"
          />
          <img
            v-bind="asset('widget-thismonth')"
            :alt="copy.reminders.thisMonthAlt"
            loading="lazy"
            decoding="async"
            class="w-full md:translate-x-6 md:rotate-1"
          />
        </div>
      </div>
    </section>

    <!-- Every device: the Mac window with the iPad and iPhone in front of it. On a phone they
         stack in normal flow (no absolute positioning to squeeze them). -->
    <section class="mx-auto max-w-6xl px-5 pb-20 md:pb-28">
      <div data-reveal class="max-w-2xl md:mx-auto md:text-center">
        <h2 class="rc-display text-balance text-4xl leading-[1.08] font-bold md:text-5xl">
          {{ copy.devices.title }}
        </h2>
        <p class="mt-4 text-pretty text-lg leading-relaxed text-rc-muted">
          {{ copy.devices.text }}
        </p>
        <NuxtLink
          :to="featurePath('mac-ipad')"
          class="mt-4 inline-flex items-center gap-1 font-medium text-rc-accent hover:underline"
        >
          {{ copy.features.learnMore }}
          <Icon name="i-tabler:arrow-right" class="rtl:-scale-x-100" aria-hidden="true" />
        </NuxtLink>
      </div>
      <div data-reveal class="relative mx-auto mt-10 max-w-5xl md:mt-16 md:pb-24">
        <div
          class="pointer-events-none absolute inset-x-0 top-1/2 h-3/4 -translate-y-1/2 bg-[radial-gradient(closest-side,rgb(100_85_224/0.35),transparent)]"
          aria-hidden="true"
        ></div>
        <img
          v-bind="asset('mac-home')"
          :alt="copy.devices.macAlt"
          loading="lazy"
          decoding="async"
          class="relative mx-auto w-full md:w-[84%]"
        />
        <div class="relative mt-4 flex items-end justify-between md:contents">
          <img
            v-bind="asset('ipad-home')"
            :alt="copy.devices.ipadAlt"
            loading="lazy"
            decoding="async"
            class="w-[70%] md:absolute md:start-0 md:bottom-0 md:w-[46%]"
          />
          <img
            v-bind="asset('iphone-home')"
            :alt="copy.devices.iphoneAlt"
            loading="lazy"
            decoding="async"
            class="w-[26%] md:absolute md:end-[2%] md:bottom-0 md:w-[17%]"
          />
        </div>
      </div>
    </section>

    <!-- iPhone Duo: the unfold itself, in this language. -->
    <section id="iphone-duo" class="mx-auto max-w-6xl scroll-mt-6 px-5 pb-20 md:pb-28">
      <div class="grid items-center gap-10 md:grid-cols-2 md:gap-16">
        <div data-reveal>
          <p
            class="inline-flex items-center gap-2 rounded-full border border-rc-line bg-white/[0.04] px-3 py-1 text-[0.8rem] font-medium text-rc-muted"
          >
            <Icon name="i-tabler:device-mobile" class="text-sm text-rc-accent" aria-hidden="true" />
            {{ copy.duo.eyebrow }}
          </p>
          <h2 class="rc-display mt-5 text-4xl leading-[1.08] font-bold text-balance md:text-5xl">
            {{ copy.duo.title }}
          </h2>
          <p class="mt-4 max-w-[44ch] text-lg leading-relaxed text-pretty text-rc-muted">
            {{ copy.duo.text }}
          </p>
          <ul class="mt-6 space-y-3">
            <li v-for="point in copy.duo.points" :key="point" class="flex items-start gap-3">
              <span
                class="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-rc-deep/25 text-rc-accent"
              >
                <Icon name="i-tabler:check" class="text-sm" aria-hidden="true" />
              </span>
              {{ point }}
            </li>
          </ul>
          <NuxtLink
            :to="featurePath('iphone-duo')"
            class="mt-6 inline-flex items-center gap-1 font-medium text-rc-accent hover:underline"
          >
            {{ copy.features.learnMore }}
            <Icon name="i-tabler:arrow-right" class="rtl:-scale-x-100" aria-hidden="true" />
          </NuxtLink>
        </div>
        <div data-reveal class="mx-auto w-full max-w-md">
          <RecurredTourVideo
            square
            :src="`/img/recurred/l10n/${locale.assets}/duo-unfold.mp4`"
            :poster="`/img/recurred/l10n/${locale.assets}/duo-unfold-poster.webp`"
            :label="copy.duo.videoLabel"
            :play-label="copy.tour.play"
            :pause-label="copy.tour.pause"
          />
        </div>
      </div>
    </section>

    <!-- Privacy: the brand's one full-colour moment. -->
    <section class="mx-auto max-w-6xl px-5 pb-20 md:pb-28">
      <div
        data-reveal
        class="relative overflow-hidden rounded-[1.75rem] bg-[radial-gradient(120%_140%_at_10%_0%,#6455E0,#5243c9_55%,#3d2fb0)] px-6 py-12 text-white sm:px-10 md:px-14 md:py-16"
      >
        <img
          src="/img/recurred/glyph.svg"
          alt=""
          aria-hidden="true"
          class="pointer-events-none absolute -end-12 -bottom-16 hidden h-72 w-72 rotate-12 opacity-[0.13] sm:block"
        />
        <h2
          class="rc-display max-w-[18ch] text-balance text-4xl leading-[1.08] font-bold md:text-5xl"
        >
          {{ copy.privacy.title }}
        </h2>
        <p class="mt-4 max-w-[48ch] text-pretty text-lg leading-relaxed text-white">
          {{ copy.privacy.text }}
        </p>
        <ul class="mt-8 grid max-w-2xl gap-3 sm:grid-cols-2">
          <li
            v-for="(point, index) in copy.privacy.points"
            :key="point"
            class="flex items-center gap-3 rounded-2xl bg-black/15 px-4 py-3 font-medium"
          >
            <Icon :name="privacyIcons[index]!" class="shrink-0 text-xl" aria-hidden="true" />
            {{ point }}
          </li>
        </ul>
        <NuxtLink
          to="/apps/recurred/privacy"
          class="mt-8 inline-block font-medium underline decoration-white/50 underline-offset-4 hover:decoration-white"
        >
          {{ copy.privacy.link
          }}<Icon
            name="i-tabler:arrow-up-right"
            class="ms-1 inline align-[-0.125em] rtl:-scale-x-100"
            aria-hidden="true"
          />
        </NuxtLink>
      </div>
    </section>

    <!-- Languages: the claim and the switcher in one. -->
    <section id="languages" class="mx-auto max-w-6xl scroll-mt-6 px-5 pb-20 md:pb-28">
      <div data-reveal class="max-w-2xl">
        <h2 class="rc-display text-balance text-4xl leading-[1.08] font-bold md:text-5xl">
          {{ copy.languages.title }}
        </h2>
        <p class="mt-4 text-pretty text-lg leading-relaxed text-rc-muted">
          {{ copy.languages.text }}
        </p>
      </div>
      <ul data-reveal class="mt-8 grid grid-cols-3 gap-1.5 sm:gap-2 md:grid-cols-4 lg:grid-cols-6">
        <li v-for="item in RECURRED_LOCALES" :key="item.slug">
          <NuxtLink
            :to="recurredPath(item)"
            :lang="item.lang"
            :dir="item.dir"
            :hreflang="item.lang"
            :aria-current="item.slug === locale.slug ? 'page' : undefined"
            class="flex min-h-11 items-center justify-center rounded-xl border px-2 py-2 text-center text-sm leading-tight text-balance transition-colors sm:px-3 sm:text-base"
            :class="
              item.slug === locale.slug
                ? 'border-rc-accent/60 bg-rc-deep/25 text-rc-text'
                : 'border-rc-line text-rc-muted hover:border-white/20 hover:text-rc-text'
            "
            >{{ item.name }}</NuxtLink
          >
        </li>
      </ul>
    </section>

    <!-- FAQ: the first answer (the price) starts open. -->
    <section id="faq" class="mx-auto max-w-3xl scroll-mt-6 px-5 pb-20 md:pb-28">
      <h2 data-reveal class="rc-display text-balance text-4xl leading-[1.08] font-bold md:text-5xl">
        {{ copy.faq.title }}
      </h2>
      <div class="mt-8 border-t border-rc-line">
        <details
          v-for="(item, index) in copy.faq.items"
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
          <p class="pe-8 pb-5 text-pretty leading-relaxed text-rc-muted">{{ item.a }}</p>
        </details>
      </div>
    </section>

    <!-- Closing call to action. -->
    <section class="relative overflow-hidden px-5 pt-6 pb-24 text-center md:pb-32">
      <div
        class="pointer-events-none absolute inset-x-0 bottom-0 h-[30rem] bg-[radial-gradient(50%_60%_at_50%_100%,rgb(100_85_224/0.4),transparent_70%)]"
        aria-hidden="true"
      ></div>
      <div data-reveal class="relative mx-auto max-w-2xl">
        <RecurredAppIcon class="mx-auto h-20 w-20 shadow-[0_20px_50px_-10px_rgb(100_85_224/0.7)]" />
        <h2 class="rc-display mt-8 text-balance text-4xl leading-[1.08] font-bold md:text-6xl">
          {{ copy.cta.title }}
        </h2>
        <p class="mt-4 text-pretty text-lg text-rc-muted md:text-xl">{{ copy.cta.text }}</p>
        <div data-rc-cta="closing" class="mt-8">
          <RecurredBadge :locale="locale" :alt="copy.badgeAlt" position="bottom" />
        </div>
        <p class="mt-5 text-sm text-rc-muted">{{ copy.cta.requirements }}</p>
      </div>
    </section>

    <RecurredStickyCta :locale="locale" :tagline="copy.sticky.tagline" :get="copy.sticky.get" />
  </div>
</template>
