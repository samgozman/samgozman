import { getAllPosts } from '~/server/utils/getAllPosts'

export default defineEventHandler(async (event) => {
  const baseUrl = useRuntimeConfig().public.baseUrl
  const posts = await getAllPosts()

  const postLines = posts
    .map((p) => `- [${p.title}](${baseUrl}/blog/${p.slug}): ${p.description}`)
    .join('\n')

  const md = `# Sam Gozman

> Sam Gozman — engineering manager and tech lead building fintech products in Go. Writing on backend engineering, Temporal, Go performance and AI in engineering teams.

## Pages
- [About](${baseUrl}/): role, how I work, selected writing and career
- [Projects](${baseUrl}/projects): own products and developer tools
- [Blog](${baseUrl}/blog): all posts

## Blog posts
${postLines}
`

  setHeader(event, 'content-type', 'text/markdown; charset=UTF-8')
  return md
})
