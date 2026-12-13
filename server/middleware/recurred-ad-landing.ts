// Meta ad visitors (c=meta-<country>-<ad>) on a language's landing page: half stay, half go to the
// /start version, whose first screen shows the app as the ad did. Done here, not in the ads, so the
// live ads keep their links (an edit sends an ad back to review and restarts its delivery).
// Umami tells the halves apart by path and by the `arm` on each App Store tap.
const LANDING = /^\/apps\/recurred\/([a-z-]+)$/
const META_AD = /^meta-([a-z]{2})-([a-z0-9-]+)$/

export default defineEventHandler((event) => {
  const [path = '', search = ''] = event.path.split('?')
  const page = path.match(LANDING)
  if (!page) return
  const ad = new URLSearchParams(search).get('c')?.toLowerCase().match(META_AD)
  if (!ad) return
  // The Mexico ads were published pointing at the Spain page.
  const slug = page[1] === 'es' && ad[1] === 'mx' ? 'es-mx' : page[1]!
  const toStart = Math.random() < 0.5
  if (!toStart && slug === page[1]) return
  // The calendar and widget ads open on the same screen; the rest on the home screen.
  const screen = ad[2] === 'calendar' || ad[2] === 'widget' ? `/${ad[2]}` : ''
  const target = toStart ? `/apps/recurred/${slug}/start${screen}` : `/apps/recurred/${slug}`
  return sendRedirect(event, `${target}?${search}`, 302)
})
