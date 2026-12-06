<script setup lang="ts">
// Phones only: the sections as a row of tabs under the header. It scrolls away with the page,
// so only the slim top bar stays pinned. No hamburger: four links fit.
const route = useRoute()
const isActive = (prefix: string) =>
  prefix === '/' ? route.path === '/' : route.path.startsWith(prefix)

const links = [
  { name: 'index', prefix: '/', label: 'About' },
  { name: 'blog', prefix: '/blog', label: 'Writing' },
  { name: 'projects', prefix: '/projects', label: 'Projects' }
]
</script>

<template>
  <nav
    class="grid grid-cols-4 border-b border-hairline text-sm font-medium min-[360px]:text-[0.9375rem]"
    aria-label="Main"
  >
    <NuxtLink
      v-for="link in links"
      :key="link.name"
      :to="{ name: link.name }"
      class="tab px-1 py-3 text-center"
      :class="{ 'tab-active': isActive(link.prefix) }"
      :aria-current="isActive(link.prefix) ? 'page' : undefined"
    >
      {{ link.label }}
    </NuxtLink>
    <RecurredNavMark class="tab px-1 py-3 text-center" />
  </nav>
</template>

<style scoped>
@reference '../assets/css/tailwind.css';

.tab {
  @apply relative text-muted transition-colors hover:text-ink;
}
.tab-active {
  @apply text-ink;
}
.tab-active::after {
  content: '';
  @apply absolute bottom-0 left-1/2 h-[2px] w-6 -translate-x-1/2 rounded-full bg-brand;
}
</style>
