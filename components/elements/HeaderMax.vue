<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    value: string
    // `display` suits short page titles; `hero` is the homepage headline, fluid on phones so it
    // holds three or four clean lines, then a fixed desktop scale.
    size?: 'display' | 'hero'
  }>(),
  { size: 'display' }
)

const processed = computed(() => {
  return addColorPunctuationToHtmlString(props.value)
})

const sizeClass = computed(() =>
  props.size === 'hero'
    ? 'text-[clamp(2.125rem,9.6vw,2.75rem)] sm:text-5xl lg:text-[4rem] leading-[1.04]'
    : 'text-4xl sm:text-5xl leading-[1.08]'
)
</script>

<template>
  <h1
    :class="sizeClass"
    class="not-prose mb-6 font-geist font-semibold tracking-[-0.035em] text-balance text-ink"
    v-html="processed"
  ></h1>
</template>
