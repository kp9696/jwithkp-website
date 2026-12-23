import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { CheckCircle2 } from 'lucide-react'
import { Layout } from '@/components/layout/Layout'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { PageHero } from '@/components/sections/common'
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
  { title: 'Infrastructure & servers', text: 'Server health, OS versions, missing updates (patches), documentation, admin access.', to: '/services/it-infrastructure', link: 'IT infrastructure' },
  { title: 'Network & firewall', text: 'Firewall settings, network segmentation (separate zones), VPN, device list.', to: '/services/network-design', link: 'Network design' },
  { title: 'Security controls', text: 'Endpoint protection, access controls, MFA (multi-factor sign-in) enforcement, security monitoring.', to: '/services/cybersecurity', link: 'Cybersecurity' },
  { title: 'Microsoft 365', text: 'Account (tenant) setup, security baseline, user management, MFA and admin practices.', to: '/solutions/commercial', link: 'Cloud & Microsoft 365' },
  { title: 'Backup & recovery', text: 'Backup coverage, restore tests, recovery documents, disaster-recovery readiness.', to: '/services/it-infrastructure', link: 'IT infrastructure' },
  { title: 'Cloud environment', text: 'Cloud resource list, security settings, cost visibility and documentation.', to: '/services/it-infrastructure', link: 'IT infrastructure' },
]

const fitOptions = [
  { title: 'Open source', text: 'No license fee. You pay for setup, hosting, maintenance and skills. A good fit when you have, or can get, the skills to run it.' },
  { title: 'Commercial', text: 'Licensed software with vendor support and roadmaps. A good fit when you need vendor-backed support or must integrate with a tool you already use.' },
  { title: 'Hybrid', text: 'Open source where it fits and commercial where it matters. Often the practical answer when needs differ by system.' },
]

const fitCosts = ['Licensing', 'Implementation', 'Hosting', 'Maintenance', 'Support', 'Training', 'Migration']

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
      <PageHero
        eyebrow="IT infrastructure assessment"
        title="Understand your IT infrastructure"
        accent="Before it becomes a business problem."
        lead="We review your IT environment. You get a written summary of what works, what is a risk and what to fix first, so you can see clearly before spending money."
        crumbs={[{ label: 'IT assessment' }]}
        visual={<TeamBoardHero className="w-full max-w-[420px]" />}
      >
        <Button asChild size="lg">
          <a href="#request">Request an IT assessment</a>
        </Button>
        <p className="w-full pt-1 text-sm text-slate-300">Typical turnaround: 3–5 working days · Quote confirmed in writing after scope discussion · Remote across India and internationally, on-site by arrangement</p>
      </PageHero>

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

      {/* Technology fit */}
      <section className="section bg-white">
        <div className="container">
          <div className="mx-auto mb-10 max-w-3xl text-center">
            <span className="eyebrow">Technology fit</span>
            <h2 className="h2">Open source, commercial or hybrid: we compare all three</h2>
            <p className="lead mt-4">
              We are vendor-neutral. Where a decision is open, we compare the options against your needs, so you do not pay for licenses or lock-in you do not need. We do not promise fixed savings. The numbers come from your environment.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-3">
            {fitOptions.map((o) => (
              <div key={o.title} className="rounded-2xl border border-slate-200 bg-slate-50/50 p-6">
                <h3 className="mb-2 font-semibold text-navy">{o.title}</h3>
                <p className="text-sm leading-relaxed text-slate-600">{o.text}</p>
              </div>
            ))}
          </div>
          <p className="mx-auto mt-8 max-w-3xl text-center text-sm leading-relaxed text-slate-600">
            For each option we compare: {fitCosts.join(', ').toLowerCase()}. We also review security, scalability, integration and how your team will run it day to day. You get a written recommendation and an implementation roadmap. See <Link to="/solutions/open-source" className="font-semibold text-brand hover:underline">open-source solutions</Link> and <Link to="/solutions/commercial" className="font-semibold text-brand hover:underline">commercial solutions</Link>.
          </p>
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
                  <div role="status" tabIndex={-1} ref={(el) => el?.focus()} className="py-10 text-center outline-none">
                    <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" aria-hidden="true" />
                    <h3 className="mt-4 text-2xl">Thank you, we have your request.</h3>
                    {form.reference && <p className="mt-3 inline-block rounded-lg bg-slate-100 px-4 py-2 text-sm font-semibold text-navy">Your reference: {form.reference}</p>}
                    <p className="lead mt-3">We have your assessment request. Our first reply by email comes within 24 business hours (Monday to Saturday, 10 AM to 7 PM IST), to confirm scope and next steps.</p>
                  </div>
                ) : (
                  <form onSubmit={onSubmit} noValidate aria-label="IT assessment request form" className="grid gap-5">
                    <div className="grid gap-5 sm:grid-cols-2">
                      <FormField id="name" label="Name" error={form.errors.name}>
                        <input id="name" className={formFieldClass} autoComplete="name" value={form.data.name} onChange={form.set('name')} required {...form.err('name')} />
                      </FormField>
                      <FormField id="company" label="Company name" optional>
                        <input id="company" className={formFieldClass} autoComplete="organization" value={form.data.company} onChange={form.set('company')} />
                      </FormField>
                      <FormField id="email" label="Work email" error={form.errors.email}>
                        <input id="email" type="email" className={formFieldClass} autoComplete="email" value={form.data.email} onChange={form.set('email')} required {...form.err('email')} />
                      </FormField>
                      <FormField id="phone" label="Phone number" optional error={form.errors.phone}>
                        <input id="phone" type="tel" className={formFieldClass} autoComplete="tel" value={form.data.phone} onChange={form.set('phone')} {...form.err('phone')} />
                      </FormField>
                    </div>

                    <FormField id="area" label="Area to focus on" optional>
                      <select id="area" className={formFieldClass} value={area} onChange={(e) => setArea(e.target.value)}>
                        <option value="">Overall review</option>
                        {assessmentAreas.map((a) => <option key={a} value={a}>{a}</option>)}
                      </select>
                    </FormField>

                    <FormField id="message" label="Your IT setup" error={form.errors.message}>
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
                      We use your details only to reply to this enquiry. Read our <Link className="underline" to="/privacy-policy">privacy policy</Link>.
                    </p>
                    <Turnstile onToken={form.setToken} />
                    {(form.serverMessage || form.status === 'failed') && (
                      <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
                        {form.serverMessage || `Sorry, that did not send. Email ${site.email} or call ${site.phone}.`}
                      </p>
                    )}
                    <Button type="submit" size="lg" disabled={form.status === 'sending'}>
                      {form.status === 'sending' ? 'Sending…' : 'Request an IT assessment'}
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
