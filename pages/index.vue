<script setup lang="ts">
const title = 'Sam Gozman | Engineering Manager & Tech Lead'
const description =
  'Sam Gozman is an engineering manager and tech lead who builds fintech products in Go, and the teams that ship them: savings, deposits and foreign-currency accounts at a digital bank.'

useSeoMeta({
  ogUrl: `${useRuntimeConfig().public.baseUrl}${useRoute().path}`,
  title,
  ogTitle: title,
  twitterTitle: title,
  description,
  ogDescription: description,
  twitterDescription: description,
  twitterImageAlt: title,
  ogType: 'profile',
  profileFirstName: 'Sam',
  profileLastName: 'Gozman',
  profileUsername: 'samgozman'
})

defineOgImage('Default', {
  title: 'Profile'
})

const linkedIn = 'https://www.linkedin.com/in/samgozman/'
const telegram = 'https://t.me/samgozman'

const principles = [
  {
    title: 'Money risk first',
    text: "The first question is what happens to a customer's money when this fails. Then the simplest design that makes the bad case impossible."
  },
  {
    title: 'Evidence before action',
    text: 'Dashboards and SQL before "let\'s add a log and wait". Put a number on the claim, then decide.'
  },
  {
    title: 'Fix the class, not the bug',
    text: 'When a team keeps making the same mistake, I write the linter or the rule, so nobody has to remember.'
  },
  {
    title: 'Be the glue',
    text: 'Product, engineering, support and marketing all ship the result. My job is making sure the pieces meet.'
  }
]

const tooling = [
  {
    title: 'Mine your sessions for linters',
    to: '/blog/mine-your-sessions-for-linters',
    blurb:
      'How I find the corrections I keep repeating to agents and turn them into checks that run in CI.',
    kind: 'essay · 10 min'
  },
  {
    title: 'temporalcheck-lint',
    to: 'https://github.com/samgozman/temporalcheck-lint',
    blurb:
      'A golangci-lint plugin with 17 analyzers that catch Temporal Go SDK misuse at lint time, not as panics in production.',
    kind: 'open source'
  },
  {
    title: 'refetch',
    to: 'https://github.com/samgozman/refetch',
    blurb: "A Claude Code plugin I wrote so agents can read the pages WebFetch can't.",
    kind: 'open source'
  },
  {
    title: 'Context engineering for Claude Code',
    to: '/blog/context-engineering-for-claude-code-improving-token-efficiency',
    blurb: 'Where token cost really comes from in agentic coding, and what I let tools cut.',
    kind: 'essay · 12 min'
  }
]

const writing = [
  {
    title: 'A code review checklist for code that moves money',
    to: '/blog/a-code-review-checklist-for-code-that-moves-money',
    blurb:
      'Twelve questions for pull requests on money paths, and the Go and Postgres bugs that pass review without them.',
    kind: 'Dec 2026'
  },
  {
    title: 'Temporal workflows in Golang: the 3 things that bite in production',
    to: '/blog/temporal-workflows-in-golang-the-three-things-that-bite-in-production',
    blurb:
      'Panicking workers, broken replay determinism, and event history that quietly eats memory.',
    kind: 'Jul 2026'
  },
  {
    title: 'Buying high and selling low: the pattern I found in bank flows',
    to: '/blog/buying-high-and-selling-low-the-pattern-i-found-in-bank-flows',
    blurb:
      'Prospect theory in real dollar inflows and outflows, and the boring rule that beats it.',
    kind: 'Jul 2026'
  },
  {
    title: 'Shrinking Redis cache with msgp and zstd in Golang',
    to: '/blog/shrinking-redis-cache-with-msgp-and-zstd-in-golang',
    blurb: "Four serialization approaches benchmarked, and why the obvious winner wasn't.",
    kind: 'Apr 2026'
  }
]

