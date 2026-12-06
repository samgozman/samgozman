/**
 * Umami custom events. The tracker script only loads in production (nuxt.config.ts), so in dev,
 * and for visitors who block it, every call here is a no-op.
 *
 * Events in use:
 * - linkedin-click   { placement, post? }   any LinkedIn link; placement says which one
 * - email-click      { placement }
 * - profile-click    { network, placement } GitHub and Telegram links
 * - follow-card-view { post }               the post-end LinkedIn card came into view
 * - post-read        { post, minutes }      the reader reached the end of a post
 * - game-start | game-round | game-complete | game-replay   the review game on the homepage
 */

export type EventData = Record<string, string | number | boolean>

declare global {
  interface Window {
    umami?: { track: (event: string, data?: EventData) => void }
  }
}

/** Send an event from code (game progress, reading, views). */
export function trackEvent(name: string, data?: EventData) {
  if (import.meta.server) return
  window.umami?.track(name, data)
}

/**
 * Attributes for a link or button, so Umami records the click itself, including clicks on
 * links that open a new tab or leave the site: `<a v-bind="clickEvent('email-click', { placement: 'hero' })">`.
 */
export function clickEvent(name: string, data: Record<string, string> = {}) {
  const attrs: Record<string, string> = { 'data-umami-event': name }
  for (const [key, value] of Object.entries(data)) attrs[`data-umami-event-${key}`] = value
  return attrs
}

/** The tracked event for a link to one of Sam's profiles, by URL. */
export function profileClickEvent(href: string, placement: string, post?: string) {
  if (href.includes('linkedin.com')) {
    return clickEvent('linkedin-click', post ? { placement, post } : { placement })
  }
  if (href.startsWith('mailto:')) return clickEvent('email-click', { placement })
  const network = href.includes('github.com')
    ? 'github'
    : href.includes('t.me')
      ? 'telegram'
      : 'other'
  return clickEvent('profile-click', { network, placement })
}
