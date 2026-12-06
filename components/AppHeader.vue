<script setup lang="ts">
// Sticky header on the canvas; a hairline appears under it once the page scrolls.
const scrolled = ref(false)
const onScroll = () => {
  scrolled.value = window.scrollY > 8
}
onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})
onUnmounted(() => window.removeEventListener('scroll', onScroll))
</script>

<template>
  <header
    class="sticky top-0 z-30 border-b bg-canvas/85 backdrop-blur-md backdrop-saturate-150 transition-colors duration-300"
    :class="scrolled ? 'border-hairline' : 'border-transparent'"
  >
    <div class="container mx-auto max-w-6xl px-5 md:px-8">
      <NavbarComponent />
    </div>
  </header>
  <div class="container mx-auto max-w-6xl px-5 sm:hidden">
    <NavTabs />
  </div>
</template>
