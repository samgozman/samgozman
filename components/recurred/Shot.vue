<script setup lang="ts">
import sizes from '~/utils/recurred/asset-sizes.json'
import type { RecurredLocale } from '~/utils/recurred/locales'

// One of the page's renders or captures (public/img/recurred/l10n/<lang>/<name>.webp) in this
// language, with its real width and height so the space is held before it loads.
const props = defineProps<{
  locale: RecurredLocale
  name: keyof typeof sizes
  alt: string
  /** The hero image: loaded first, not lazily. */
  eager?: boolean
}>()

const size = computed(() => sizes[props.name])
</script>

<template>
  <img
    :src="`/img/recurred/l10n/${locale.assets}/${name}.webp`"
    :alt="alt"
    :width="size[0]"
    :height="size[1]"
    :loading="eager ? 'eager' : 'lazy'"
    :fetchpriority="eager ? 'high' : undefined"
    decoding="async"
  />
</template>
