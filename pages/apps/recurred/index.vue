<script setup lang="ts">
// The English landing page; every other language is ./[lang].vue on the same component.
definePageMeta({ layout: 'recurred' })

const { locale, copy } = await useRecurredCopy('en')
useRecurredLandingSeo(locale, copy)
</script>

<template>
  <div class="flex flex-1 flex-col">
    <RecurredNavbar :locale="locale" :nav="copy.nav" />
    <main class="flex-1">
      <RecurredLanding :locale="locale" :copy="copy" />
    </main>
    <RecurredFooter :slug="locale.slug" :nav="copy.nav" :footer="copy.footer" />
  </div>
</template>
