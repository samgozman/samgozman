<script setup lang="ts">
// The 12 s product tour (recurred-ios: src/videos/website/Tour.tsx), muted and looping. Nothing
// downloads until it nears the screen; it plays only while visible. With reduced motion (or Low
// Power Mode, which blocks autoplay) the poster stands alone and a tap plays it.
const props = defineProps<{ src: string; poster: string; label: string }>()

const video = ref<HTMLVideoElement>()
const loaded = ref(false)
const playing = ref(false)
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
  if (el.paused) play()
  else el.pause()
}

onMounted(() => {
  observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry) return
      // With reduced motion nothing loads until a tap: the poster stands alone.
      if (entry.isIntersecting) {
        if (!reduceMotion()) play()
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
    class="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] bg-[#0b0919] ring-1 ring-rc-line"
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
      v-show="!playing"
      type="button"
      class="absolute bottom-4 end-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md transition hover:bg-white/25"
      :aria-label="label"
      @click="play"
    >
      <Icon name="i-tabler:player-play-filled" class="text-xl" aria-hidden="true" />
    </button>
  </div>
</template>
