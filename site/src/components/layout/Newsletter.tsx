import { useRef, useState, type FormEvent } from 'react'
import { Button } from '@/components/ui/button'
import { submitNewsletter } from '@/lib/newsletter'
import { site } from '@/content/site'

export function Newsletter() {
  const [email, setEmail] = useState('')
  const [consent, setConsent] = useState(false)
  const [trap, setTrap] = useState('')
  const [state, setState] = useState<'idle' | 'sending' | 'ok' | 'error'>('idle')
  const loaded = useRef(Date.now())

  async function submit(e: FormEvent) {
    e.preventDefault()
    setState('sending')
    const result = await submitNewsletter({ email, consent, trap, elapsedMs: Date.now() - loaded.current })
    if (result.status === 'ok') {
      setEmail('')
      setConsent(false)
      setState('ok')
    } else {
      setState('error')
    }
  }

  return (
    <div>
      <h3 className="mb-2 text-xs font-semibold uppercase tracking-widest text-white">Newsletter signup</h3>
      <p className="mb-3 text-sm">Practical IT and security tips for founders and small teams, about once a month.</p>
      <form onSubmit={submit} className="grid gap-2" aria-label="Newsletter signup">
        <div className="flex flex-col gap-2 sm:flex-row">
          <input type="email" required placeholder="name@company.com" aria-label="Work email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className="min-h-[44px] w-full min-w-0 rounded-lg border border-white/20 bg-white/5 px-3 py-2 text-base text-white placeholder:text-slate-400 focus-visible:border-cyan2 sm:flex-1" />
          <Button type="submit" size="sm" disabled={state === 'sending'} className="w-full sm:w-auto">{state === 'sending' ? 'Subscribing…' : 'Subscribe'}</Button>
        </div>
        <div className="absolute -left-[9999px]" aria-hidden="true"><input tabIndex={-1} autoComplete="off" value={trap} onChange={(e) => setTrap(e.target.value)} /></div>
        <label className="flex min-h-[24px] items-start gap-2 py-1 text-[13px] leading-relaxed text-slate-300">
          <input type="checkbox" required checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-0.5 h-4 w-4 shrink-0 accent-brand" />
          <span>I agree to get the newsletter by email. I can unsubscribe at any time. Read the <a href="/privacy-policy" className="underline hover:text-white">privacy policy</a>.</span>
        </label>
        <p role="status" aria-live="polite" className={`text-sm ${state === 'error' ? 'text-red-300' : 'text-emerald-300'}`}>
          {state === 'ok' && 'Thanks, you are on the list. You will get the next issue by email, and you can unsubscribe at any time by writing to us.'}
          {state === 'error' && `Sorry, that did not go through. Try again, or email ${site.email} and we will add you.`}
        </p>
      </form>
    </div>
  )
}
