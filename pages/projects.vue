<script setup lang="ts">
const description =
  'Recurred, a native iOS and macOS app, plus the Go linters, Claude Code plugin and developer tools Sam Gozman builds and maintains.'

useSeoMeta({
  ogUrl: `${useRuntimeConfig().public.baseUrl}${useRoute().path}`,
  ogType: 'website',
  title: 'Projects | Sam Gozman',
  ogTitle: 'Projects | Sam Gozman',
  twitterTitle: 'Projects | Sam Gozman',
  description,
  ogDescription: description,
  twitterDescription: description,
  twitterImageAlt: 'Projects | Sam Gozman'
})
useSchemaOrg([
  defineWebPage({ '@type': ['CollectionPage'] }),
  defineBreadcrumb({
    itemListElement: [
      { name: 'Home', item: '/' },
      { name: 'Projects', item: '/projects' }
    ]
  })
])

defineOgImage('Default', { title: 'Projects' })

const gh = (repo: string) => `https://github.com/${repo}`
</script>

<template>
  <div class="pb-16 md:pb-24">
    <ElementsHeaderMax value="Projects." />

    <p class="max-w-[46rem] text-lg md:text-xl">
      These are the products and tools I build alongside my day job. Recurred is closed source, so
      for it and the rest alike, each entry says what the thing does and why it exists.
    </p>

    <div class="mt-10 max-w-[46rem] md:mt-12">
      <ProjectsFeatured />

      <section aria-labelledby="tools-title" class="mt-14">
        <h2 id="tools-title" class="section-title">Tools</h2>

        <ProjectsRow
          when="2026"
          title="refetch"
          :links="[{ label: 'GitHub', href: gh('samgozman/refetch') }]"
        >
          A Claude Code plugin for the pages WebFetch can't read: 403 and 429 responses, "Just a
          moment..." challenges, JavaScript-only pages and timeouts. Hooks catch the failed read and
          hand it to refetch in the same turn, which fetches the page with a Chrome TLS fingerprint
          and falls back to headless Chrome.
        </ProjectsRow>
        <ProjectsRow
          when="2026"
          title="moneycheck-lint"
          :links="[{ label: 'GitHub', href: gh('samgozman/moneycheck-lint') }]"
        >
          A golangci-lint plugin that catches money handled as binary floats: decimals built from
          float arithmetic, floats taken out of a decimal and used in maths, and amounts multiplied
          by 100 and cut to an integer. Each of these compiles and can be a cent off.
        </ProjectsRow>
        <ProjectsRow
          when="2026"
          title="temporalcheck-lint"
          :links="[{ label: 'GitHub', href: gh('samgozman/temporalcheck-lint') }]"
        >
          A golangci-lint plugin that catches Temporal Go SDK misuse at lint time: type mismatches
          and calls that would panic at runtime. It bundles 17 analyzers in one plugin, so these
          checks run before the code reaches a worker.
        </ProjectsRow>
        <ProjectsRow
          when="2026"
          title="maxcomments-lint"
          :links="[{ label: 'GitHub', href: gh('samgozman/maxcomments-lint') }]"
        >
          A golangci-lint plugin that limits comment density per function and file, with fixed caps
          or a comment-to-code ratio. It counts comments rather than judging their style, which
          keeps the comment bloat of AI-written code out of a Go codebase.
        </ProjectsRow>
        <ProjectsRow
          when="2025"
          title="github-statcrab"
          :links="[{ label: 'GitHub', href: gh('samgozman/github-statcrab') }]"
        >
          A Rust server that renders GitHub profile statistics as SVG cards for README files and
          personal sites. A side project I built for fun.
        </ProjectsRow>
        <ProjectsRow
          when="2024 – 2026"
          title="go-bloggy (archived)"
          :links="[
            { label: 'Backend', href: gh('samgozman/go-bloggy') },
            { label: 'Frontend', href: gh('samgozman/samgozman') }
          ]"
        >
          The Go API this blog ran on from 2024 to 2026: posts, an admin editor and an email
          newsletter. Retired when the posts moved into the site's repo as plain Markdown.
        </ProjectsRow>
      </section>

      <section aria-labelledby="earlier-title" class="mt-14">
        <h2 id="earlier-title" class="section-title">Earlier</h2>
        <p class="-mt-2 mb-4 font-geist-mono text-[0.8125rem] text-muted">2021–2024</p>

        <ProjectsRow
          when="2023–2024"
          title="FinThread"
          :links="[
            { label: 'GitHub', href: gh('samgozman/fin-thread') },
            { label: 'Telegram', href: 'https://t.me/finthread' }
          ]"
        >
          A news bot for a public Telegram channel. It collects financial news from dozens of
          sources, uses AI to pick out the relevant items and shorten them, and posts the result.
          Built as a proof of concept in Go with PostgreSQL.
        </ProjectsRow>
        <ProjectsRow
          when="2023"
          title="RVP"
          :links="[{ label: 'GitHub', href: gh('samgozman/rvp') }]"
        >
          A Rust CLI that parses values from static web pages. Each site gets its own config, and
          the results come out as a table or as JSON.
        </ProjectsRow>
        <ProjectsRow
          when="2021–2023"
          title="Short-Fork"
          :links="[
            { label: 'GitHub', href: gh('samgozman/short-fork') },
            { label: 'Website', href: 'https://short-fork.extr.app/' }
          ]"
        >
          A stock data viewer that puts financial data, multiples, insider selling, debt and short
          volume from several sources on one page, with a few public npm packages for fetching the
          data. I rebuilt it in 2023 with NestJS, Vue and Redis.
        </ProjectsRow>
        <ProjectsRow
          when="2022–2023"
          title="Validity.Red"
          :links="[{ label: 'GitHub', href: gh('samgozman/validity.red') }]"
        >
          A free web service that tracked the expiry dates of documents such as passports, insurance
          and vaccinations, and synced them to your calendar. Written in Go, TypeScript, Vue and
          Rust over gRPC; discontinued in 2026.
        </ProjectsRow>
        <ProjectsRow
          when="2021–2022"
          title="TightShorts"
          :links="[
            { label: 'Backend', href: gh('samgozman/finra-short-api') },
            { label: 'Frontend', href: gh('samgozman/tightshorts') }
          ]"
        >
          A daily short-volume screener for US stocks built on FINRA data, in TypeScript, NestJS and
          Go with MongoDB. Discontinued in 2026, when the FINRA data became too hard to parse
          reliably.
        </ProjectsRow>
        <ProjectsRow
          when="2021"
          title="TradingView scripts"
          :links="[
            {
              label: 'Website',
              href: 'https://www.tradingview.com/u/samgozman/#published-scripts'
            }
          ]"
        >
          Oscillators and chart indicators written in Pine Script and published on TradingView,
          where they gathered a small following.
        </ProjectsRow>
      </section>
    </div>
  </div>
</template>

<style scoped>
@reference '../assets/css/tailwind.css';

.section-title {
  @apply mb-4 text-[1.75rem] leading-[1.2] font-semibold tracking-[-0.02em] text-balance text-ink;
}
</style>
