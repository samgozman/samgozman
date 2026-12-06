// /blog/<slug>.md serves the post as plain Markdown with a short header, so AI tools and
// readers can take the text without the page around it. Pages own /blog/<slug>, so this is
// a middleware rather than a route.
const MD_PATH = /^\/blog\/([a-z0-9-]+)\.md$/

export default defineEventHandler(async (event) => {
  const match = event.path.split('?')[0]!.match(MD_PATH)
  if (!match) return

  const post = await getPost(match[1]!)
  if (!post) throw createError({ statusCode: 404, statusMessage: 'Post not found' })

  const baseUrl = useRuntimeConfig().public.baseUrl
  setHeader(event, 'content-type', 'text/markdown; charset=UTF-8')
  setHeader(event, 'link', `<${baseUrl}/blog/${post.slug}>; rel="canonical"`)
  return [
    `Source: ${baseUrl}/blog/${post.slug}`,
    `Author: Sam Gozman (${baseUrl})`,
    `Published: ${post.createdAt.slice(0, 10)} · Updated: ${post.updatedAt.slice(0, 10)}`,
    '',
    post.content.trim(),
    ''
  ].join('\n')
})
