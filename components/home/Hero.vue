<script setup lang="ts">
const profiles = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/samgozman/' },
  { label: 'GitHub', href: 'https://github.com/samgozman' },
  { label: 'Telegram', href: 'https://t.me/samgozman' }
]
</script>

<template>
  <!-- Phones: one left axis, the portrait shrinks to an avatar beside the name. -->
  <div
    class="grid grid-cols-1 items-end pt-1 pb-12 md:grid-cols-[minmax(0,1fr)_280px] md:gap-10 md:pt-10 md:pb-[88px] lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-[72px]"
  >
    <div class="text-[17px] leading-[1.65]">
      <div class="mb-[22px] flex items-center gap-3.5 md:mb-[30px]">
        <img
          src="/img/sam-square.jpg"
          width="800"
          height="800"
          alt=""
          class="size-14 flex-none rounded-[14px] object-cover md:hidden"
        />
        <p class="m-0 font-geist-mono text-[13px] leading-[1.45] font-medium text-muted">
          <span class="block font-geist text-[15px] leading-[1.3] font-semibold text-ink">
            Sam Gozman
          </span>
          <!-- Each role stays whole, with its separator, so a wrap never starts a line with "·". -->
          <span class="whitespace-nowrap">Engineering manager ·</span>{{ ' '
          }}<span class="whitespace-nowrap">tech lead ·</span>{{ ' '
          }}<span class="whitespace-nowrap">backend engineer</span>
        </p>
      </div>

      <ElementsHeaderMax
        size="hero"
        value="I build fintech products, and the teams that ship them."
        class="md:mb-7"
      />

      <p class="mb-7 max-w-[36em] text-[17.5px] leading-[1.6] text-pretty md:mb-9 md:text-xl">
        I lead engineering for the savings side of a digital bank with millions of users. I work out
        what to build with the business, design how it works, hire the people, and still write a
        fair share of the code. Mostly Go, plus TypeScript, Rust and Swift.
      </p>

      <div class="flex flex-wrap items-center gap-[18px] text-[15px] md:gap-[26px]">
        <a
          href="#contact"
          class="home-pill hero-cta"
          v-bind="clickEvent('contact-jump', { placement: 'hero' })"
        >
          Get in touch <span aria-hidden="true" class="arrow">→</span>
        </a>
        <ul class="m-0 flex list-none gap-5 p-0">
          <li v-for="profile in profiles" :key="profile.label">
            <a
              :href="profile.href"
              target="_blank"
              :rel="externalLinkRel(profile.href)"
              v-bind="profileClickEvent(profile.href, 'hero')"
              class="inline-flex items-center gap-1.5 rounded-sm text-muted no-underline transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-link"
            >
              <Icon :name="linkIcon(profile.href)" class="text-[1.15em]" aria-hidden="true" />
              {{ profile.label }}
            </a>
          </li>
        </ul>
      </div>
    </div>

    <figure class="m-0 hidden md:block">
      <img
        src="/img/sam.jpg"
        width="800"
        height="1000"
        alt="Portrait of Sam Gozman"
        class="block aspect-[4/5] w-full rounded-lg object-cover"
      />
    </figure>
  </div>
</template>

<style scoped>
@reference '../../assets/css/tailwind.css';

.home-pill {
  @apply inline-flex h-10 shrink-0 items-center gap-2 rounded-full bg-ink px-[1.125rem] text-[0.90625rem] font-medium text-white no-underline transition hover:bg-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-link active:translate-y-px motion-reduce:transition-none;
}
.home-pill .arrow {
  @apply transition-transform duration-200 motion-reduce:transition-none;
}
.home-pill:hover .arrow {
  @apply translate-x-0.5;
}
/* Phones already have Get in touch in the pinned header; a second one right below it is noise. */
@media (max-width: 639px) {
  .hero-cta {
    display: none;
  }
}
</style>
