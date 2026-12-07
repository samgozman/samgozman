<script setup lang="ts">
// The site's other pages (profile, projects, blog index): same canvas and wordmark as the post
// card, with the portrait as the visual. Pages pass only `title`, as they always have, so og:image
// URLs that crawlers cached before this design still render the right page's card.
const props = withDefaults(defineProps<{ title?: string }>(), { title: 'Profile' })

const PAGES: Record<string, { heading: string; subtitle: string; label: string }> = {
  Profile: {
    heading: 'Sam Gozman',
    subtitle: 'Engineering manager & tech lead. I build fintech products in Go.',
    label: 'About'
  },
  Projects: {
    heading: 'Projects',
    subtitle: 'Recurred for iOS and macOS, plus the Go linters and developer tools I maintain.',
    label: 'Projects'
  },
  Blog: {
    heading: 'Blog',
    subtitle: 'Writing on Go, Temporal, PostgreSQL, fintech and AI in engineering teams.',
    label: 'Blog'
  }
}
const page = computed(
  () => PAGES[props.title] ?? { ...PAGES.Profile, heading: props.title, label: props.title }
)
</script>

<template>
  <div
    class="w-full h-full flex flex-col"
    style="
      background: #fbfaf8;
      color: #1c1917;
      font-family: 'Geist', sans-serif;
      padding: 60px 72px 56px;
    "
  >
    <div class="flex w-full items-center justify-between">
      <div
        style="
          font-family: 'Poppins', sans-serif;
          font-weight: 600;
          font-size: 34px;
          letter-spacing: -0.01em;
        "
      >
        gozman<span style="color: #f97316">.</span>
      </div>
      <div style="font-family: 'Geist Mono', monospace; font-size: 21px; color: #78716c">
        {{ page.label }}
      </div>
    </div>

    <div class="flex flex-1 items-center w-full">
      <img
        src="/img/sam-square.jpg"
        style="width: 168px; height: 168px; border-radius: 36px; margin-right: 48px"
      />
      <div class="flex flex-col">
        <div
          style="
            font-size: 84px;
            font-weight: 600;
            line-height: 1;
            letter-spacing: -0.035em;
            display: block;
          "
        >
          <span style="display: inline">{{ page.heading }}</span
          ><span style="display: inline; color: #f97316">.</span>
        </div>
        <div
          style="
            font-size: 28px;
            color: #57534e;
            margin-top: 18px;
            line-height: 1.35;
            max-width: 800px;
            text-wrap: balance;
          "
        >
          {{ page.subtitle }}
        </div>
      </div>
    </div>

    <div style="width: 100%; height: 2px; background: #e7e5e4; margin-bottom: 26px"></div>
    <div
      class="flex w-full justify-between"
      style="font-family: 'Geist Mono', monospace; font-size: 21px; color: #78716c"
    >
      <span style="color: #c2410c">gozman.space</span>
      <span>linkedin.com/in/samgozman</span>
    </div>
  </div>
</template>
