import { useEffect, useRef, useState, type FormEvent } from 'react'
import { ArrowDown, CheckCircle2, Server, Network, ShieldCheck, Mail, HardDrive, Cloud } from 'lucide-react'
import { Layout } from '@/components/layout/Layout'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Turnstile } from '@/components/Turnstile'
import { submitEnquiry, validate, type EnquiryErrors, type EnquiryInput } from '@/lib/enquiry'
import { pushEvent } from '@/lib/analytics'
import { site } from '@/content/site'

const assessmentAreas = [
  'Overall IT Environment',
  'IT Infrastructure & Servers',
  'Network & Firewall',
  'Microsoft 365 & Email',
  'Cloud Infrastructure',
  'Backup & Disaster Recovery',
  'Cybersecurity & Security Monitoring',
]

const coverageItems = [
  { icon: Server, title: 'Infrastructure & Servers', text: 'Server health, OS versions, patch status, documentation and admin access.' },
  { icon: Network, title: 'Network & Firewall', text: 'Firewall configuration, network segmentation, VPN setup and device inventory.' },
  { icon: ShieldCheck, title: 'Security Posture', text: 'Endpoint protection, access controls, MFA enforcement and security monitoring.' },
  { icon: Mail, title: 'Microsoft 365', text: 'Tenant setup, security baseline, user management, MFA and admin practices.' },
  { icon: HardDrive, title: 'Backup & Recovery', text: 'Backup coverage, restore testing, recovery documentation and DR readiness.' },
  { icon: Cloud, title: 'Cloud Environment', text: 'Cloud resource inventory, security configuration, cost visibility and documentation.' },
]

const empty: EnquiryInput = { name: '', company: '', email: '', phone: '', service: 'it-assessment', budget: '', message: '', website: '', startedAt: 0 }
const field = 'mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-base text-navy placeholder:text-slate-400 focus-visible:border-brand focus-visible:outline-2 focus-visible:outline-brand'

