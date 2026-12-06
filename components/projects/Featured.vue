<script setup lang="ts">
// The Recurred card at the top of the projects page: the one product, not a tool.
const appStoreLink =
  'https://apps.apple.com/app/apple-store/id6783705092?pt=129042193&ct=website&mt=8'
</script>

<template>
  <section
    aria-labelledby="recurred-title"
    class="grid gap-8 rounded-xl border border-hairline bg-white p-7 md:grid-cols-[minmax(0,1fr)_150px]"
  >
    <div>
      <p class="font-geist-mono text-[0.8125rem] leading-normal text-muted">
        <span class="whitespace-nowrap">My own product ·</span>{{ ' '
        }}<span class="whitespace-nowrap">iOS &amp; macOS ·</span>{{ ' '
        }}<span class="whitespace-nowrap">2025 – now</span>
      </p>
      <h2 id="recurred-title" class="mt-1 mb-2 text-2xl font-semibold tracking-[-0.02em] text-ink">
        Recurred
      </h2>
      <p class="mb-4">
        A tracker for subscriptions and recurring bills that I designed and built on my own,
        natively in Swift, in 24 languages. It is free, with no ads and no account, and your data
        stays on the device and syncs through iCloud. The only backend is a small service that
        provides exchange rates.
      </p>
      <ul class="flex flex-wrap items-center gap-x-6 gap-y-2 text-[0.9375rem]">
        <li>
          <NuxtLink to="/apps/recurred" class="card-link">
            See Recurred <span aria-hidden="true">→</span>
          </NuxtLink>
        </li>
        <li>
          <a
            :href="appStoreLink"
            target="_blank"
            :rel="externalLinkRel(appStoreLink)"
            class="card-link inline-flex items-center gap-1"
          >
            <Icon name="i-ion:logo-apple" class="text-[1.1em]" aria-hidden="true" />
            App Store<span class="sr-only"> (opens in a new tab)</span>
          </a>
        </li>
      </ul>
    </div>
    <img
      src="/img/recurred/l10n/en/iphone-home.webp"
      alt="Recurred on an iPhone: the home screen with upcoming charges and the subscription list"
      width="745"
      height="1568"
      loading="lazy"
      decoding="async"
      class="hidden h-auto w-[110px] self-center justify-self-end md:block"
    />
  </section>
</template>

<style scoped>
@reference '../../assets/css/tailwind.css';

.card-link {
  @apply rounded-sm font-medium text-link underline decoration-link/35 decoration-1 underline-offset-[3px] transition-colors hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-link;
}
</style>
