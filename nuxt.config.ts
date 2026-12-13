// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from '@tailwindcss/vite'
import { recurredSitemapEntries } from './utils/recurred/sitemap'

// Captured once per `nuxt build`, so every redeploy advances the lastmod of
// static pages (whose content only changes when the code is rebuilt).
const buildTime = new Date().toISOString()

export default defineNuxtConfig({
  hooks: {
    // Fail the build, not the live site, when a post's frontmatter is broken.
    'build:before': async () => {
      const { readdirSync, readFileSync } = await import('node:fs')
      const { parsePost } = await import('./server/utils/posts')
      for (const file of readdirSync('posts').filter((f) => f.endsWith('.md'))) {
        parsePost(file.slice(0, -3), readFileSync(`posts/${file}`, 'utf8'))
      }
    }
  },
  compatibilityDate: '2026-04-03',
  site: {
    url: 'https://gozman.space',
    name: 'Sam Gozman',
    description:
      'Sam Gozman — engineering manager and tech lead building fintech products in Go. Writing on backend engineering, Temporal, Go performance and AI in engineering teams.',
    defaultLocale: 'en',
    // Canonicalize the trailing-slash variant (/blog/ -> /blog) so Google
    // does not treat them as duplicate URLs. Also drives the auto rel=canonical.
    trailingSlash: false
  },
  nitro: {
    preset: 'bun',
    // Blog posts are Markdown files in /posts, bundled with the server (see server/utils/posts.ts).
    serverAssets: [{ baseName: 'posts', dir: '../posts' }],
    externals: {
      inline: ['vue']
    },
    compressPublicAssets: {
      gzip: true,
      brotli: true
    },
    // Use in-memory driver for payload cache to avoid ENOTDIR conflict
    // when both /blog and /blog/** routes are cached on the filesystem
    // (FS driver can't have "blog" as both a file and a directory)
    storage: {
      'cache:nuxt:payload': {
        driver: 'lru-cache'
      }
    }
  },
  ssr: true,
  // Two sitemaps under /sitemap_index.xml: the site and blog, and the Recurred subsite (its
  // landing, features hub and feature pages in 24 languages). Split so Search Console reports the
  // app's ~260 localized pages apart from the blog, as a deliberate section of the domain.
  sitemap: {
    sitemaps: {
      pages: {
        exclude: ['/apps/recurred/**'],
        sources: ['/api/__sitemap__/urls'],
        // Static pages: their lastmod tracks the build. /blog and blog posts are
        // supplied by the source endpoint above so their lastmod can follow content.
        urls: () => [
          { loc: '/', changefreq: 'weekly', priority: 1, lastmod: buildTime },
          { loc: '/projects', changefreq: 'monthly', priority: 0.8, lastmod: buildTime }
        ]
      },
      recurred: {
        includeAppSources: false,
        include: ['/apps/recurred', '/apps/recurred/**'],
        // Every language with hreflang alternates and a content date instead of the build
        // time (see utils/recurred/sitemap.ts).
        urls: () => [
          ...recurredSitemapEntries(),
          {
            loc: '/apps/recurred/support',
            changefreq: 'yearly',
            priority: 0.4,
            lastmod: '2026-12-05'
          },
          {
            loc: '/apps/recurred/privacy',
            changefreq: 'yearly',
            priority: 0.4,
            lastmod: '2026-12-05'
          }
        ]
      }
    }
  },
  routeRules: {
    // Note: 'prerender' option is currently causing problems OgImage in docker container
    // TODO: Use 'prerender' option when fixed. isr is a good alternative for now to cache pages on demand
    '/': { isr: true },
    '/projects': { isr: true },
    // Recurred app pages (App Store Connect links to /support and /privacy)
    '/apps/recurred': { isr: true },
    '/apps/recurred/**': { isr: true },
    // The ad-landing test's /start pages: only reachable from the ads, kept out of search.
    '/apps/recurred/*/start': { isr: true, robots: false },
    '/apps/recurred/*/start/**': { isr: true, robots: false },
    // English is the bare /apps/recurred; the language list never links /en.
    '/apps/recurred/en': { redirect: { to: '/apps/recurred', statusCode: 301 } },
    // The email newsletter and the admin editor are gone; old links land somewhere useful.
    '/subscription': { redirect: { to: '/blog', statusCode: 301 } },
    '/subscription/**': { redirect: { to: '/blog', statusCode: 301 } },
    '/admin/**': { redirect: { to: '/', statusCode: 301 } },
    // Blog index (page 1); deeper pages live at /blog/page/N — both matched
    // by /blog/** below. Path-based paging keeps each page's cache distinct.
    '/blog': { swr: true },
    // Post pages and /blog/page/N, generated on demand and cached per path.
    '/blog/**': { swr: true },
    '/feed.xml': { swr: 3600 },
    '/llms-full.txt': { swr: 3600 }
  },
  devtools: { enabled: true },
  devServer: {
    port: 5555
  },
  modules: ['@nuxt/fonts', '@nuxt/icon', '@nuxtjs/seo', '@nuxt/content'],
  // Tailwind v4 is wired through its dedicated Vite plugin (see `vite.plugins`)
  // instead of the @nuxtjs/tailwindcss module, which only supports v3. The CSS
  // entry below carries the `@import "tailwindcss"` + daisyUI plugin directives.
  css: ['~/assets/css/tailwind.css'],
  // og:image URLs are signed. The signing secret comes from NUXT_OG_IMAGE_SECRET
  // at runtime (set it in Coolify). Without it the module generates a random
  // secret per build, and every deploy invalidates the og:image URLs crawlers
  // have cached. server/middleware/og-image-stale-signature.ts redirects such
  // stale URLs to the page's current og:image.
  ogImage: {},
  // Posts are parsed on the server; on client-side navigation MarkdownView parses in the browser
  // and highlights code through this API route.
  mdc: {
    highlight: {
      noApiRoute: false
    }
  },
  vite: {
    plugins: [tailwindcss()],
    optimizeDeps: {
      include: [
        'debug', // CJS
        '@vue/devtools-core',
        '@vue/devtools-kit',
        '@unhead/schema-org/vue'
      ]
    }
  },
  content: {
    build: {
      markdown: {
        highlight: {
          theme: 'github-dark',
          langs: [
            'go',
            'js',
            'ts',
            'json',
            'rust',
            'md',
            'html',
            'bash',
            'shell',
            'proto',
            'yaml',
            'toml',
            'dockerfile',
            'terraform',
            'sql',
            'vue',
            'c',
            'cpp',
            'make',
            'makefile',
            'python',
            'swift'
          ]
        }
      }
    },
    renderer: {
      anchorLinks: true,
      alias: {
        h1: 'ProseH1',
        h2: 'ProseH2',
        h3: 'ProseH3'
      }
    }
  },
  vue: {
    compilerOptions: {
      // Note: ignore ionicons
      isCustomElement: (tag) => tag.startsWith('ion-')
    }
  },
  fonts: {
    assets: {
      prefix: '/_fonts'
    },
    families: [
      {
        name: 'Poppins',
        provider: 'google',
        global: true,
        weights: ['300', '400', '500', '600', '700', '800', '900'],
        display: 'swap',
        styles: ['normal']
      },
      // The main site's type: Geist for text and headings, Geist Mono for labels and dates.
      // Poppins stays for the `gozman.` wordmark, the OG images and the Recurred pages.
      {
        name: 'Geist',
        provider: 'google',
        global: true,
        weights: ['400', '500', '600', '700'],
        display: 'swap',
        styles: ['normal']
      },
      {
        name: 'Geist Mono',
        provider: 'google',
        global: true,
        weights: ['400', '500'],
        display: 'swap',
        styles: ['normal']
      }
    ]
  },
  app: {
    head: {
      meta: [
        { charset: 'utf-8' },
        { name: 'author', content: 'Sam Gozman' },
        {
          name: 'viewport',
          content: 'width=device-width, initial-scale=1'
        },
        // Keyed (like apple-touch-icon below) so layouts/recurred.vue can
        // swap in its own values instead of relying on unhead's name dedupe.
        { key: 'theme-color', name: 'theme-color', content: '#fbfaf8' },
        {
          key: 'theme-color-light',
          name: 'theme-color',
          content: '#fbfaf8',
          media: '(prefers-color-scheme: light)'
        },
        {
          key: 'theme-color-dark',
          name: 'theme-color',
          content: '#fbfaf8',
          media: '(prefers-color-scheme: dark)'
        },
        { property: 'og:locale', content: 'en_US' },
        { key: 'og-site-name', property: 'og:site_name', content: 'Sam Gozman' },
        { property: 'og:logo', content: 'https://gozman.space/apple-touch-icon.png' }
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        // Keyed so layouts/recurred.vue can swap in the app's touch icon
        // instead of rendering a second, competing one.
        {
          key: 'apple-touch-icon',
          rel: 'apple-touch-icon',
          sizes: '180x180',
          href: '/apple-touch-icon.png?v=1'
        },
        { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32x32.png?v=1' },
        { rel: 'icon', type: 'image/png', sizes: '16x16', href: '/favicon-16x16.png?v=1' },
        {
          rel: 'alternate',
          type: 'application/rss+xml',
          title: 'Sam Gozman — Dev Blog',
          href: '/feed.xml'
        }
      ],
      script:
        process.env.NODE_ENV === 'production'
          ? [
              {
                async: true,
                src: 'https://umami.host.extr.app/script.js',
                'data-website-id': 'aa340c87-a780-4076-9b07-563f34742edf'
              }
            ]
          : [],
      bodyAttrs: {
        class: 'bg-canvas'
      },
      htmlAttrs: {
        lang: 'en'
      }
    }
  },
  runtimeConfig: {
    // Can be exposed to the client
    public: {
      baseUrl: 'https://gozman.space',
      buildTime
    }
  }
})
