<script setup lang="ts">
const experience = calculateAge(new Date('2016-07-01'))
const age = calculateAge(new Date('1997-06-01'))

useSeoMeta({
  ogUrl: `${useRuntimeConfig().public.baseUrl}${useRoute().path}`,
  title: 'Sam Gozman | Engineering Manager & Tech Lead',
  ogTitle: 'Sam Gozman | Engineering Manager & Tech Lead',
  twitterTitle: 'Sam Gozman | Engineering Manager & Tech Lead',
  description:
    'Sam Gozman is an Engineering Manager and Tech Lead who builds fintech products in Go, and the teams behind them: savings, deposits and investing.',
  ogDescription:
    'Sam Gozman is an Engineering Manager and Tech Lead who builds fintech products in Go, and the teams behind them: savings, deposits and investing.',
  twitterDescription:
    'Sam Gozman is an Engineering Manager and Tech Lead who builds fintech products in Go, and the teams behind them: savings, deposits and investing.',
  twitterImageAlt: 'Sam Gozman | Engineering Manager & Tech Lead',
  ogType: 'profile',
  profileFirstName: 'Sam',
  profileLastName: 'Gozman',
  profileUsername: 'samgozman'
})

defineOgImage('Default', {
  title: 'Profile'
})
</script>

<template>
  <ElementsArticleProse class="md:max-w-[100ch]">
    <!-- Mobile: profile header with a prominent portrait. The full portrait
         column below is desktop-only. -->
    <div class="not-prose mb-6 flex items-center gap-5 md:hidden">
      <img
        class="w-[44%] shrink-0 aspect-[3/4] rounded-2xl object-cover object-[center_22%] shadow-lift"
        src="/img/me.jpg"
        alt="Portrait of Sam Gozman"
      />
      <div class="flex min-w-0 flex-col gap-3">
        <div class="leading-tight">
          <p class="text-lg text-base-content/60">👋 Hi, I am</p>
          <p class="font-poppins text-2xl font-semibold">Sam Gozman</p>
        </div>
        <ul class="flex flex-wrap gap-2 text-2xl text-primary">
          <li>
            <a
              href="https://github.com/samgozman"
              target="_blank"
              rel="nofollow noopener noreferrer"
              title="GitHub"
              class="inline-flex p-1.5"
            >
              <Icon name="i-ion:logo-github" />
            </a>
          </li>
          <li>
            <a
              href="https://www.linkedin.com/in/samgozman/"
              target="_blank"
              rel="nofollow noopener noreferrer"
              title="LinkedIn"
              class="inline-flex p-1.5"
            >
              <Icon name="i-ion:logo-linkedin" />
            </a>
          </li>
          <li>
            <a
              href="https://t.me/samgozman"
              target="_blank"
              rel="nofollow noopener noreferrer"
              title="Telegram"
              class="inline-flex p-1.5"
            >
              <Icon name="i-tabler:brand-telegram" />
            </a>
          </li>
          <li>
            <a href="mailto:sam@gozman.space" title="Mail to me: sam@gozman.space" class="inline-flex p-1.5">
              <Icon name="i-ion:mail-outline" />
            </a>
          </li>
        </ul>
      </div>
    </div>

    <div class="flex flex-col md:flex-row">
      <img
        class="not-prose hidden rounded-xl md:mr-8 md:block md:max-h-[24rem] lg:max-h-[34rem]"
        src="/img/me.jpg"
        alt="Portrait of Sam Gozman"
      />

      <div class="grow">
        <div class="badge badge-outline badge-lg mb-2 hidden md:inline-flex">
          Hi, I am Sam Gozman! 👋
        </div>
        <ElementsHeaderMax
          value="Engineering Manager & Tech Lead."
          size="hero"
          class="text-left"
        />
        <p>
          I'm a senior backend engineer who builds fintech products and the teams behind them. Right
          now I lead engineering for the savings side of a digital bank with millions of users:
          savings and foreign currency accounts, deposits and referrals. I work out what to build
          with the business, design it, write a fair share of the code and run the team.
        </p>
        <p>
          I started coding at <strong>12</strong>, making game mods and then my first website, and
          have been doing it professionally since 2016, so <strong>{{ experience }}+ years</strong>
          now. I'm {{ age }}, and fintech is still where I like to be: savings, stocks and investing.
        </p>
        <p>
          These days it's mostly Go, plus TypeScript and some Rust, on top of PostgreSQL, Redis,
          Temporal, AWS, Docker and Linux. Outside client work I build
          <NuxtLink class="link link-hover" to="/apps/recurred">Recurred</NuxtLink> and maintain a few
          open-source tools.
        </p>
        <div class="grow hidden md:flex justify-center items-center">
          <ul class="not-prose menu menu-horizontal rounded-box">
            <li>
              <a
                href="https://github.com/samgozman"
                target="_blank"
                rel="nofollow noopener noreferrer"
                title="GitHub"
              >
                <Icon name="i-ion:logo-github" class="text-4xl" />
              </a>
            </li>
            <li>
              <a
                href="https://www.linkedin.com/in/samgozman/"
                target="_blank"
                rel="nofollow noopener noreferrer"
                title="LinkedIn"
              >
                <Icon name="i-ion:logo-linkedin" class="text-4xl" />
              </a>
            </li>
            <li>
              <a
                href="https://t.me/samgozman"
                target="_blank"
                rel="nofollow noopener noreferrer"
                title="Telegram"
              >
                <Icon name="i-tabler:brand-telegram" class="text-4xl" />
              </a>
            </li>
            <li>
              <a href="mailto:sam@gozman.space" title="Mail to me: sam@gozman.space">
                <Icon name="i-ion:mail-outline" class="text-4xl" />
              </a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </ElementsArticleProse>
</template>
