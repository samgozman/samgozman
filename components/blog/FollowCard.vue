<script setup lang="ts">
// The end of a post is where a reader is most convinced, so this is the one place the site asks
// for something: follow on LinkedIn, where Sam posts more often than here. Views and clicks are
// tracked so the conversion rate (linkedin-click / follow-card-view) is visible in Umami.
const props = defineProps<{ post: string }>()

const LINKEDIN = 'https://www.linkedin.com/in/samgozman/'

const card = ref<HTMLElement | null>(null)
let observer: IntersectionObserver | undefined

onMounted(() => {
  if (!card.value || !('IntersectionObserver' in window)) return
  observer = new IntersectionObserver(
    (entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        trackEvent('follow-card-view', { post: props.post })
        observer?.disconnect()
      }
    },
    { threshold: 0.6 }
  )
  observer.observe(card.value)
})
onUnmounted(() => observer?.disconnect())
</script>

<template>
  <aside
    ref="card"
    aria-labelledby="follow-card-title"
    class="relative mt-12 overflow-hidden rounded-xl border border-hairline bg-white p-6 md:p-8"
  >
    <span class="absolute inset-y-0 left-0 w-1 bg-brand" aria-hidden="true"></span>

    <div class="flex items-center gap-3.5">
      <img
        src="/img/sam.jpg"
        width="56"
        height="56"
        alt=""
        class="size-14 shrink-0 rounded-[14px] object-cover object-[48%_32%]"
      />
      <div class="leading-snug">
        <p class="font-geist-mono text-[13px] text-muted">Written by</p>
        <p class="font-semibold text-ink">Sam Gozman</p>
        <p class="text-[15px] text-muted">Engineering manager &amp; tech lead in fintech</p>
      </div>
    </div>

    <h2
      id="follow-card-title"
      class="mt-6 mb-2 text-xl font-semibold tracking-[-0.015em] text-balance text-ink md:text-2xl"
    >
      I post on LinkedIn more often than I write here<span class="text-brand">.</span>
    </h2>
    <p class="m-0 max-w-[38em] text-body">
      Shorter notes from running a fintech engineering team: Go and Temporal in production, hiring,
      and how my team actually works with AI. Follow along, and the next one lands in your feed.
    </p>

    <div class="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
      <a
        :href="LINKEDIN"
        target="_blank"
        :rel="externalLinkRel(LINKEDIN)"
        class="follow-pill"
        v-bind="profileClickEvent(LINKEDIN, 'post-end', post)"
      >
        <Icon name="i-ion:logo-linkedin" class="text-xl" aria-hidden="true" />
        Follow on LinkedIn
        <span aria-hidden="true" class="arrow">→</span>
      </a>
      <NuxtLink
        to="/"
        class="text-[15px] text-muted underline decoration-hairline underline-offset-[3px] transition-colors hover:text-link"
        v-bind="clickEvent('about-click', { placement: 'post-end', post })"
        >More about me</NuxtLink
      >
    </div>
  </aside>
</template>

<style scoped>
@reference '../../assets/css/tailwind.css';

.follow-pill {
  @apply inline-flex h-12 items-center gap-2.5 rounded-full bg-ink px-6 text-[15.5px] font-medium text-white no-underline transition hover:bg-black active:translate-y-px;
  @apply focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-link;
}
.follow-pill .arrow {
  @apply transition-transform duration-200;
}
.follow-pill:hover .arrow {
  @apply translate-x-0.5;
}
@media (prefers-reduced-motion: reduce) {
  .follow-pill .arrow {
    @apply transition-none;
  }
}
</style>
