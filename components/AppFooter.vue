<script setup lang="ts">
const profiles = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/samgozman/' },
  { label: 'GitHub', href: 'https://github.com/samgozman' },
  { label: 'Telegram', href: 'https://t.me/samgozman' }
]
</script>

<template>
  <footer class="container mx-auto mt-12 max-w-6xl px-5 md:px-8">
    <div
      class="flex flex-col gap-8 border-t border-hairline py-10 text-[0.9375rem] sm:flex-row sm:items-end sm:justify-between"
    >
      <div>
        <p class="font-medium text-ink">Sam Gozman</p>
        <p class="text-muted">Engineering manager &amp; tech lead</p>
        <ul class="mt-4 flex flex-wrap gap-x-5 gap-y-2">
          <li v-for="p in profiles" :key="p.label">
            <a
              :href="p.href"
              target="_blank"
              :rel="externalLinkRel(p.href)"
              v-bind="profileClickEvent(p.href, 'footer')"
              class="inline-flex items-center gap-1.5 text-muted transition-colors hover:text-ink"
              ><Icon :name="linkIcon(p.href)" class="text-[1.1em]" aria-hidden="true" />{{
                p.label
              }}</a
            >
          </li>
        </ul>
      </div>
      <div class="sm:text-right">
        <p class="mb-2 font-medium text-ink">Follow new posts</p>
        <p class="text-muted">
          On
          <a
            href="https://www.linkedin.com/in/samgozman/"
            target="_blank"
            :rel="externalLinkRel('https://www.linkedin.com/in/samgozman/')"
            v-bind="profileClickEvent('https://www.linkedin.com/in/samgozman/', 'footer-follow')"
            class="text-link underline decoration-link/35 underline-offset-[3px] transition-colors hover:decoration-link"
            >LinkedIn</a
          >
          or by
          <a
            href="/feed.xml"
            class="text-link underline decoration-link/35 underline-offset-[3px] transition-colors hover:decoration-link"
            >RSS</a
          >
        </p>
      </div>
    </div>
  </footer>
</template>
