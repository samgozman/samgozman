<script setup lang="ts">
// One entry in a projects list: when on the left (mono), what and why on the right.
defineProps<{
  when: string
  title: string
  links?: { label: string; href: string }[]
}>()
</script>

<template>
  <article
    class="grid gap-x-6 gap-y-1 border-t border-hairline py-4 md:grid-cols-[120px_minmax(0,1fr)]"
  >
    <p class="font-geist-mono text-[0.8125rem] leading-[1.9] text-muted">{{ when }}</p>
    <div>
      <h3 class="font-semibold text-ink">{{ title }}</h3>
      <p class="mt-0.5 text-[0.96875rem] leading-relaxed">
        <slot />
      </p>
      <ul v-if="links?.length" class="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm">
        <li v-for="link in links" :key="link.href">
          <a
            :href="link.href"
            target="_blank"
            :rel="externalLinkRel(link.href)"
            class="row-link inline-flex items-center gap-1"
          >
            <Icon :name="linkIcon(link.href, link.label)" class="text-[1.1em]" aria-hidden="true" />
            {{ link.label }}<span class="sr-only"> (opens in a new tab)</span>
          </a>
        </li>
      </ul>
    </div>
  </article>
</template>

<style scoped>
@reference '../../assets/css/tailwind.css';

.row-link {
  @apply rounded-sm text-muted underline decoration-hairline decoration-1 underline-offset-[3px] transition-colors hover:text-ink hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-link;
}
</style>
