<script setup lang="ts">
const articleEl = ref<HTMLElement | null>(null)

const route = useRoute()
const { baseUrl } = useRuntimeConfig().public
const slug = route.params.slug as string
// Only real slugs reach the data layer; anything else (encoded slashes, dots, query marks) 404s.
if (!/^[a-z0-9-]+$/.test(slug)) {
  throw createError({ statusCode: 404, statusMessage: 'Page Not Found', fatal: true })
}
const pageURL = `${baseUrl}/blog/${slug}`

const { data: post, error } = await useFetch(`/api/posts/${slug}`, { key: `post-${slug}` })

if (error.value || !post.value) {
  throw createError({ statusCode: 404, statusMessage: 'Page Not Found', fatal: true })
}

const p = post.value

useHead({
  // A clean Markdown copy of the post for AI tools and readers that prefer plain text.
  link: [{ rel: 'alternate', type: 'text/markdown', href: `/blog/${slug}.md` }]
})

useSeoMeta({
  ogUrl: pageURL,
  title: `${p.title} | Sam Gozman`,
  ogType: 'article',
  ogTitle: `${p.title} | Sam Gozman`,
  twitterTitle: `${p.title} | Sam Gozman`,
  description: p.description,
  ogDescription: p.description,
  twitterDescription: p.description,
  twitterImageAlt: `${p.title} | Sam Gozman`,
  articlePublishedTime: p.createdAt,
  articleModifiedTime: p.updatedAt,
  articleTag: p.keywords,
  articleAuthor: [baseUrl]
})

// BlogPosting with no explicit author: nuxt-schema-org then links it to the site identity
// (the Person defined in app.vue), so every post is attributed to the same Sam Gozman.
useSchemaOrg([
  defineArticle({
    '@type': 'BlogPosting',
    headline: p.title,
    description: p.description,
    datePublished: p.createdAt,
    dateModified: p.updatedAt,
    keywords: p.keywords,
    wordCount: p.wordCount,
    timeRequired: `PT${Math.max(1, Math.round(p.readingTime / 60))}M`
  }),
  defineBreadcrumb({
    itemListElement: [
      { name: 'Home', item: '/' },
      { name: 'Writing', item: '/blog' },
      { name: p.title, item: `/blog/${slug}` }
    ]
  })
])

defineOgImage('BlogPost', {
  title: p.title,
  // Same date format as the blog list (en-GB, UTC): "3 Jul 2026".
  date: new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC'
  }).format(new Date(p.createdAt)),
  minutes: Math.max(1, Math.round(p.readingTime / 60))
})
</script>

<template>
  <div class="max-w-fit">
    <BlogReadingProgress
      :target="articleEl"
      :post="slug"
      :minutes="Math.max(1, Math.round(p.readingTime / 60))"
    />
    <div ref="articleEl">
      <MarkdownView
        :id="slug"
        :value="p.content"
        :created-at="p.createdAt"
        :updated-at="p.updatedAt"
      />
    </div>
    <BlogFollowCard :post="slug" />
    <LazyBlogComments v-if="pageURL" :page-url="pageURL" :page-slug="slug" :page-title="p.title" />
  </div>
</template>
