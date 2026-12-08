// An ad's App Store Connect campaign from `?c=<token>`, read after mount (cached pages lack the query)
// and kept for the session so a feature page opened after the landing page still credits the ad.
const KEY = 'rc-campaign'
const TOKEN = /^[a-z0-9-]{1,40}$/ // App Store Connect caps a campaign token at 40 characters

export function useRecurredCampaign() {
  const campaign = ref<string>()
  onMounted(() => {
    const fromUrl = new URLSearchParams(window.location.search).get('c')?.toLowerCase()
    try {
      if (fromUrl && TOKEN.test(fromUrl)) sessionStorage.setItem(KEY, fromUrl)
      campaign.value = sessionStorage.getItem(KEY) ?? undefined
    } catch {
      // Storage can be blocked (private modes, embedded browsers): the link alone still counts.
      if (fromUrl && TOKEN.test(fromUrl)) campaign.value = fromUrl
    }
  })
  return campaign
}