function Field({ id, label, error, optional, children }: { id: string; label: string; error?: string; optional?: boolean; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-semibold text-navy">
        {label} {optional && <span className="font-normal text-slate-500">(optional)</span>}
      </label>
      {children}
      {error && <p id={`${id}-error`} role="alert" className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
  )
}

export default function Assessment() {
  const [data, setData] = useState<EnquiryInput>(empty)
  const [area, setArea] = useState('')
  const [errors, setErrors] = useState<EnquiryErrors>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle')
  const [reference, setReference] = useState('')
  const [serverMessage, setServerMessage] = useState('')
  const [token, setToken] = useState('')
  const started = useRef(0)
  const tracked = useRef(false)

  useEffect(() => { started.current = Date.now() }, [])

  const set = (k: keyof EnquiryInput) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setData((d) => ({ ...d, [k]: e.target.value }))

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    const areaPrefix = area ? `Assessment focus: ${area}\n\n` : ''
    const payload: EnquiryInput = { ...data, service: 'it-assessment', message: areaPrefix + data.message, startedAt: started.current }
    const errs = validate(payload)
    setErrors(errs)
    if (Object.keys(errs).length) return
    setStatus('sending')
    setServerMessage('')
    const r = await submitEnquiry(payload, token)
    if (r.status === 'ok') {
      setReference(r.reference ?? '')
      setStatus('sent')
      if (!tracked.current) {
        tracked.current = true
        pushEvent({ event: 'it_assessment_submitted', form_type: 'assessment', page_path: window.location.pathname, submission_status: 'success' })
      }
    } else if (r.status === 'invalid') {
      if (r.fields) setErrors(r.fields)
      setServerMessage(r.message)
      setStatus('idle')
    } else setStatus('failed')
  }

  const err = (k: keyof EnquiryErrors) => (errors[k] ? { 'aria-invalid': true, 'aria-describedby': `${k}-error` } : {})

  return (
    <Layout>
      {/* Hero */}
      <section className="bg-navy bg-[radial-gradient(ellipse_at_top_right,rgba(37,99,235,0.35),transparent_55%)] py-16 sm:py-20">
        <div className="container max-w-3xl">
          <span className="eyebrow eyebrow-dark">IT Infrastructure Assessment</span>
          <h1 className="text-4xl text-white sm:text-5xl">
            Understand Your IT Infrastructure{' '}
            <span className="text-cyan2">Before It Becomes a Business Problem.</span>
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-300">
            We review your IT environment and give you a practical written summary of what is working, what is a risk and what to prioritize — so you have a clear picture before spending on fixes.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <a href="#request">Request an Assessment <ArrowDown className="h-4 w-4" aria-hidden="true" /></a>
            </Button>
          </div>
          <p className="mt-4 text-sm text-slate-400">Subject to availability · Scope and format confirmed before work begins</p>
        </div>
      </section>

      {/* What we assess */}
      <section className="section bg-slate-50">
        <div className="container">
          <div className="mx-auto mb-10 max-w-3xl text-center">
            <span className="eyebrow">What we review</span>
            <h2 className="h2">Six areas covered in the assessment</h2>
            <p className="lead mt-4">
              The assessment gives you a written overview across the areas below, with prioritized recommendations. The scope is confirmed with you before any work begins.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {coverageItems.map((item) => (
              <Card key={item.title}>
                <CardContent className="flex gap-4">
                  <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand">
                    <item.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-semibold text-navy">{item.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">{item.text}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* What you get */}
      <section className="section bg-white">
        <div className="container">
          <div className="mx-auto max-w-3xl">
            <h2 className="h2 text-center">What you receive</h2>
            <div className="mt-8 grid gap-5 sm:grid-cols-3">
              {[
                { n: '01', title: 'Written summary', text: 'A plain-language document listing what is in place, what is missing and what is a risk.' },
                { n: '02', title: 'Prioritized list', text: 'Recommended actions ordered by impact, so you know what to fix first without wasting budget.' },
                { n: '03', title: 'Next steps', text: 'A clear starting point for planning further work, whether with JwithKP or another provider.' },
              ].map((item) => (
                <div key={item.n} className="rounded-2xl border border-slate-200 bg-slate-50/50 p-6 text-center">
                  <span className="mb-3 inline-block text-3xl font-bold text-brand/30">{item.n}</span>
                  <h3 className="mb-2 font-semibold text-navy">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-slate-600">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Request form */}
      <section className="section bg-slate-50" id="request">
        <div className="container">
          <div className="mx-auto max-w-2xl">
            <div className="mb-8 text-center">
              <span className="eyebrow">Request</span>
              <h2 className="h2">Request an IT Assessment</h2>
              <p className="lead mt-3">Tell us about your business and what you want reviewed. We will confirm scope and format before beginning.</p>
            </div>

            <Card>
              <CardContent className="p-6 sm:p-8">
                {status === 'sent' ? (
                  <div role="status" className="py-10 text-center">
                    <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" aria-hidden="true" />
                    <h2 className="mt-4 text-2xl">Thank you for your enquiry.</h2>
                    {reference && <p className="mt-3 inline-block rounded-lg bg-slate-100 px-4 py-2 text-sm font-semibold text-navy">Your reference: {reference}</p>}
                    <p className="lead mt-3">Your assessment request has been received. We will review your requirements and reply within 24 business hours.</p>
                  </div>
                ) : (
                  <form onSubmit={onSubmit} noValidate aria-label="IT Assessment request form" className="grid gap-5">
                    <div className="grid gap-5 sm:grid-cols-2">
                      <Field id="name" label="Full name" error={errors.name}>
                        <input id="name" className={field} autoComplete="name" value={data.name} onChange={set('name')} required {...err('name')} />
                      </Field>
                      <Field id="company" label="Company name">
                        <input id="company" className={field} autoComplete="organization" value={data.company} onChange={set('company')} />
                      </Field>
                      <Field id="email" label="Business email" error={errors.email}>
                        <input id="email" type="email" className={field} autoComplete="email" value={data.email} onChange={set('email')} required {...err('email')} />
                      </Field>
                      <Field id="phone" label="Phone number" optional error={errors.phone}>
                        <input id="phone" type="tel" className={field} autoComplete="tel" value={data.phone} onChange={set('phone')} {...err('phone')} />
                      </Field>
                    </div>

                    <Field id="area" label="Area of focus" optional>
                      <select id="area" className={field} value={area} onChange={(e) => setArea(e.target.value)}>
                        <option value="">Choose an area (or leave for overall review)</option>
                        {assessmentAreas.map((a) => <option key={a} value={a}>{a}</option>)}
                      </select>
                    </Field>

                    <Field id="message" label="Tell us about your environment" error={errors.message}>
                      <textarea
                        id="message"
                        rows={5}
                        className={field}
                        placeholder="For example: a 15-person office with an on-premises server, Fortinet firewall and Microsoft 365. We have no documentation and are not sure about our backup situation."
                        value={data.message}
                        onChange={set('message')}
                        required
                        {...err('message')}
                      />
                    </Field>

                    {/* Honeypot */}
                    <div className="absolute -left-[9999px]" aria-hidden="true">
                      <label>Website<input tabIndex={-1} autoComplete="off" value={data.website} onChange={set('website')} /></label>
                    </div>

                    <p className="text-xs text-slate-500">
                      We use your details only to reply to this enquiry. See our <a className="underline" href="/privacy-policy">Privacy Policy</a>.
                    </p>
                    <Turnstile onToken={setToken} />
                    {serverMessage && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{serverMessage}</p>}
                    {status === 'failed' && (
                      <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
                        Sorry, something went wrong. Please email {site.email} or call {site.phone}.
                      </p>
                    )}
                    <Button type="submit" size="lg" disabled={status === 'sending'}>
                      {status === 'sending' ? 'Sending…' : 'Request an Assessment'}
                    </Button>
                  </form>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </Layout>
  )
}
