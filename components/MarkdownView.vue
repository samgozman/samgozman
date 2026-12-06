<script setup lang="ts">
import { parseMarkdown } from '@nuxtjs/mdc/runtime'

const props = defineProps<{
  id: string
  value: string
  /** ISO timestamps from the post's frontmatter. */
  createdAt: string
  updatedAt: string
}>()

// Parse once on the server and ship the result in the payload. Parsing again in the browser
// re-ran the highlighter through an API route and swapped the server's highlighted code for
// plain text on hydration.
const { data: parsedMarkdown } = await useAsyncData(`md-${props.id}`, () =>
  parseMarkdown(props.value, {
    rehype: {
      plugins: {
        'rehype-external-links': {
          options: {
            rel: (element: { properties?: Record<string, unknown> }) =>
              isEndorsedUrl(String(element.properties?.href ?? '')) ? [] : ['nofollow']
          }
        }
      }
    }
  })
)

const formatDay = (iso: string) =>
  new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC'
  }).format(new Date(iso))

const published = computed(() => formatDay(props.createdAt))
// Only worth showing when the post changed on a later day than it went out.
const updated = computed(() => {
  const label = formatDay(props.updatedAt)
  return label === published.value ? null : label
})
// The posts live in the public site repo, so every edit has a visible history.
const historyUrl = computed(
  () => `https://github.com/samgozman/samgozman/commits/main/posts/${props.id}.md`
)
</script>

<style>
/* Custom styles */

.prose li :where(p):not(:where([class~='not-prose'], [class~='not-prose'] *)) {
  margin-top: 0em;
  margin-bottom: 0em;
}
</style>

<template>
  <ElementsArticleProse>
    <ContentRenderer v-if="parsedMarkdown" :value="parsedMarkdown" />
    <p
      class="not-prose mt-10 border-t border-hairline pt-4 font-geist-mono text-sm text-muted tabular-nums"
    >
      Published <time :datetime="createdAt">{{ published }}</time>
      <template v-if="updated">
        · Updated <time :datetime="updatedAt">{{ updated }}</time>
      </template>
      ·
      <a
        :href="historyUrl"
        target="_blank"
        rel="noopener noreferrer"
        class="underline decoration-hairline underline-offset-[3px] transition-colors hover:text-link"
        >History</a
      >
    </p>
  </ElementsArticleProse>
</template>
