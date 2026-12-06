<script setup lang="ts">
// A thin brand-orange bar along the bottom edge of the sticky header that fills as the
// reader moves through the post, so it's always clear how much is left (macOS and iOS
// hide the scrollbar until you scroll).
const props = defineProps<{ target: HTMLElement | null; post: string; minutes: number }>()

// Reaching 90% of the article counts as a finished read, sent to Umami once per page view.
let readSent = false

const progress = ref(0)
let frame = 0

function measure() {
  frame = 0
  const el = props.target
  if (!el) return
  const rect = el.getBoundingClientRect()
  // 0 when the article's top reaches the top of the viewport, 1 when its end is in view.
  const total = rect.height - window.innerHeight
  progress.value = total <= 0 ? 1 : Math.min(1, Math.max(0, -rect.top / total))
  // Only after the reader has scrolled, so a short post that fits on screen isn't a "read" on load.
  if (!readSent && window.scrollY > 0 && progress.value >= 0.9) {
    readSent = true
    trackEvent('post-read', { post: props.post, minutes: props.minutes })
  }
}

function onScroll() {
  if (!frame) frame = requestAnimationFrame(measure)
}

onMounted(() => {
  measure()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll, { passive: true })
})
onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onScroll)
  if (frame) cancelAnimationFrame(frame)
})
</script>

<template>
  <div
    class="pointer-events-none fixed inset-x-0 top-0 z-40 h-[3px]"
    role="progressbar"
    aria-label="Reading progress"
    :aria-valuenow="Math.round(progress * 100)"
    aria-valuemin="0"
    aria-valuemax="100"
  >
    <div class="h-full origin-left bg-brand" :style="{ transform: `scaleX(${progress})` }"></div>
  </div>
</template>