const tools = [
  {
    name: 'temporalcheck-lint',
    text: 'Catches Temporal SDK misuse at lint time instead of as panics in production.'
  },
  { name: 'refetch', text: 'Gives Claude Code a way through 403s, challenges and JS-only pages.' },
  { name: 'maxcomments-lint', text: 'Keeps comment density in check in Go code.' },
  { name: 'github-statcrab', text: 'GitHub profile stats as SVG, written in Rust.' }
].map((tool) => ({ ...tool, href: `https://github.com/samgozman/${tool.name}` }))

interface CareerStep {
  years: string
  role: string
}
interface CareerRow {
  years: string
  role?: string
  detail: string
  // Roles held at the same company, newest first; drawn as one ladder.
  steps?: CareerStep[]
}

const career: CareerRow[] = [
  {
    years: '2024 – now',
    detail: 'Digital bank · savings products · Go, Temporal, AWS',
    steps: [
      { years: '2025 – now', role: 'Engineering manager & tech lead' },
      { years: '2024 – 2025', role: 'Senior backend engineer' }
    ]
  },
  {
    years: '2021 – 2024',
    role: 'Backend developer',
    detail: 'Investment crowdlending platform · Node.js, Go, Kafka'
  },
  {
    years: '2016 – 2021',
    role: 'Web development',
    detail: 'Writing code professionally since 2016, and for fun since I was 12.'
  }
]

const topics = [
  'Go in fintech',
  'Temporal in production',
  'Hiring engineers',
  "AI in a team's workflow"
]
</script>

