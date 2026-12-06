<script setup lang="ts">
import '~/assets/css/main.css'
import { onMounted } from 'vue'

const baseUrl = useRuntimeConfig().public.baseUrl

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
    image: `${baseUrl}/img/sam.jpg`,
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
  defineWebPage()
])

// Token TTL in milliseconds
const ttl = Number(useRuntimeConfig().public.authTokenTTLseconds) * 1000

// TODO: proxy auth request to the server via Nuxt
onMounted(async () => {
  // Refresh token while user is still active on the page
  setInterval(async () => {
    const token = StorageKeeper.get<string>('token')
    if (!token) {
      return
    }

    const refreshToken = await BloggyApi.refreshToken(token)
    if (!refreshToken.ok) {
      console.error('Token refresh failed:', refreshToken.message)
      StorageKeeper.remove('token')
      return
    }

    const expireTime = new Date().getTime() + ttl
    StorageKeeper.set<string>('token', refreshToken.token, expireTime)
  }, ttl)
})
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
