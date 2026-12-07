<script setup lang="ts">
// The end of a post is where a reader is most convinced, so this is the one place the site asks
// for something: follow on LinkedIn. Views and clicks are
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
  <!-- Same column grid as the blog list rows (components/blog/ListItem.vue). -->
  <aside
    ref="card"
    aria-labelledby="follow-card-title"
    class="mt-14 grid grid-cols-[3.5rem_minmax(0,1fr)] items-center gap-x-4 border-t-2 border-ink pt-8 sm:grid-cols-[7.5rem_minmax(0,1fr)] sm:items-start sm:gap-x-6"
  >
    <img
      src="/img/sam-square.jpg"
      width="96"
      height="96"
      alt=""
      class="size-14 rounded-[14px] object-cover sm:row-span-2 sm:size-24 sm:rounded-2xl"
    />

    <p class="leading-snug">
      <span class="block font-geist-mono text-[13px] text-link">Written by</span>
      <span class="block font-semibold text-ink">Sam Gozman</span>
      <span class="block text-[15px] text-muted"
        >Engineering manager &amp; tech lead in fintech</span
      >
    </p>

    <div class="col-span-2 sm:col-span-1 sm:col-start-2">
      <h2
        id="follow-card-title"
        class="mt-6 mb-2 text-2xl font-semibold tracking-[-0.02em] text-balance text-ink md:text-[1.75rem] md:leading-tight"
      >
        Found this useful? There's more on LinkedIn<span class="text-brand">.</span>
      </h2>
      <p class="m-0 max-w-[38em] text-body text-pretty">
        Follow me there for more practical takes on Go and Temporal in production, running a fintech
        engineering team, hiring, and working with AI, plus a heads-up when a new article is out.
      </p>

      <div class="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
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
    </div>
  </aside>
</template>

<style scoped>
@reference '../../assets/css/tailwind.css';

/* White on `link` is 5.2:1 (WCAG AA). */
.follow-pill {
  @apply inline-flex h-12 items-center gap-2.5 rounded-full bg-link px-6 text-[15.5px] font-medium text-white no-underline transition hover:bg-[#9a3412] active:translate-y-px;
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
