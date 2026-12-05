<script setup lang="ts">
// Renders copy whose *starred* phrase is drawn in the accent colour (see utils/recurred/copy/types.ts).
const props = defineProps<{ text: string }>()
const parts = computed(() =>
  props.text.split('*').map((value, index) => ({ value, accent: index % 2 === 1 }))
)
</script>

<template>
  <template v-for="(part, index) in parts" :key="index">
    <span v-if="part.accent" class="text-rc-accent">{{ part.value }}</span>
    <template v-else>{{ part.value }}</template>
  </template>
</template>
