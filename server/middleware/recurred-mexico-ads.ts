// The Mexico Meta ads (c=meta-mx-*) were published pointing at the Spain page. Editing a live ad's
// link sends it back to review and restarts delivery, so the site moves those visitors instead.
const MEXICO_AD = /^meta-mx-/

export default defineEventHandler((event) => {
  const [path, search = ''] = event.path.split('?')
  if (path !== '/apps/recurred/es') return
  const campaign = new URLSearchParams(search).get('c')?.toLowerCase()
  if (!campaign || !MEXICO_AD.test(campaign)) return
  return sendRedirect(event, `/apps/recurred/es-mx?${search}`, 302)
})
