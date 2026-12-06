<script setup lang="ts">
import { computed, ref } from 'vue'
import { BloggyApi, type PostListItem } from '~/composables/BloggyApi'

const props = defineProps<{ page: number }>()

const PER_PAGE = 20

const pageSuffix = computed(() => (props.page > 1 ? ` (Page ${props.page})` : ''))

useSeoMeta({
  ogType: 'website',
  title: () => `Blog${pageSuffix.value} | Sam Gozman`,
  ogTitle: () => `Blog${pageSuffix.value} | Sam Gozman`,
  twitterTitle: () => `Blog${pageSuffix.value} | Sam Gozman`,
  description:
    'Articles on backend engineering, Go, Node.js, Rust, distributed systems, and fintech by Sam Gozman, Engineering Team Lead and Senior Backend Engineer.',
  ogDescription:
    'Articles on backend engineering, Go, Node.js, Rust, distributed systems, and fintech by Sam Gozman, Engineering Team Lead and Senior Backend Engineer.',
  twitterDescription:
    'Articles on backend engineering, Go, Node.js, Rust, distributed systems, and fintech by Sam Gozman, Engineering Team Lead and Senior Backend Engineer.',
  twitterImageAlt: 'Blog | Sam Gozman'
})

useSchemaOrg([
  defineWebPage({ '@type': ['CollectionPage'] }),
  defineBreadcrumb({
    itemListElement: [
      { name: 'Home', item: '/' },
      { name: 'Blog', item: '/blog' }
    ]
  })
])

defineOgImage('Default', { title: 'Blog' })

const fetchError = ref<Error | null>(null)

// Keyed per page. Parent routes remount this component on page change (:key),
// so each page fetches its own slice and caches under a distinct key.
const { data } = await useAsyncData(`blog-list-${props.page}`, async () => {
  fetchError.value = null
  const res = await BloggyApi.getPosts(props.page, PER_PAGE)
  if (!res.ok) {
    console.error('Failed to fetch posts:', res)
    fetchError.value = new Error('Failed to fetch posts')
    return { posts: [] as PostListItem[], total: 0 }
  }
  return { posts: res.posts, total: res.total }
})

const totalPages = computed(() => Math.max(1, Math.ceil((data.value?.total ?? 0) / PER_PAGE)))

// Pages past the last must hard-404 rather than render an empty list with a 200
// (a 200 reads as a soft 404 to crawlers and dilutes crawl budget). Skip when
// the fetch failed so a transient API error isn't reported as "not found".
if (!fetchError.value && props.page > totalPages.value) {
  throw createError({ statusCode: 404, statusMessage: 'Page Not Found' })
}

// Page 1 lives at the clean /blog URL; deeper pages are their own paths.
const pageHref = (n: number) => (n <= 1 ? '/blog' : `/blog/page/${n}`)
</script>

<template>
  <ElementsHeaderMax value="Writing." />
  <div
    v-if="fetchError"
    role="alert"
    class="mt-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-red-800"
  >
    <p>{{ fetchError.message }}</p>
  </div>

  <div class="mt-8 mb-4 border-t border-hairline">
    <BlogListItem v-for="item in data?.posts" :key="item.slug" :post="item" />
  </div>

  <!-- Crawlable pagination. Edge-anchored Newer/Older with centered numbers;
       on mobile the edges become outlined buttons and the numbers collapse to
       a "Page X of Y" caption. -->
  <nav
    v-if="totalPages > 1"
    class="mt-10 mb-16 border-t border-hairline pt-6 flex items-center justify-between gap-3"
    aria-label="Blog pages"
  >
    <NuxtLink v-if="page > 1" :to="pageHref(page - 1)" rel="prev" class="page-edge">
      <span aria-hidden="true">←</span> Newer
    </NuxtLink>
    <span v-else class="page-edge page-edge--off" aria-hidden="true"> <span>←</span> Newer </span>

    <div class="hidden sm:flex items-center gap-1">
      <NuxtLink
        v-for="n in totalPages"
        :key="n"
        :to="pageHref(n)"
        class="page-num"
        :class="{ 'page-num--current': n === page }"
        :aria-current="n === page ? 'page' : undefined"
        >{{ n }}</NuxtLink
      >
    </div>
    <span class="sm:hidden font-geist-mono text-sm text-muted tabular-nums">
      Page {{ page }} of {{ totalPages }}
    </span>

    <NuxtLink v-if="page < totalPages" :to="pageHref(page + 1)" rel="next" class="page-edge">
      Older <span aria-hidden="true">→</span>
    </NuxtLink>
    <span v-else class="page-edge page-edge--off" aria-hidden="true"> Older <span>→</span> </span>
  </nav>

  <ElementsArticleProse>
    <ProseH3 class="text-left">Welcome to Sam Gozman's dev blog</ProseH3>
    <p>
      I write about the backend work I do every day: Go, PostgreSQL, Temporal, and the systems that
      move money in fintech. Expect lessons from building and running products, and the
      <NuxtLink :to="{ name: 'projects' }">open-source tools</NuxtLink> I make along the way.
    </p>
    <p>
      Some posts are deep dives, some are short notes from the job. If one saves you an afternoon,
      it did its job.
    </p>
  </ElementsArticleProse>
</template>

<style scoped>
/* Tailwind v4: scoped <style> blocks need @reference to resolve @apply against
   the app's utilities and design tokens. */
@reference '../../assets/css/tailwind.css';

/* Newer/Older: an outlined pill on mobile, plain text on desktop. */
.page-edge {
  @apply inline-flex items-center gap-2 min-h-11 px-4 rounded-full border border-hairline;
  @apply font-geist text-sm font-medium text-ink transition-colors;
  @apply focus-visible:outline-2 focus-visible:outline-brand focus-visible:outline-offset-2;
}
.page-edge:hover {
  @apply text-link border-link/40;
}
.page-edge--off,
.page-edge--off:hover {
  @apply border-hairline text-muted/50 cursor-default;
}

/* Page numbers: muted mono digits; the current page is ink with a brand underline,
   the same mark the navigation uses for the active tab. */
.page-num {
  @apply relative inline-flex h-11 min-w-11 items-center justify-center px-2 rounded-md;
  @apply font-geist-mono text-sm text-muted tabular-nums transition-colors;
  @apply focus-visible:outline-2 focus-visible:outline-brand focus-visible:outline-offset-2;
}
.page-num:hover {
  @apply text-ink;
}
.page-num--current,
.page-num--current:hover {
  @apply text-ink font-medium;
}
.page-num--current::after {
  @apply absolute bottom-1.5 left-1/2 h-[2px] w-4 -translate-x-1/2 rounded-full bg-brand;
  content: '';
}

@media (min-width: 640px) {
  /* On desktop the edges shed their button chrome. */
  .page-edge {
    @apply border-0 rounded-md px-1;
  }
}
</style>
