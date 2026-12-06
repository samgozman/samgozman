<script setup lang="ts">
import { parseMarkdown } from '@nuxtjs/mdc/runtime'

const props = defineProps<{
  id: string
  value: string
  createdAt: Date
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

const publishedLabel = computed(() => {
  const d = props.createdAt
  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC'
  }).format(d)
})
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
      Published
      <time :datetime="createdAt.toISOString()">{{ publishedLabel }}</time>
    </p>
  </ElementsArticleProse>
</template>
