import { parseYAML } from 'confbox'

/**
 * Blog posts live as Markdown files in /posts, bundled into the server as Nitro server assets
 * (see `nitro.serverAssets` in nuxt.config.ts), so the site needs no database or API at runtime.
 *
 * Each file starts with YAML frontmatter:
 *
 *   ---
 *   title: "Post title"
 *   description: "One or two sentences for the list, search and social cards."
 *   keywords: ["golang", "temporal"]
 *   createdAt: "2026-07-03T13:37:29Z"
 *   updatedAt: "2026-07-03T15:16:13Z"   # bump this when you edit the post
 *   ---
 *
 * The slug is the file name. Keep timestamps quoted so they stay strings.
 */

export interface PostMeta {
  slug: string
  title: string
  description: string
  keywords: string[]
  createdAt: string
  updatedAt: string
  /** Estimated reading time in seconds, same formula as go-bloggy. */
  readingTime: number
  wordCount: number
}

export interface Post extends PostMeta {
  /** The Markdown body, without the frontmatter. */
  content: string
}

// go-bloggy's AvgWordsPerMinute. Words are whitespace-separated tokens, like Go's strings.Fields,
// and the seconds are truncated the way Go's time.Duration(float64) conversion does.
const WORDS_PER_MINUTE = 250

const FRONTMATTER = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/

export function countWords(markdown: string): number {
  return markdown.split(/\s+/).filter(Boolean).length
}

export function readingTimeSeconds(words: number): number {
  return Math.trunc((words / WORDS_PER_MINUTE) * 60)
}

export function parsePost(slug: string, raw: string): Post {
  const match = raw.match(FRONTMATTER)
  if (!match) throw new Error(`posts/${slug}.md has no frontmatter`)
  let fm: Record<string, unknown>
  try {
    fm = parseYAML<Record<string, unknown>>(match[1]!)
  } catch (e) {
    throw new Error(`posts/${slug}.md: invalid frontmatter: ${(e as Error).message}`)
  }
  const content = raw.slice(match[0].length)
  const str = (key: string) => {
    const v = fm[key]
    if (typeof v !== 'string' || !v) throw new Error(`posts/${slug}.md: "${key}" must be a string`)
    return v
  }
  const date = (key: string) => {
    const value = str(key)
    if (Number.isNaN(Date.parse(value))) throw new Error(`posts/${slug}.md: "${key}" is not a date`)
    return new Date(value).toISOString()
  }
  if (fm.keywords !== undefined && !Array.isArray(fm.keywords)) {
    throw new Error(`posts/${slug}.md: "keywords" must be a list`)
  }
  const words = countWords(content)
  return {
    slug,
    title: str('title'),
    description: str('description'),
    keywords: Array.isArray(fm.keywords) ? fm.keywords.map(String) : [],
    createdAt: date('createdAt'),
    updatedAt: date('updatedAt'),
    readingTime: readingTimeSeconds(words),
    wordCount: words,
    content
  }
}

let cache: Promise<Post[]> | undefined

/** Every post, newest first. Read once per server process. */
export function getPosts(): Promise<Post[]> {
  cache ??= (async () => {
    const storage = useStorage('assets:posts')
    const keys = (await storage.getKeys()).filter((k) => k.endsWith('.md'))
    const posts = await Promise.all(
      keys.map(async (key) => {
        const raw = await storage.getItem<string>(key)
        return parsePost(key.replace(/\.md$/, ''), String(raw))
      })
    )
    return posts.sort((a, b) => b.createdAt.localeCompare(a.createdAt))
  })().catch((e) => {
    // Don't cache a failure; the next request tries again.
    cache = undefined
    throw e
  })
  return cache
}

export async function getPost(slug: string): Promise<Post | undefined> {
  return (await getPosts()).find((p) => p.slug === slug)
}

export function toMeta({ content: _content, ...meta }: Post): PostMeta {
  return meta
}
