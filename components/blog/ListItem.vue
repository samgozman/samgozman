<script setup lang="ts">
import { type PostListItem } from '../../composables/BloggyApi'

const props = defineProps<{
  post: PostListItem
}>()

const createdAt = new Date(props.post.created_at)
// UTC on both server and client, so hydration never disagrees about the day.
const dateLabel = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC'
}).format(createdAt)
const readingMinutes = Math.max(1, Math.round(props.post.reading_time / 60))
const keywords = (props.post.keywords ?? []).join(' · ')
</script>

<template>
  <article
    class="group relative border-b border-hairline py-6 sm:grid sm:grid-cols-[7.5rem_minmax(0,1fr)] sm:gap-6"
  >
    <time
      :datetime="post.created_at"
      class="block font-geist-mono text-sm text-muted tabular-nums sm:pt-1.5"
    >
      {{ dateLabel }}
    </time>

    <div class="mt-1.5 sm:mt-0">
      <h2
        class="text-ink text-xl sm:text-[1.375rem] font-semibold tracking-tight leading-snug text-balance"
      >
        <!-- The after: pseudo-element stretches the link over the whole row,
             so the row is clickable everywhere, not just on the title. -->
        <NuxtLink
          :to="{ name: 'blog-slug', params: { slug: post.slug } }"
          class="transition-colors group-hover:text-link focus-visible:outline-none after:absolute after:inset-0 after:rounded-sm focus-visible:after:outline-2 focus-visible:after:outline-link focus-visible:after:outline-offset-2"
        >
          {{ post.title }}
        </NuxtLink>
      </h2>
      <p class="mt-2 max-w-[46rem] text-body text-pretty">
        {{ post.description }}
      </p>
      <p class="mt-3 font-geist-mono text-[0.8125rem] text-muted tabular-nums">
        <span class="whitespace-nowrap">{{ readingMinutes }} min read</span>
        <template v-if="keywords"> · {{ keywords }}</template>
      </p>
    </div>
  </article>
</template>
