<script setup lang="ts">
// Linked from App Store Connect: the URL must stay stable. English only.
definePageMeta({ layout: 'recurred' })

const supportEmail = 'recurred-app@gozman.space'
const description =
  'Get help with Recurred, the subscription tracker for iPhone, iPad and Mac. Questions, bug reports and feedback are welcome by email.'

useSeoMeta({
  ogUrl: `${useRuntimeConfig().public.baseUrl}${useRoute().path}`,
  title: 'Support | Recurred',
  ogTitle: 'Support | Recurred',
  twitterTitle: 'Support | Recurred',
  description,
  ogDescription: description,
  twitterDescription: description
})

defineOgImage('Recurred')

const faq = [
  {
    q: 'Is Recurred free?',
    a: 'Yes. It is a free download with no ads and no account, and there is no subscription required to track your subscriptions.'
  },
  {
    q: 'Does my data leave my device?',
    a: 'Your subscriptions stay on your device and, if you turn on sync, in your own iCloud. They are never sent to us. Searching the web for a company logo sends only the name you type, and you can turn that off in Settings → Data → Find Icons Online. The privacy policy has the details.'
  },
  {
    q: 'How do I sync between iPhone, iPad and Mac?',
    a: 'Turn on iCloud sync in Recurred’s Settings on each device, signed in to the same Apple Account. Sync uses your private iCloud.'
  },
  {
    q: 'How do I report a bug?',
    a: `Email ${supportEmail} with a short description of what happened and, if you can, a screenshot.`
  }
]
</script>

<template>
  <div class="flex flex-1 flex-col">
    <RecurredNavbar />
    <main class="mx-auto w-full max-w-2xl flex-1 px-5 pt-8 pb-20 md:pt-14">
      <h1 class="rc-display text-4xl leading-tight font-bold md:text-5xl">Recurred Support</h1>
      <p class="mt-5 text-lg leading-relaxed text-rc-muted">
        Questions, bug reports and feedback are all welcome. Write to
        <a
          class="font-medium whitespace-nowrap text-rc-accent hover:underline"
          :href="`mailto:${supportEmail}`"
          >{{ supportEmail }}</a
        >
        and you will get a reply from the developer.
      </p>
      <!-- The app speaks 24 languages, support only one: say so before anyone writes. -->
      <div
        class="mt-6 flex gap-3 rounded-2xl border border-rc-accent/30 bg-rc-deep/15 p-4 text-rc-text"
        role="note"
      >
        <Icon
          name="i-tabler:language"
          class="mt-0.5 shrink-0 text-xl text-rc-accent"
          aria-hidden="true"
        />
        <p class="leading-relaxed">
          <strong>Please write in English.</strong> Support replies are in English only, so a
          message in English gets the quickest and most accurate answer.
        </p>
      </div>

      <h2 class="mt-14 text-2xl font-bold tracking-tight">Common questions</h2>
      <dl class="mt-6 space-y-8">
        <div v-for="item in faq" :key="item.q">
          <dt class="text-lg font-semibold">{{ item.q }}</dt>
          <dd class="mt-1.5 leading-relaxed text-rc-muted">{{ item.a }}</dd>
        </div>
      </dl>

      <div class="mt-14 flex flex-wrap gap-x-6 gap-y-2 font-medium">
        <NuxtLink class="text-rc-accent hover:underline" to="/apps/recurred"
          >About Recurred</NuxtLink
        >
        <NuxtLink class="text-rc-accent hover:underline" to="/apps/recurred/privacy"
          >Privacy Policy</NuxtLink
        >
      </div>
    </main>
    <RecurredFooter />
  </div>
</template>
