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
      class="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-6 border-b border-hairline py-[18px] first:pt-1"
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
      <span class="font-geist-mono text-xs leading-none whitespace-nowrap text-muted">
        {{ item.kind }}
      </span>
    </li>
  </ul>
</template>

<style scoped>
@reference '../../assets/css/tailwind.css';

.item-title {
  @apply rounded-sm text-lg font-semibold tracking-[-0.01em] text-ink no-underline transition-colors hover:text-link focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand;
}
</style>
