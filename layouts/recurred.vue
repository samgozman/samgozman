<script setup lang="ts">
// The Recurred pages' own shell: one dark field edge to edge (see main.css). Each page renders
// RecurredNavbar and RecurredFooter itself, in its own language. Unlike the rest of the site there is no white card: the 3D device renders, the tour and
// the App Store art all sit on this same #07060F.
useHead({
  bodyAttrs: { 'data-canvas': 'recurred' },
  // Keyed entries replace their site-wide counterparts from nuxt.config.
  meta: [
    // Smart App Banner: Safari on iOS shows a native banner linking to the app
    { name: 'apple-itunes-app', content: 'app-id=6783705092' },
    { name: 'apple-mobile-web-app-title', content: 'Recurred' },
    { key: 'og-site-name', property: 'og:site_name', content: 'Recurred' },
    { key: 'theme-color', name: 'theme-color', content: '#07060F' },
    {
      key: 'theme-color-light',
      name: 'theme-color',
      content: '#07060F',
      media: '(prefers-color-scheme: light)'
    },
    {
      key: 'theme-color-dark',
      name: 'theme-color',
      content: '#07060F',
      media: '(prefers-color-scheme: dark)'
    }
  ],
  // Only the touch icon is app-branded (per-page in Safari, used for
  // bookmarks, home screen, and share sheets). Tab favicons deliberately
  // stay the site-wide set: Safari caches favicons per domain, so a Recurred
  // favicon here could leak onto gozman.space bookmarks.
  link: [
    {
      key: 'apple-touch-icon',
      rel: 'apple-touch-icon',
      sizes: '180x180',
      href: '/img/recurred/apple-touch-icon.png'
    }
  ]
})
</script>

<template>
  <div class="min-h-dvh flex flex-col bg-rc-bg text-rc-text font-sans antialiased">
    <slot />
  </div>
</template>
