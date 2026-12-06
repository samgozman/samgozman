<template>
  <h2 :id="id" class="relative leading-tight">
    <LinkAnchor v-if="generate" :id="id" />
    <span v-html="processedSlotContent" />
  </h2>
</template>

<script setup lang="ts">
import { computed, useRuntimeConfig } from '#imports'

const props = defineProps<{ id?: string }>()

const { headings } = useRuntimeConfig().public.mdc
// MDC's anchorLinks is either `true` (every heading) or a per-level map like { h2: true }.
const generate = computed(() => {
  const links = headings?.anchorLinks as boolean | Record<string, boolean> | undefined
  return Boolean(props.id) && (links === true || (typeof links === 'object' && Boolean(links?.h2)))
})

const slots = useSlots()

const processedSlotContent = computed(() => {
  const defaultSlot = slots.default ? slots.default()[0].children : ''
  return addColorPunctuationToHtmlString(defaultSlot?.toString() || '')
})
</script>
