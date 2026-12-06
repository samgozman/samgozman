<template>
  <article
    class="prose text-lg sm:text-[1.1875rem] prose-p:text-body prose-li:text-body prose-headings:font-geist prose-headings:font-semibold prose-headings:tracking-tight prose-headings:text-ink prose-strong:text-ink prose-a:text-link prose-a:decoration-link/35 prose-a:underline-offset-[3px] hover:prose-a:decoration-link"
  >
    <slot />
  </article>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'

onMounted(() => {
  // Scroll to the hash if it exists
  const hash = window.location.hash.slice(1) // remove the '#' from the start
  const element = document.getElementById(hash)
  if (element) {
    element.scrollIntoView()
  }
})
</script>