<template>
  <div>
    <HomeHero />

    <HomeSectionRow label="now">
      <h2 class="home-h2">One role, three hats</h2>
      <ul class="mb-[18px] flex list-none flex-wrap gap-2 p-0">
        <li
          v-for="role in ['Engineering manager', 'Tech lead', 'Senior backend engineer']"
          :key="role"
          class="rounded-md border border-hairline bg-white px-2.5 py-2 font-geist-mono text-[13px] leading-none font-medium text-ink"
        >
          {{ role }}
        </li>
      </ul>
      <p class="mb-3.5">
        I own the savings products of a digital bank end to end: savings and foreign-currency
        accounts, deposit products and referral programs. I set priorities with product and
        business, make the technical calls through architecture reviews and decision records, run a
        cross-platform team across Go, Android and iOS, and review and write the code on the paths
        where money moves.
      </p>
      <ul class="dash-list">
        <li>Close to a hundred interviews for mid-level, senior and manager roles</li>
        <li>Moved legacy services to Go, Temporal and event-driven AWS</li>
        <li>Made AI part of how the team works, not a side experiment</li>
      </ul>
    </HomeSectionRow>

    <HomeSectionRow label="how I work">
      <h2 class="home-h2">What people come to me for</h2>
      <div class="mt-1.5 grid grid-cols-1 gap-7 md:grid-cols-2 md:gap-x-12">
        <div v-for="p in principles" :key="p.title">
          <h3 class="mb-1.5 text-[17px] leading-[1.35] font-semibold tracking-[-0.01em] text-ink">
            {{ p.title }}
          </h3>
          <p class="m-0 text-base/[1.65]">{{ p.text }}</p>
        </div>
      </div>
    </HomeSectionRow>

    <HomeSectionRow id="review-game" label="try it">
      <h2 class="home-h2">Would you catch it in review?</h2>
      <p class="mb-3.5">
        Four bugs I look for on the paths where money moves. Click the line you'd flag. The rest of
        my list is in
        <NuxtLink
          to="/blog/a-code-review-checklist-for-code-that-moves-money"
          class="inline-link"
          v-bind="clickEvent('checklist-click', { placement: 'game' })"
          >the full checklist</NuxtLink
        >.
      </p>
      <HomeReviewGame />
    </HomeSectionRow>

    <HomeSectionRow label="tooling & AI">
      <h2 class="home-h2">Tooling &amp; AI as team infrastructure</h2>
      <p class="mb-3.5">
        On my team, tooling is how good habits scale: linters that make a class of bug impossible,
        repo-level instructions that every engineer's AI agent inherits, skills and scheduled
        routines for the routine work, and read-only rules for investigating production.
      </p>
      <HomeLinkList :items="tooling" />
    </HomeSectionRow>

    <HomeSectionRow label="writing">
      <h2 class="home-h2">Selected writing</h2>
      <HomeLinkList :items="writing" />
      <NuxtLink to="/blog" class="more-link">All writing →</NuxtLink>
    </HomeSectionRow>

    <HomeSectionRow label="projects">
      <h2 class="sr-only">Projects</h2>
      <div
        class="mb-[26px] grid grid-cols-1 gap-8 rounded-[10px] border border-hairline bg-white p-[22px] lg:grid-cols-[minmax(0,1fr)_220px] md:p-7"
      >
        <div>
          <span class="font-geist-mono text-[13px] leading-normal text-muted">
            My own product · iOS &amp; macOS
          </span>
          <h3 class="mt-0 mb-2 text-2xl font-semibold tracking-[-0.02em] text-ink">Recurred</h3>
          <p class="mb-3 text-base/[1.65]">
            A subscription tracker I designed, built and shipped on my own, natively in Swift, in 24
            languages. No ads, no account; data stays on the device.
          </p>
          <NuxtLink to="/apps/recurred" class="inline-link">See Recurred →</NuxtLink>
        </div>
        <img
          src="/img/recurred/l10n/en/iphone-home.webp"
          width="745"
          height="1568"
          loading="lazy"
          alt="Recurred's home screen on an iPhone"
          class="hidden h-[230px] w-auto self-center justify-self-end lg:block"
        />
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 md:gap-x-10">
        <div v-for="tool in tools" :key="tool.name" class="border-t border-hairline py-3.5">
          <a
            :href="tool.href"
            target="_blank"
            :rel="externalLinkRel(tool.href)"
            class="rounded-sm font-semibold text-ink no-underline transition-colors hover:text-link focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-link"
          >
            {{ tool.name }}
          </a>
          <p class="mt-0.5 mb-0 text-[15px]">{{ tool.text }}</p>
        </div>
      </div>
      <NuxtLink to="/projects" class="more-link">All projects →</NuxtLink>
    </HomeSectionRow>

    <HomeSectionRow label="career">
      <h2 class="sr-only">Career</h2>
      <ul class="m-0 list-none p-0">
        <li
          v-for="row in career"
          :key="row.years"
          class="grid grid-cols-1 gap-0.5 border-b border-hairline py-3.5 last:border-b-0 md:grid-cols-[120px_minmax(0,1fr)] md:gap-6"
        >
          <span class="font-geist-mono text-sm leading-[1.7] text-muted tabular-nums">
            {{ row.years }}
          </span>
          <div v-if="row.steps">
            <ol class="ladder">
              <li v-for="(step, i) in row.steps" :key="step.role" class="ladder-step">
                <b class="font-semibold" :class="i === 0 ? 'text-ink' : 'text-body'">{{
                  step.role
                }}</b
                >{{ ' ' }}
                <span
                  class="block font-geist-mono text-[13px] leading-6 whitespace-nowrap text-muted tabular-nums sm:inline"
                >
                  {{ step.years }}
                </span>
              </li>
            </ol>
            <span class="mt-1 block text-[15.5px]">{{ row.detail }}</span>
          </div>
          <div v-else>
            <b class="font-semibold text-ink">{{ row.role }}</b>
            <span class="block text-[15.5px]">{{ row.detail }}</span>
          </div>
        </li>
      </ul>
      <a :href="linkedIn" target="_blank" :rel="externalLinkRel(linkedIn)" class="more-link">
        Full history on LinkedIn →
      </a>
    </HomeSectionRow>

    <section
      id="contact"
      class="mt-10 mb-0 grid grid-cols-1 items-end gap-10 rounded-[14px] bg-ink px-6 py-8 text-[17px] leading-[1.65] text-[#e7e5e4] md:grid-cols-[minmax(0,1fr)_auto] md:p-14"
    >
      <div>
        <h2 class="contact-h2">Ask me how it's done<span class="text-brand">.</span></h2>
        <p class="m-0 max-w-[34em] text-[#d6d3d1]">
          I'm happy to talk shop with engineers and leaders: architecture questions, hiring, or how
          a team actually adopts AI.
        </p>
        <ul class="mt-[22px] flex list-none flex-wrap gap-2 p-0">
          <li
            v-for="topic in topics"
            :key="topic"
            class="rounded-md border border-white/16 px-[11px] py-2 font-geist-mono text-[13px] leading-none"
          >
            {{ topic }}
          </li>
        </ul>
      </div>
      <div>
        <a
          href="mailto:sam@gozman.space"
          class="mail-pill"
          v-bind="profileClickEvent('mailto:sam@gozman.space', 'contact')"
        >
          sam@gozman.space <span aria-hidden="true" class="arrow">→</span>
        </a>
        <p class="mt-3.5 mb-0 text-sm md:text-right">
          or
          <a
            :href="linkedIn"
            target="_blank"
            :rel="externalLinkRel(linkedIn)"
            class="contact-alt"
            v-bind="profileClickEvent(linkedIn, 'contact')"
            ><Icon
              :name="linkIcon(linkedIn)"
              class="mr-1 align-[-0.15em]"
              aria-hidden="true"
            />LinkedIn</a
          >
          ·
          <a
            :href="telegram"
            target="_blank"
            :rel="externalLinkRel(telegram)"
            class="contact-alt"
            v-bind="profileClickEvent(telegram, 'contact')"
            ><Icon
              :name="linkIcon(telegram)"
              class="mr-1 align-[-0.15em]"
              aria-hidden="true"
            />Telegram</a
          >
        </p>
      </div>
    </section>
  </div>
