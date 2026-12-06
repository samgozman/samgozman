<script setup lang="ts">
import { type NuxtError, clearError } from 'nuxt/app'

const props = defineProps({
  error: Object as () => NuxtError
})

const isNotFound = computed(() => props.error?.statusCode === 404)

// An error under /apps/recurred renders in Recurred's own dark shell and colours (English only).
// Without an explicit layout, NuxtLayout would take the failed route's layout: the Recurred pages'
// dark shell with this page's light-theme text, which was near-invisible.
const route = useRoute()
const isRecurred = computed(() => route.path.startsWith('/apps/recurred'))

// TODO: send in sentry
if (!isNotFound.value) {
  console.error('Error page:', props.error)
}

useSeoMeta({
  title: isRecurred.value
    ? isNotFound.value
      ? 'Page not found | Recurred'
      : 'Something went wrong | Recurred'
    : isNotFound.value
      ? 'Page not found | Sam Gozman'
      : 'Something went wrong | Sam Gozman',
  robots: 'noindex, follow'
})

// clearError removes the error state and navigates in one step. Doing it
// manually (without clearing) would re-trigger the error page on the next route.
const goTo = (path: string) => clearError({ redirect: path })
</script>

<template>
  <NuxtLayout v-if="isRecurred" name="recurred">
    <div class="flex flex-1 flex-col">
      <RecurredNavbar />
      <main
        class="relative flex flex-1 flex-col items-center justify-center overflow-hidden px-5 py-20 text-center"
      >
        <div
          class="pointer-events-none absolute inset-x-0 top-0 h-[32rem] bg-[radial-gradient(50%_55%_at_50%_30%,rgb(100_85_224/0.35),transparent_70%)]"
          aria-hidden="true"
        ></div>
        <p class="rc-display relative text-8xl leading-none font-bold text-rc-accent md:text-9xl">
          {{ error?.statusCode ?? 404 }}
        </p>
        <h1 class="rc-display relative mt-5 text-3xl font-bold text-balance md:text-4xl">
          {{ isNotFound ? 'This page doesn’t exist.' : 'Something went wrong.' }}
        </h1>
        <p class="relative mt-4 max-w-md text-lg leading-relaxed text-pretty text-rc-muted">
          {{
            isNotFound
              ? 'The link may be old or mistyped. Everything about Recurred is one tap away.'
              : 'An unexpected error got in the way. Try again in a moment, or head back to Recurred.'
          }}
        </p>
        <div class="relative mt-8 flex flex-col gap-3 sm:flex-row">
          <button
            class="rounded-full bg-rc-deep px-6 py-3 font-semibold text-white transition hover:bg-rc-accent active:scale-[0.98]"
            @click="goTo('/apps/recurred')"
          >
            Go to Recurred
          </button>
          <button
            class="rounded-full border border-rc-line px-6 py-3 font-semibold text-rc-text transition hover:border-white/25 active:scale-[0.98]"
            @click="goTo('/apps/recurred/features')"
          >
            See all features
          </button>
        </div>
      </main>
      <RecurredFooter />
    </div>
  </NuxtLayout>

  <NuxtLayout v-else name="default">
    <div
      class="min-h-[60vh] flex flex-col items-center justify-center bg-canvas px-4 py-12 text-center font-geist text-body"
    >
      <h1
        class="font-geist text-8xl md:text-9xl font-semibold tracking-tighter text-brand leading-none tabular-nums"
      >
        {{ error?.statusCode ?? 404 }}
      </h1>

      <template v-if="isNotFound">
        <p class="mt-5 text-2xl md:text-3xl font-semibold tracking-tight text-ink text-balance">
          Well, this is awkward<span class="text-brand">.</span>
        </p>
        <p class="mt-3 max-w-md text-pretty">
          That page wandered off somewhere — a few older posts have been retired over the years.
          Good news: the blog is alive and well, with fresh writing.
        </p>
      </template>

      <template v-else>
        <p class="mt-5 text-2xl md:text-3xl font-semibold tracking-tight text-ink text-balance">
          {{ error?.statusMessage || 'Something went wrong' }}<span class="text-brand">.</span>
        </p>
        <p class="mt-3 max-w-md text-pretty">
          An unexpected error tripped us up. Try the blog or head back home.
        </p>
      </template>

      <div class="mt-8 flex flex-col sm:flex-row gap-3">
        <button type="button" class="err-btn err-btn--primary" @click="goTo('/blog')">
          Explore the blog <span aria-hidden="true">→</span>
        </button>
        <button type="button" class="err-btn err-btn--ghost" @click="goTo('/')">Back home</button>
      </div>
    </div>
  </NuxtLayout>
</template>

<style scoped>
@reference './assets/css/tailwind.css';

.err-btn {
  @apply inline-flex h-11 items-center justify-center gap-2 rounded-full px-5 font-medium transition;
  @apply focus-visible:outline-2 focus-visible:outline-brand focus-visible:outline-offset-2;
  @apply active:translate-y-px;
}
.err-btn--primary {
  @apply bg-ink text-white hover:bg-black;
}
.err-btn--ghost {
  @apply border border-hairline text-ink hover:border-ink/30;
}
</style>
