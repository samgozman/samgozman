<script setup lang="ts">
import { recurredAppStoreUrl, type RecurredLocale } from '~/utils/recurred/locales'

// Apple's own "Download on the App Store" badge in the page's language (public/img/recurred/badges,
// from Apple's marketing tools; English where Apple publishes none). Its width follows the
// language's artwork, so only the height is fixed.
const props = defineProps<{
  locale: RecurredLocale
  alt: string
  /** Umami's `position` property, as the site has always sent it (top, bottom, sticky). */
  position: string
  size?: 'lg' | 'md'
}>()

const campaign = useRecurredCampaign()
const arm = useRecurredAdArm()

// Width / height of each language's artwork (its SVG viewBox), so the space is held before it loads.
const ASPECT: Record<string, number> = {
  fi: 3.571,
  fr: 3.163,
  he: 2.897,
  ja: 2.721,
  ko: 3.243,
  tr: 3.782,
  'zh-hans': 2.721,
  'zh-hant': 2.721
}

const file = computed(() => (props.locale.badge ? (props.locale.badgeFile ?? props.locale.slug) : 'en'))
const src = computed(() => `/img/recurred/badges/${file.value}.svg`)
const width = computed(() => Math.round(56 * (ASPECT[file.value] ?? 2.992)))
</script>

<template>
  <a
    :href="recurredAppStoreUrl(locale, campaign)"
    class="inline-block rounded-[0.7rem] transition-transform duration-200 hover:scale-[1.03] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rc-accent"
    data-umami-event="appstore-click"
    :data-umami-event-position="position"
    :data-umami-event-locale="locale.slug"
    :data-umami-event-campaign="campaign"
    :data-umami-event-arm="arm"
  >
    <img
      :src="src"
      :alt="alt"
      :class="size === 'md' ? 'h-12' : 'h-14'"
      class="w-auto"
      height="56"
      :width="width"
    />
  </a>
</template>
