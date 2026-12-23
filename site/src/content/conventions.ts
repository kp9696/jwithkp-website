/** Centralized editorial, CTA, and reading-time conventions for JwithKP Technology. */

export const CTA_LABELS = {
  discoveryCall: 'Book a free call',
  discoveryCallCompact: 'Book a free call',
  secondaryContact: 'Contact us',
  assessment: 'Request an IT assessment',
  estimator: 'Get a cost estimate',
  readArticle: 'Read article',
} as const

/** Phrases that must not appear in site copy (case-insensitive). Enforced by `src/lib/wording.test.mjs`. */
export const BANNED_PHRASES = [
  'synergy',
  'synergies',
  'cutting-edge',
  'best-in-class',
  'world-class',
  'state-of-the-art',
  'holistic',
  'turnkey',
  'one-stop',
  'game-changing',
  'unlock the power',
  'empower your',
] as const

/** Button and link labels that must not appear (exact case, as rendered text). */
export const BANNED_LABELS = [
  'Learn more', 'Learn More', 'Read more', 'Read More', 'Click here', 'Submit', 'Get started', 'Get Started',
  'Book a Call', 'Talk to us', 'Get in touch', 'Free consultation',
  'Request an IT Assessment', 'Request IT Assessment', 'Request an Assessment',
  'Get a Cost Estimate', 'Accept All', 'Necessary Only', 'Call Us',
] as const
