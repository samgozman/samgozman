<script setup lang="ts">
const props = defineProps<{
  value: string
}>()

const processed = computed(() => {
  return addColorPunctuationForLastSignToHtmlString(props.value)
})
</script>

<template>
  <span class="font-poppins text-xl font-semibold text-ink" v-html="processed"></span>
</template>
