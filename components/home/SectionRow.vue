<script setup lang="ts">
defineProps<{ label: string }>()
</script>

<template>
  <section
    class="grid grid-cols-1 gap-3.5 border-t border-hairline py-10 md:grid-cols-[200px_minmax(0,1fr)] md:gap-10 md:py-14"
  >
    <div class="section-label">{{ label }}</div>
    <div class="max-w-[44em] text-[17px] leading-[1.65]">
      <slot />
    </div>
  </section>
</template>

<style scoped>
@reference '../../assets/css/tailwind.css';

.section-label {
  @apply font-geist-mono text-[13px] leading-[1.9] font-medium text-muted;
}
.section-label::before {
  content: '';
  @apply mr-2.5 inline-block h-[2px] w-3.5 -translate-y-px bg-brand align-middle;
}
</style>
