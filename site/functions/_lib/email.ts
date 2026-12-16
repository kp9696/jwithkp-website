import type { Env } from './types'
import { SERVICE_LABELS, type EnquiryInput } from './validate.ts'

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

interface Mail { to: string; subject: string; text: string; html: string; replyTo?: string }

/** Sends through Resend. Never throws: a mail problem must not lose or delay an enquiry that is already saved. */
export async function sendMail(env: Env, mail: Mail): Promise<boolean> {
  if (!env.RESEND_API_KEY) return false
  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from: env.FROM_EMAIL ?? 'JwithKP Technology <enquiries@jwithkp.com>', to: [mail.to], subject: mail.subject, text: mail.text, html: mail.html, reply_to: mail.replyTo }),
    })
    return res.ok
  } catch {
    return false
  }
}

export function acknowledgement(env: Env, e: EnquiryInput, reference: string): Mail {
  const service = SERVICE_LABELS[e.service] ?? e.service
  const siteOrigin = (env.SITE_ORIGIN ?? 'https://www.jwithkp.com').replace(/\/+$/, '')
  const logoUrl = `${siteOrigin}/images/jk-mark.webp`

  const text = `Hello ${e.name},\n\nThank you for contacting JwithKP Technology.\n\nYour reference: ${reference}\nService: ${service}\n\nOur team will review your enquiry and the information you've shared. We'll get back to you to discuss your requirements and the best way forward.\n\nIf you have any additional information, reply to this email.\n\nJwithKP Technology\nTechnology That Builds Your Business.\nhttps://www.jwithkp.com`

  const html = `<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="font-family:Arial,sans-serif;color:#172B4D;max-width:560px;"><tr><td style="padding:20px 0;"><h2 style="margin:0 0 20px;color:#0B1428;font-size:21px;">Thank you, ${esc(e.name)}.</h2><p style="margin:0 0 20px;line-height:1.6;">Thank you for contacting JwithKP Technology.</p><table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="background:#f1f5f9;border-radius:8px;"><tr><td style="padding:14px 16px;line-height:1.7;"><strong>Reference:</strong> ${esc(reference)}<br><strong>Service:</strong> ${esc(service)}</td></tr></table><p style="margin:24px 0 14px;line-height:1.6;">Our team will review your enquiry and the information you've shared. We'll get back to you to discuss your requirements and the best way forward.</p><p style="margin:0 0 24px;line-height:1.6;">If you have any additional information, reply to this email.</p><table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr><td valign="middle" style="padding-right:10px;"><img src="${esc(logoUrl)}" alt="JwithKP Technology" height="36" style="display:block;height:36px;width:auto;border:0;"></td><td valign="middle" style="font-size:14px;font-weight:bold;color:#172B4D;">JwithKP Technology</td></tr></table><p style="margin:8px 0 4px;font-size:13px;color:#64748b;">Technology That Builds Your Business.</p><p style="margin:0;font-size:13px;"><a href="https://www.jwithkp.com" style="color:#2563eb;text-decoration:underline;">www.jwithkp.com</a></p></td></tr></table>`

  return { to: e.email, subject: `We received your enquiry (${reference})`, text, html }
}

export function newsletterConfirmation(env: Env, email: string): Mail {
  const siteOrigin = (env.SITE_ORIGIN ?? 'https://www.jwithkp.com').replace(/\/+$/, '')
  const logoUrl = `${siteOrigin}/images/jk-mark.webp`
  const unsubEmail = env.NOTIFY_EMAIL ?? 'info@jwithkp.com'

  const text = `Hello,\n\nYou are subscribed to the JwithKP Technology newsletter.\n\nYou will receive practical IT and security tips for founders and small teams, about once a month.\n\nTo unsubscribe at any time, reply to this email or write to ${unsubEmail}.\n\nJwithKP Technology\nTechnology That Builds Your Business.\nhttps://www.jwithkp.com`

  const html = `<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="font-family:Arial,sans-serif;color:#172B4D;max-width:560px;"><tr><td style="padding:20px 0;"><h2 style="margin:0 0 20px;color:#0B1428;font-size:21px;">You are subscribed.</h2><p style="margin:0 0 20px;line-height:1.6;">You will receive practical IT and security tips for founders and small teams, about once a month.</p><p style="margin:0 0 24px;line-height:1.6;">To unsubscribe at any time, reply to this email or write to <a href="mailto:${esc(unsubEmail)}" style="color:#2563eb;">${esc(unsubEmail)}</a>.</p><table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr><td valign="middle" style="padding-right:10px;"><img src="${esc(logoUrl)}" alt="JwithKP Technology" height="36" style="display:block;height:36px;width:auto;border:0;"></td><td valign="middle" style="font-size:14px;font-weight:bold;color:#172B4D;">JwithKP Technology</td></tr></table><p style="margin:8px 0 4px;font-size:13px;color:#64748b;">Technology That Builds Your Business.</p><p style="margin:0;font-size:13px;"><a href="https://www.jwithkp.com" style="color:#2563eb;text-decoration:underline;">www.jwithkp.com</a></p></td></tr></table>`

  return { to: email, subject: 'You are subscribed to the JwithKP newsletter', text, html }
}

export function salesNotice(env: Env, e: EnquiryInput, reference: string): Mail {
  const service = SERVICE_LABELS[e.service] ?? e.service
  const admin = `${env.SITE_ORIGIN ?? 'https://www.jwithkp.com'}/admin`
  const rows: [string, string][] = [['Reference', reference], ['Name', e.name], ['Company', e.company || '-'], ['Email', e.email], ['Phone', e.phone || '-'], ['Service', service], ['Budget', e.budget || '-'], ['Page', e.sourcePage || '-']]
  const text = `New enquiry ${reference}\n\n${rows.map(([k, v]) => `${k}: ${v}`).join('\n')}\n\nMessage:\n${e.message}\n\nOpen the dashboard: ${admin}`
  const html = `<div style="font-family:Arial,sans-serif;max-width:600px;color:#172B4D"><h2 style="color:#0B1428">New enquiry ${esc(reference)}</h2><table style="border-collapse:collapse;width:100%">${rows.map(([k, v]) => `<tr><td style="padding:6px 10px;border:1px solid #e2e8f0;background:#f8fafc;width:120px"><strong>${esc(k)}</strong></td><td style="padding:6px 10px;border:1px solid #e2e8f0">${esc(v)}</td></tr>`).join('')}</table><h3>Message</h3><p style="white-space:pre-wrap">${esc(e.message)}</p><p><a href="${admin}">Open the dashboard</a></p></div>`
  return { to: env.NOTIFY_EMAIL ?? 'info@jwithkp.com', subject: `New enquiry: ${service} (${reference})`, text, html, replyTo: e.email }
}
