<script setup lang="ts">
// Path-prefix matching so nested pages (/blog/my-post, /blog/page/2)
// still highlight their section, which router-link-exact-active would miss.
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
  <!-- Row 1 on every screen: wordmark, the section links from sm up, and the contact button. -->
  <div class="flex h-16 items-center justify-between gap-6 sm:h-[4.25rem]">
    <NuxtLink :to="{ name: 'index' }" class="select-none" aria-label="Sam Gozman, home">
      <ElementsHeaderSignature value="gozman." />
    </NuxtLink>

    <nav class="hidden sm:block" aria-label="Main">
      <ul class="flex items-center gap-7 text-[0.9375rem] font-medium">
        <li v-for="link in links" :key="link.name">
          <NuxtLink
            :to="{ name: link.name }"
            class="nav-link"
            :class="{ 'nav-active': isActive(link.prefix) }"
            :aria-current="isActive(link.prefix) ? 'page' : undefined"
          >
            {{ link.label }}
          </NuxtLink>
        </li>
        <li>
          <RecurredNavMark class="nav-link" />
        </li>
      </ul>
    </nav>

    <NuxtLink
      to="/#contact"
      class="contact-pill"
      v-bind="clickEvent('contact-jump', { placement: 'nav' })"
    >
      Get in touch <span aria-hidden="true" class="arrow">→</span>
    </NuxtLink>
  </div>

  <!-- Phones: the sections as a row of tabs under the wordmark. No hamburger, four links fit. -->
  <nav
    class="-mx-1 flex border-t border-hairline text-[0.9375rem] font-medium sm:hidden"
    aria-label="Main"
  >
    <NuxtLink
      v-for="link in links"
      :key="link.name"
      :to="{ name: link.name }"
      class="tab flex-auto px-1 py-3 text-center"
      :class="{ 'tab-active': isActive(link.prefix) }"
      :aria-current="isActive(link.prefix) ? 'page' : undefined"
    >
      {{ link.label }}
    </NuxtLink>
    <RecurredNavMark class="tab flex-auto px-1 py-3 text-center" />
  </nav>
</template>

<style scoped>
@reference '../assets/css/tailwind.css';

.nav-link {
  @apply relative pb-1 text-muted transition-colors duration-200 hover:text-ink;
}
.nav-active {
  @apply text-ink;
}
.nav-active::after {
  content: '';
  @apply absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-brand;
}

.contact-pill {
  @apply inline-flex h-10 shrink-0 items-center gap-2 rounded-full bg-ink px-[1.125rem] text-[0.90625rem] font-medium text-white transition hover:bg-black active:translate-y-px max-sm:h-9 max-sm:px-3.5 max-sm:text-sm;
}
.contact-pill .arrow {
  @apply transition-transform duration-200;
}
.contact-pill:hover .arrow {
  @apply translate-x-0.5;
}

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
