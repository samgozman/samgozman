/**
 * The brand or service icon shown next to a link's label, picked from the URL (and the label,
 * for project links like "Website"). Icons sit beside text, never instead of it.
 */
export function linkIcon(href: string, label = ''): string {
  if (href.includes('linkedin.com')) return 'i-ion:logo-linkedin'
  if (href.includes('github.com')) return 'i-ion:logo-github'
  if (href.includes('t.me')) return 'i-tabler:brand-telegram'
  if (href.startsWith('mailto:')) return 'i-ion:mail-outline'
  if (href.includes('apps.apple.com')) return 'i-ion:logo-apple'
  if (href.endsWith('.xml') || /rss/i.test(label)) return 'i-tabler:rss'
  return 'i-ion:link-outline'
}
