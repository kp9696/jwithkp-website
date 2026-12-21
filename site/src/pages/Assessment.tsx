import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { CheckCircle2 } from 'lucide-react'
import { Layout } from '@/components/layout/Layout'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { TeamBoardHero } from '@/components/illustrations/HeroLibrary2'
import { RunbookDocs } from '@/components/illustrations/SpotLibraryITSvc2'
import { ScopeExclusions, FreeCall30 } from '@/components/illustrations/SpotLibraryJwithkp2'
import { FormField, formFieldClass } from '@/components/ui/form-field'
import { Turnstile } from '@/components/Turnstile'
import { type EnquiryInput } from '@/lib/enquiry'
import { pushEvent, trackGenerateLead } from '@/lib/analytics'
import { useEnquiryForm } from '@/lib/useEnquiryForm'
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
  { title: 'Infrastructure & servers', text: 'Server health, OS versions, patch status, documentation and admin access.', to: '/services/it-infrastructure', link: 'IT Infrastructure' },
  { title: 'Network & firewall', text: 'Firewall configuration, network segmentation, VPN setup and device inventory.', to: '/services/network-design', link: 'Network Design' },
  { title: 'Security controls', text: 'Endpoint protection, access controls, MFA enforcement and security monitoring.', to: '/services/cybersecurity', link: 'Cybersecurity' },
  { title: 'Microsoft 365', text: 'Tenant setup, security baseline, user management, MFA and admin practices.', to: '/solutions/commercial', link: 'Cloud & Microsoft 365' },
  { title: 'Backup & recovery', text: 'Backup coverage, restore testing, recovery documentation and DR readiness.', to: '/services/it-infrastructure', link: 'IT Infrastructure' },
  { title: 'Cloud environment', text: 'Cloud resource inventory, security configuration, cost visibility and documentation.', to: '/services/it-infrastructure', link: 'IT Infrastructure' },
]

const empty: EnquiryInput = { name: '', company: '', email: '', phone: '', service: 'it-assessment', budget: '', message: '', website: '', startedAt: 0 }