</template>

<style scoped>
@reference '../assets/css/tailwind.css';

.home-h2 {
  @apply mt-0 mb-4 text-[28px] leading-[1.2] font-semibold tracking-[-0.02em] text-balance text-ink;
}

.contact-h2 {
  @apply mt-0 mb-3.5 text-[34px] leading-[1.2] font-semibold tracking-[-0.02em] text-balance text-white;
}

.dash-list {
  @apply mt-[18px] mb-0 list-none p-0;
}
.dash-list li {
  @apply relative mb-2 pl-[22px];
}
.dash-list li::before {
  content: '';
  @apply absolute top-[0.8em] left-0.5 h-px w-2 bg-muted;
}

.inline-link,
.more-link {
  @apply rounded-sm text-link underline decoration-[rgb(194_65_12/0.35)] decoration-1 underline-offset-[3px] transition-colors hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-link;
}
.more-link {
  @apply mt-[18px] inline-block text-[15px];
}

/* Roles at one company as a ladder: the current one has a filled orange dot, earlier ones
   a hollow dot, joined by a line so the rows read as one path rather than separate jobs. */
.ladder {
  @apply m-0 list-none p-0;
}
.ladder-step {
  @apply relative pl-6;
}
.ladder-step + .ladder-step {
  @apply mt-1.5;
}
.ladder-step::before {
  content: '';
  @apply absolute top-[10px] left-0 size-[9px] rounded-full border-2 border-[#d6d3d1] bg-canvas;
}
.ladder-step:first-child::before {
  @apply border-brand bg-brand;
}
.ladder-step:not(:last-child)::after {
  content: '';
  @apply absolute top-[19px] -bottom-[16px] left-[4px] w-px bg-[#d6d3d1];
}

.mail-pill {
  @apply inline-flex h-12 items-center gap-2 rounded-full bg-brand px-6 text-[15.5px] font-medium text-ink no-underline transition hover:bg-[#ea580c] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white active:translate-y-px motion-reduce:transition-none;
}
.mail-pill .arrow {
  @apply transition-transform duration-200 motion-reduce:transition-none;
}
.mail-pill:hover .arrow {
  @apply translate-x-0.5;
}

.contact-alt {
  @apply rounded-sm text-[#d6d3d1] underline decoration-white/30 underline-offset-[3px] transition-colors hover:text-white hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand;
}
</style>
