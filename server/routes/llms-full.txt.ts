// The profile plus the full Markdown of every post, newest first, for AI tools that want
// everything in one request.
export default defineEventHandler(async (event) => {
  const baseUrl = useRuntimeConfig().public.baseUrl
  const posts = await getPosts()

  const sections = posts.map((p) =>
    [
      '---',
      '',
      `Source: ${baseUrl}/blog/${p.slug}`,
      `Author: Sam Gozman`,
      `Published: ${p.createdAt.slice(0, 10)} · Updated: ${p.updatedAt.slice(0, 10)}`,
      '',
      p.content.trim(),
      ''
    ].join('\n')
  )

  setHeader(event, 'content-type', 'text/markdown; charset=UTF-8')
  // For AI tools, not search results: it duplicates every post on one URL.
  setHeader(event, 'x-robots-tag', 'noindex')
  return `${profileMarkdown(baseUrl)}\n${sections.join('\n')}`
})