export default function Assessment() {
  const [area, setArea] = useState('')
  const form = useEnquiryForm(empty, () => {
    pushEvent({ event: 'it_assessment_submitted', form_type: 'assessment', page_path: window.location.pathname, submission_status: 'success' })
    trackGenerateLead('it_assessment')
  })

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    const cleanMessage = form.data.message.replace(/^Assessment focus:[^\n]*\n\n/, '')
    const areaPrefix = area ? `Assessment focus: ${area}\n\n` : ''
    await form.submit({ ...form.data, service: 'it-assessment', message: areaPrefix + cleanMessage })
  }

  return (
    <Layout>
      {/* Hero */}
      <section className="bg-navy bg-[radial-gradient(ellipse_at_top_right,rgba(37,99,235,0.35),transparent_55%)] py-16 sm:py-20">
        <div className="container grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="min-w-0 max-w-3xl">
          <span className="eyebrow eyebrow-dark">IT Infrastructure Assessment</span>
          <h1 className="text-[2rem] leading-[1.1] text-white sm:text-5xl sm:leading-[1.1]">
            Understand Your IT Infrastructure{' '}
            <span className="text-cyan2">Before It Becomes a Business Problem.</span>
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-300">
            We review your IT environment and give you a practical written summary of what is working, what is a risk and what to prioritize — so you have a clear picture before spending on fixes.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <a href="#request">Request an Assessment</a>
            </Button>
          </div>
          <p className="mt-4 text-sm text-slate-300">Typical turnaround: 3–5 working days · Quote confirmed in writing after scope discussion</p>
        </div>
        <div className="rounded-2xl bg-white p-6 shadow-sm sm:p-8" aria-hidden="true"><TeamBoardHero className="w-full" /></div>
        </div>
      </section>

      {/* What we assess */}
      <section className="section bg-slate-50">
        <div className="container">
          <div className="mx-auto mb-10 max-w-3xl text-center">
            <span className="eyebrow">What we review</span>
            <h2 className="h2">Six areas covered in the assessment</h2>
            <p className="lead mt-4">
              The assessment gives you a written overview across the areas below, with prioritized recommendations. Typical turnaround is 3–5 working days, and we confirm scope and quote in writing before any work begins (see <Link to="/it-consultancy-packages" className="font-semibold text-brand hover:underline">IT Consultancy Packages</Link> for full package inclusions and exclusions).
            </p>
          </div>
          <ul className="divide-y divide-slate-200 border-y border-slate-200">
            {coverageItems.map((item) => (
              <li key={item.title} className="flex flex-col gap-2 py-5 sm:flex-row sm:items-baseline sm:gap-10">
                <h3 className="font-semibold text-navy sm:w-56 sm:shrink-0">{item.title}</h3>
                <p className="flex-1 text-sm leading-relaxed text-slate-600">{item.text}</p>
                <Link to={item.to} className="shrink-0 text-sm font-semibold text-brand hover:underline">View {item.link}</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* What you get */}
      <section className="section bg-white">
        <div className="container">
          <div className="mx-auto max-w-3xl">
            <h2 className="h2 text-center">What you receive</h2>
            <div className="mt-8 grid gap-5 sm:grid-cols-3">
              {[
                { n: '01', Spot: RunbookDocs, title: 'Written summary', text: 'A plain-language document listing what is in place, what is missing and what is a risk.' },
                { n: '02', Spot: ScopeExclusions, title: 'Prioritized list', text: 'Recommended actions ordered by impact, so you know what to fix first without wasting budget.' },
                { n: '03', Spot: FreeCall30, title: 'Next steps', text: 'A clear starting point for planning further work, whether with JwithKP or another provider.' },
              ].map((item) => (
                <div key={item.n} className="rounded-2xl border border-slate-200 bg-slate-50/50 p-6 text-center">
                  <div className="mx-auto mb-3 h-14 w-14" aria-hidden="true">
                    <item.Spot className="h-full w-full" />
                  </div>
                  <span className="mb-1 inline-block text-xs font-bold tracking-widest text-brand">{item.n}</span>
                  <h3 className="mb-2 font-semibold text-navy">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-slate-600">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Request form */}
      <section className="section bg-slate-50 scroll-mt-20" id="request">
        <div className="container">
          <div className="mx-auto max-w-2xl">
            <div className="mb-8 text-center">
              <span className="eyebrow">Request</span>
              <h2 className="h2">Request an IT assessment</h2>
              <p className="lead mt-3">Tell us about your business and what you want reviewed. We will confirm scope, turnaround (typically 3–5 working days) and quote in writing before beginning.</p>
            </div>

            <Card>
              <CardContent className="p-6 sm:p-8">
                {form.status === 'sent' ? (
                  <div role="status" className="py-10 text-center">
                    <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" aria-hidden="true" />
                    <h3 className="mt-4 text-2xl">Thank you for your enquiry.</h3>
                    {form.reference && <p className="mt-3 inline-block rounded-lg bg-slate-100 px-4 py-2 text-sm font-semibold text-navy">Your reference: {form.reference}</p>}
                    <p className="lead mt-3">Your assessment request has been received. We will review your requirements and reply within 24 business hours.</p>
                  </div>
                ) : (
                  <form onSubmit={onSubmit} noValidate aria-label="IT Assessment request form" className="grid gap-5">
                    <div className="grid gap-5 sm:grid-cols-2">
                      <FormField id="name" label="Full name" error={form.errors.name}>
                        <input id="name" className={formFieldClass} autoComplete="name" value={form.data.name} onChange={form.set('name')} required {...form.err('name')} />
                      </FormField>
                      <FormField id="company" label="Company name">
                        <input id="company" className={formFieldClass} autoComplete="organization" value={form.data.company} onChange={form.set('company')} />
                      </FormField>
                      <FormField id="email" label="Business email" error={form.errors.email}>
                        <input id="email" type="email" className={formFieldClass} autoComplete="email" value={form.data.email} onChange={form.set('email')} required {...form.err('email')} />
                      </FormField>
                      <FormField id="phone" label="Phone number" optional error={form.errors.phone}>
                        <input id="phone" type="tel" className={formFieldClass} autoComplete="tel" value={form.data.phone} onChange={form.set('phone')} {...form.err('phone')} />
                      </FormField>
                    </div>

                    <FormField id="area" label="Area of focus" optional>
                      <select id="area" className={formFieldClass} value={area} onChange={(e) => setArea(e.target.value)}>
                        <option value="">Choose an area (or leave for overall review)</option>
                        {assessmentAreas.map((a) => <option key={a} value={a}>{a}</option>)}
                      </select>
                    </FormField>

                    <FormField id="message" label="Tell us about your environment" error={form.errors.message}>
                      <textarea
                        id="message"
                        rows={5}
                        className={formFieldClass}
                        placeholder="For example: a 15-person office with an on-premises server, Fortinet firewall and Microsoft 365. We have no documentation and are not sure about our backup situation."
                        value={form.data.message}
                        onChange={form.set('message')}
                        required
                        {...form.err('message')}
                      />
                    </FormField>

                    {/* Honeypot */}
                    <div className="absolute -left-[9999px]" aria-hidden="true">
                      <label>Website<input tabIndex={-1} autoComplete="off" value={form.data.website} onChange={form.set('website')} /></label>
                    </div>

                    <p className="text-sm text-slate-500">
                      We use your details only to reply to this enquiry. See our <Link className="underline" to="/privacy-policy">Privacy Policy</Link>.
                    </p>
                    <Turnstile onToken={form.setToken} />
                    {(form.serverMessage || form.status === 'failed') && (
                      <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
                        {form.serverMessage || `Sorry, something went wrong. Please email ${site.email} or call ${site.phone}.`}
                      </p>
                    )}
                    <Button type="submit" size="lg" disabled={form.status === 'sending'}>
                      {form.status === 'sending' ? 'Sending…' : 'Request an Assessment'}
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
