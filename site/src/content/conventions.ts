/** Centralized editorial, CTA, and reading-time conventions for JwithKP Technology. */

export const CTA_LABELS = {
  discoveryCall: 'Book a free call',
  discoveryCallCompact: 'Book a free call',
  secondaryContact: 'Contact us',
  assessment: 'Request an IT Assessment',
  estimator: 'Get a Cost Estimate',
  readArticle: 'Read article',
} as const

export const BRAND_CONVENTIONS = {
  name: 'JwithKP Technology',
  short: 'JwithKP',
  microsoftProduct: 'Microsoft 365',
  audiencePrimary: 'startups and growing businesses',
  audienceShort: 'SMBs',
} as const

export const WORDS_PER_MINUTE = 200

/** Calculate reading time from prose only (excluding code blocks and tables). */
export function calculateReadingTime(html: string, wpm = WORDS_PER_MINUTE): number {
  const prose = html
    .replace(/<pre[\s\S]*?<\/pre>/gi, ' ')
    .replace(/<code[\s\S]*?<\/code>/gi, ' ')
    .replace(/<table[\s\S]*?<\/table>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
  const words = prose ? prose.split(/\s+/).length : 0
  return Math.max(1, Math.ceil(words / wpm))
}
