export default defineEventHandler(async (event) => {
  const baseUrl = useRuntimeConfig().public.baseUrl
  const posts = await getPosts()

  const postLines = posts
    .map(
      (p) =>
        `- [${p.title}](${baseUrl}/blog/${p.slug}) ([Markdown](${baseUrl}/blog/${p.slug}.md)): ${p.description}`
    )
    .join('\n')

  const md = `${profileMarkdown(baseUrl)}
## Pages
- [About](${baseUrl}/): role, how I work, selected writing and career
- [Projects](${baseUrl}/projects): own products and developer tools
- [Writing](${baseUrl}/blog): all posts
- [Full text](${baseUrl}/llms-full.txt): this profile and every post in one Markdown file

## Posts
${postLines}
`

  setHeader(event, 'content-type', 'text/markdown; charset=UTF-8')
  return md
})
