// Which first screen a visitor saw, for the ad-landing test (server/middleware/recurred-ad-landing.ts):
// `app` on /start pages, `page` everywhere else. Sent with every App Store tap.
export function useRecurredAdArm() {
  const route = useRoute()
  return computed(() => (/\/start(\/|$)/.test(route.path) ? 'app' : 'page'))
}
