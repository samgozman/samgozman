<script setup lang="ts">
import { recurredAppStoreUrl, type RecurredLocale } from '~/utils/recurred/locales'

// A phone-only App Store bar, styled like the App Store's own "Get" row. It appears once the hero's
// button has scrolled away and steps aside when the closing button is on screen, so there is always
// exactly one way to download in view. Lifted clear of the home indicator by the safe-area inset.
const props = defineProps<{
  locale: RecurredLocale
  tagline: string
  get: string
}>()

const campaign = useRecurredCampaign()
const arm = useRecurredAdArm()

const visible = ref(false)
const onScreen = new Set<Element>()
let observer: IntersectionObserver | undefined
let passedHero = false

// The hero's and the closing section's buttons carry data-rc-cta="hero" / "closing".
onMounted(async () => {
  await nextTick()
  const hero = document.querySelector('[data-rc-cta="hero"]')
  observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) onScreen.add(entry.target)
      else onScreen.delete(entry.target)
      // Only below the hero, never above it (the hero leaves the screen upward when scrolled past).
      if (entry.target === hero && !entry.isIntersecting)
        passedHero = entry.boundingClientRect.top < 0
    }
    visible.value = passedHero && onScreen.size === 0
  })
  document.querySelectorAll('[data-rc-cta]').forEach((el) => observer!.observe(el))
})
onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <div
    class="fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 transition duration-300 ease-out md:hidden"
    :class="
      visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-[130%] opacity-0'
    "
    :aria-hidden="!visible"
  >
    <a
      :href="recurredAppStoreUrl(locale, campaign)"
      :tabindex="visible ? 0 : -1"
      class="flex items-center gap-3 rounded-[1.4rem] border border-white/10 bg-[#16132d]/85 p-2.5 pe-3 shadow-[0_20px_40px_-12px_rgb(0_0_0/0.6)] backdrop-blur-xl"
      data-umami-event="appstore-click"
      data-umami-event-position="sticky"
      :data-umami-event-locale="locale.slug"
      :data-umami-event-campaign="campaign"
      :data-umami-event-arm="arm"
    >
      <RecurredAppIcon class="h-11 w-11" />
      <span class="min-w-0 flex-1 leading-tight">
        <span class="block font-semibold text-rc-text">Recurred</span>
        <span class="block truncate text-sm text-rc-muted">{{ tagline }}</span>
      </span>
      <span class="rounded-full bg-rc-deep px-5 py-1.5 text-[0.95rem] font-semibold text-white">{{
        get
      }}</span>
    </a>
  </div>
</template>
