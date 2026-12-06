import { asSitemapUrl, defineSitemapEventHandler } from '#imports'

export default defineSitemapEventHandler(async () => {
  const posts = await getPosts()
  const buildTime = useRuntimeConfig().public.buildTime as string

  // /blog lists the posts, so its lastmod is the freshest of the latest post edit
  // and the last build (a redeploy can change the listing's copy too).
  const blogLastmod = posts.reduce(
    (latest, p) => (p.updatedAt > latest ? p.updatedAt : latest),
    buildTime
  )

  return [
    asSitemapUrl({ loc: '/blog', changefreq: 'daily', priority: 0.7, lastmod: blogLastmod }),
    ...posts.map((p) => asSitemapUrl({ loc: `/blog/${p.slug}`, lastmod: p.updatedAt }))
  ]
})
