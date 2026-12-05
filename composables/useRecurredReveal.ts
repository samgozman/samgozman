import type { Ref } from 'vue'

// Fades sections in as they scroll into view: marks [data-reveal] elements under `root` visible,
// once. The hiding CSS (main.css) only applies under .rc-reveal-ready, which this adds after it
// can observe, so without JS (or with reduced motion) everything is simply there.
export function useRecurredReveal(root: Ref<HTMLElement | undefined>) {
  let observer: IntersectionObserver | undefined
  onMounted(() => {
    const el = root.value
    if (!el || !('IntersectionObserver' in window)) return
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.classList.add('is-visible')
          observer?.unobserve(entry.target)
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 }
    )
    el.querySelectorAll('[data-reveal]').forEach((node) => observer!.observe(node))
    el.classList.add('rc-reveal-ready')
  })
  onBeforeUnmount(() => observer?.disconnect())
}
