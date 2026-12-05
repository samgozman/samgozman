<script setup lang="ts">
// The 12 s product tour (recurred-ios: src/videos/website/Tour.tsx), muted and looping. Nothing
// downloads until it nears the screen; it plays only while visible. With reduced motion (or Low
// Power Mode, which blocks autoplay) the poster stands alone until a tap. A play/pause button is
// always there (WCAG 2.2.2), and a pause the visitor chose survives scrolling away and back.
const props = defineProps<{
  src: string
  poster: string
  label: string
  playLabel: string
  pauseLabel: string
  /** The frame's shape: the tour is 4:5, the Duo's unfold square. */
  square?: boolean
}>()

const video = ref<HTMLVideoElement>()
const loaded = ref(false)
const playing = ref(false)
let userPaused = false
let observer: IntersectionObserver | undefined

const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

async function play() {
  const el = video.value
  if (!el) return
  if (!loaded.value) {
    // The src is bound to `loaded`: let Vue set it before asking the element to play.
    loaded.value = true
    await nextTick()
  }
  try {
    await el.play()
  } catch {
    // Autoplay refused (Low Power Mode, data saver): the poster and its play button remain.
  }
}

function toggle() {
  const el = video.value
  if (!el) return
  userPaused = !el.paused
  if (el.paused) play()
  else el.pause()
}

onMounted(() => {
  observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry) return
      if (entry.isIntersecting) {
        if (!reduceMotion() && !userPaused) play()
      } else video.value?.pause()
    },
    { rootMargin: '200px 0px', threshold: 0.25 }
  )
  if (video.value) observer.observe(video.value)
})
onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <div
    :class="square ? 'aspect-square' : 'aspect-[4/5]'"
    class="relative overflow-hidden rounded-[1.75rem] bg-[#0b0919] ring-1 ring-rc-line"
  >
    <video
      ref="video"
      class="h-full w-full object-cover"
      :poster="poster"
      :src="loaded ? props.src : undefined"
      :aria-label="label"
      muted
      loop
      playsinline
      preload="none"
      disablepictureinpicture
      @play="playing = true"
      @pause="playing = false"
      @click="toggle"
    />
    <button
      type="button"
      class="absolute end-4 bottom-4 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md transition hover:bg-white/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rc-accent"
      :class="playing ? 'opacity-60 hover:opacity-100 focus-visible:opacity-100' : ''"
      :aria-label="playing ? pauseLabel : playLabel"
      @click="toggle"
    >
      <Icon
        :name="playing ? 'i-tabler:player-pause-filled' : 'i-tabler:player-play-filled'"
        class="text-lg"
        aria-hidden="true"
      />
    </button>
  </div>
</template>
