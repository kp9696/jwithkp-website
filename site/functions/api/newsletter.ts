import type { Ctx } from '../_lib/types'
import { fail, hashIp, json, readJson, sameOrigin, withinLimit } from '../_lib/http'
import { newsletterConfirmation, sendMail } from '../_lib/email'

function isValidEmail(s: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s)
}

export const onRequestPost = async (ctx: Ctx) => {
  const { request, env } = ctx
  if (!sameOrigin(request)) return fail(403, 'Request not allowed.')
  const raw = await readJson<Record<string, unknown>>(request)
  if (!raw) return fail(400, 'Invalid request.')

  // Bot traps: filled honeypot or implausibly fast submit → silent success
  const elapsed = Number(raw.elapsedMs)
  if ((typeof raw.trap === 'string' && raw.trap !== '') || (Number.isFinite(elapsed) && elapsed < 2500)) return json({ ok: true })

  const email = typeof raw.email === 'string' ? raw.email.trim().toLowerCase() : ''
  const consent = raw.consent === 'yes' || raw.consent === true
  if (!isValidEmail(email)) return fail(400, 'Please enter a valid email address.')
  if (!consent) return fail(400, 'Please tick the consent checkbox.')

  if (!env.IP_SALT) {
    console.error('Newsletter subscription unavailable: IP_SALT is not configured')
    return fail(503, 'The newsletter service is temporarily unavailable.')
  }

  const ipHash = await hashIp(request, env)
  if (!(await withinLimit(env.DB, `nl:${ipHash}`, 3, 3600))) return fail(429, 'Too many requests. Please try again later.')

  try {
    await env.DB.prepare(
      `INSERT INTO newsletter_subscriptions (email, subscribed_at, ip_hash) VALUES (?1, ?2, ?3)`,
    )
      .bind(email, Math.floor(Date.now() / 1000), ipHash)
      .run()
  } catch (err) {
    if (!String(err).includes('UNIQUE')) throw err
    // Already subscribed — return ok silently (don't reveal whether email exists)
  }

  ctx.waitUntil(sendMail(env, newsletterConfirmation(env, email)))
  return json({ ok: true })
}
