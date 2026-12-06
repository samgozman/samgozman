<script setup lang="ts">
defineProps<{
  items: { title: string; to: string; blurb: string; kind: string }[]
}>()

const isExternal = (to: string) => /^https?:\/\//.test(to)
</script>

<template>
  <ul class="m-0 list-none p-0">
    <li
      v-for="item in items"
      :key="item.to"
      class="flex flex-col border-b border-hairline py-[18px] first:pt-1 sm:grid sm:grid-cols-[minmax(0,1fr)_auto] sm:items-baseline sm:gap-6"
    >
      <div>
        <a
          v-if="isExternal(item.to)"
          :href="item.to"
          target="_blank"
          :rel="externalLinkRel(item.to)"
          class="item-title"
        >
          {{ item.title }}
        </a>
        <NuxtLink v-else :to="item.to" class="item-title">{{ item.title }}</NuxtLink>
        <p class="mt-1 mb-0 text-[15.5px]">{{ item.blurb }}</p>
      </div>
      <!-- Phones: the label sits above the title, so the text gets the full width. -->
      <span
        class="order-first mb-2 font-geist-mono text-xs leading-none whitespace-nowrap text-muted sm:order-none sm:mb-0"
      >
        {{ item.kind }}
      </span>
    </li>
  </ul>
</template>

<style scoped>
@reference '../../assets/css/tailwind.css';

.item-title {
  @apply rounded-sm text-lg font-semibold tracking-[-0.01em] text-ink no-underline transition-colors hover:text-link focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-link;
}
</style>
