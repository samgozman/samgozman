<script setup lang="ts">
import '~/assets/css/main.css'

const baseUrl = useRuntimeConfig().public.baseUrl
const route = useRoute()

// Pages already author their own full title (e.g. "Blog | Sam Gozman"), so
// neutralize the module's "%s | <site.name>" template to avoid a doubled
// suffix. Untitled pages fall back to the site name.
useHead({
  titleTemplate: (title) => title || 'Sam Gozman'
})

// Site-wide structured data. definePerson sets the site identity (this is a
// personal site), which nuxt-schema-org wires up as the WebSite publisher and
// as the default author for articles.
useSchemaOrg([
  definePerson({
    name: 'Sam Gozman',
    image: `${baseUrl}/img/sam-square.jpg`,
    url: baseUrl,
    jobTitle: 'Engineering Manager & Tech Lead',
    description:
      'Sam Gozman is an engineering manager and tech lead who builds fintech products in Go, and the teams that ship them: savings, deposits and foreign-currency accounts at a digital bank.',
    knowsAbout: [
      'Go',
      'Temporal',
      'PostgreSQL',
      'Fintech',
      'Engineering management',
      'Technical hiring',
      'AI-assisted software development'
    ],
    sameAs: [
      'https://github.com/samgozman',
      'https://www.linkedin.com/in/samgozman/',
      'https://t.me/samgozman'
    ]
  }),
  defineWebSite({
    name: 'Sam Gozman',
    description:
      'Sam Gozman — engineering manager and tech lead building fintech products in Go. Writing on backend engineering, Temporal, Go performance and AI in engineering teams.'
  }),
  // The homepage is a profile page about the Person above: the signal search engines and AI
  // answer engines use to tie the name to this site. Every other page stays a plain WebPage.
  defineWebPage(
    computed(() =>
      route.path === '/'
        ? { '@type': 'ProfilePage', mainEntity: { '@id': `${baseUrl}/#identity` } }
        : {}
    )
  )
])
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
