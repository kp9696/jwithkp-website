export interface NewsletterSubmission {
  email: string
  consent: boolean
  trap: string
  elapsedMs: number
}

export type NewsletterSubmitResult = { status: 'ok' } | { status: 'failed' }

export async function submitNewsletter(input: NewsletterSubmission): Promise<NewsletterSubmitResult> {
  try {
    const res = await fetch('/api/newsletter', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: input.email, consent: input.consent ? 'yes' : 'no', trap: input.trap, elapsedMs: input.elapsedMs }),
    })
    const data = (await res.json().catch(() => ({}))) as { ok?: boolean }
    return res.ok && data.ok ? { status: 'ok' } : { status: 'failed' }
  } catch {
    return { status: 'failed' }
  }
}
