import { marked } from 'marked'

// The most recent posts, with their full content.
const FEED_ITEM_LIMIT = 20

const escapeXml = (s: string) =>
  s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')

// CDATA can hold raw HTML unescaped, but must never contain the "]]>"
// terminator. Split any occurrence across two CDATA sections.
const wrapCdata = (html: string) => `<![CDATA[${html.replace(/]]>/g, ']]]]><![CDATA[>')}]]>`

export default defineEventHandler(async (event) => {
  const baseUrl = useRuntimeConfig().public.baseUrl
  // getPosts() is newest first; feed readers and importers only care about recent items.
  const recent = (await getPosts()).slice(0, FEED_ITEM_LIMIT)

  // Importers read <content:encoded> first, so the full HTML body is what makes whole
  // articles import instead of just the preview.
  const items = await Promise.all(
    recent.map(async (p) => {
      const url = `${baseUrl}/blog/${p.slug}`
      const contentEncoded = `\n      <content:encoded>${wrapCdata(await marked.parse(p.content))}</content:encoded>`

      // Importers map <category> elements to tags (commonly the first 4). Other
      // readers surface them as topics too.
      const categories = (p.keywords ?? [])
        .map((k) => `\n      <category>${escapeXml(k)}</category>`)
        .join('')

      return `    <item>
      <title>${escapeXml(p.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${new Date(p.createdAt).toUTCString()}</pubDate>${categories}
      <description>${escapeXml(p.description)}</description>${contentEncoded}
    </item>`
    })
  )

  const lastBuildDate = recent.length
    ? new Date(Math.max(...recent.map((p) => new Date(p.updatedAt).getTime()))).toUTCString()
    : new Date().toUTCString()

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/">
  <channel>
    <title>Sam Gozman — Writing</title>
    <link>${baseUrl}/blog</link>
    <atom:link href="${baseUrl}/feed.xml" rel="self" type="application/rss+xml" />
    <description>Writing by Sam Gozman, engineering manager and tech lead: backend engineering in Go, Temporal, fintech and AI in engineering teams.</description>
    <language>en</language>
    <lastBuildDate>${lastBuildDate}</lastBuildDate>
${items.join('\n')}
  </channel>
</rss>`

  setHeader(event, 'content-type', 'application/rss+xml; charset=UTF-8')
  setHeader(event, 'x-robots-tag', 'noindex')
  return xml
})
