import { useEffect, type FormEvent } from 'react'
import { Mail, MessageCircle, Phone, Clock, CheckCircle2 } from 'lucide-react'
import { Layout } from '@/components/layout/Layout'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { FormField, formFieldClass } from '@/components/ui/form-field'
import { PageHero } from '@/components/sections/common'
import { Turnstile } from '@/components/Turnstile'
import { budgetOptions, serviceOptions, servicePresetFromSearch, teamSizeOptions, teamSizePresetFromSearch, type EnquiryInput } from '@/lib/enquiry'
import { pushEvent, trackGenerateLead } from '@/lib/analytics'
import { useEnquiryForm } from '@/lib/useEnquiryForm'
import { site } from '@/content/site'
import { FreeCall30 } from '@/components/illustrations/SpotLibraryJwithkp2'
import { SuccessHero } from '@/components/illustrations/HeroLibrary'

const empty: EnquiryInput = { name: '', company: '', email: '', phone: '', service: '', budget: '', teamSize: '', message: '', website: '', startedAt: 0 }

export default function Contact() {
  const form = useEnquiryForm(empty, (payload) => {
    pushEvent({ event: 'enquiry_submitted', service: payload.service, form_type: 'contact', page_path: window.location.pathname, submission_status: 'success' })
    trackGenerateLead('contact_form')
  })

  // Prefill service and team size from URL: /contact?service=cloud, /contact?intent=call&size=11-25
  useEffect(() => {
    const preset = servicePresetFromSearch(window.location.search)
    if (preset) form.setValue('service', preset)
    const size = teamSizePresetFromSearch(window.location.search)
    if (size) form.setValue('teamSize', size)
  }, [])

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    await form.submit({ ...form.data })
  }

  return (
    <Layout>
      <PageHero eyebrow="Contact JwithKP Technology" title="Tell us what you need" lead="Book a free 30-minute call, or send us a message. Tell us what you are starting or working on. You talk directly to the engineer who would do the work, with no sales layer in between. We work remotely with customers in India and internationally, and visit on site by arrangement." crumbs={[{ label: 'Contact' }]} visual={<FreeCall30 className="w-full max-w-xs" />} />
      <section className="section scroll-mt-20" id="enquiry">
        <div className="container grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div className="space-y-5">
            <h2 className="text-2xl">Direct contact</h2>
            <ul className="space-y-4 text-slate-700">
              <li className="flex items-start gap-3"><Mail className="mt-0.5 h-5 w-5 text-brand" aria-hidden="true" /><a href={`mailto:${site.email}`} className="hover:underline">{site.email}</a></li>
              <li className="flex items-start gap-3"><Phone className="mt-0.5 h-5 w-5 text-brand" aria-hidden="true" /><a href={`tel:${site.phoneE164}`} className="hover:underline">{site.phone}</a></li>
              <li className="flex items-start gap-3"><MessageCircle className="mt-0.5 h-5 w-5 text-brand" aria-hidden="true" /><a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer" className="hover:underline">Chat on WhatsApp</a></li>
              <li className="flex items-start gap-3"><Clock className="mt-0.5 h-5 w-5 text-brand" aria-hidden="true" /><span>First response within 24 business hours.</span></li>
            </ul>
            <Card><CardContent className="text-sm text-slate-600">
              <p className="font-semibold text-navy">What happens next</p>
              <ol className="mt-2 list-decimal space-y-1 pl-5">
                <li>Write one line on what you need. We reply by email.</li>
                <li>A free 30-minute call, where we learn your needs.</li>
                <li>You get a written scope and estimate before work starts.</li>
              </ol>
            </CardContent></Card>
          </div>

          <Card>
            <CardContent className="p-6 sm:p-8">
              {form.status === 'sent' ? (
                <div role="status" tabIndex={-1} ref={(el) => el?.focus()} className="py-10 text-center outline-none">
                  <SuccessHero className="mx-auto mb-4 w-full max-w-sm" />
                  <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" aria-hidden="true" />
                  <h2 className="mt-4 text-2xl">Thank you, we have your enquiry.</h2>
                  {form.reference && <p className="mt-3 inline-block rounded-lg bg-slate-100 px-4 py-2 text-sm font-semibold text-navy">Your reference: {form.reference}</p>}
                  <p className="lead mt-3">Our first reply by email comes within 24 business hours (Monday to Saturday, 10 AM to 7 PM IST).</p>
                </div>
              ) : (
                <form onSubmit={onSubmit} noValidate aria-label="Enquiry form" className="grid gap-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <FormField id="name" label="Name" error={form.errors.name}><input id="name" className={formFieldClass} autoComplete="name" value={form.data.name} onChange={form.set('name')} required {...form.err('name')} /></FormField>
                    <FormField id="company" label="Company name" optional><input id="company" className={formFieldClass} autoComplete="organization" value={form.data.company} onChange={form.set('company')} /></FormField>
                    <FormField id="email" label="Work email" error={form.errors.email}><input id="email" type="email" className={formFieldClass} autoComplete="email" value={form.data.email} onChange={form.set('email')} required {...form.err('email')} /></FormField>
                    <FormField id="phone" label="Phone number" optional error={form.errors.phone}><input id="phone" type="tel" className={formFieldClass} autoComplete="tel" value={form.data.phone} onChange={form.set('phone')} {...form.err('phone')} /></FormField>
                  </div>
                  <div className="grid gap-5 sm:grid-cols-3">
                    <FormField id="service" label="Service you need" error={form.errors.service}>
                      <select id="service" className={formFieldClass} value={form.data.service} onChange={form.set('service')} required {...form.err('service')}>
                        <option value="" disabled>Choose a service</option>
                        {serviceOptions.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
                      </select>
                    </FormField>
                    <FormField id="budget" label="Budget" optional>
                      <select id="budget" className={formFieldClass} value={form.data.budget} onChange={form.set('budget')}>
                        <option value="">Choose one</option>
                        {budgetOptions.map((b) => <option key={b} value={b}>{b}</option>)}
                      </select>
                    </FormField>
                    <FormField id="teamSize" label="Team size" optional>
                      <select id="teamSize" className={formFieldClass} value={form.data.teamSize ?? ''} onChange={form.set('teamSize')}>
                        <option value="">Choose one</option>
                        {teamSizeOptions.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
                      </select>
                    </FormField>
                  </div>
                  <FormField id="message" label="What do you need?" error={form.errors.message}>
                    <textarea id="message" rows={5} className={formFieldClass} placeholder="For example: a team of 5 launching in two months, needing email, laptops, a firewall and backups." value={form.data.message} onChange={form.set('message')} required {...form.err('message')} />
                  </FormField>
                  {/* Honeypot: hidden from people, filled by bots */}
                  <div className="absolute -left-[9999px]" aria-hidden="true">
                    <label>Website<input tabIndex={-1} autoComplete="off" value={form.data.website} onChange={form.set('website')} /></label>
                  </div>
                  <p className="text-sm text-slate-500">We use your details only to reply to this enquiry. Read our <a className="underline" href="/privacy-policy">privacy policy</a>.</p>
                  <Turnstile onToken={form.setToken} />
                  {form.serverMessage && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{form.serverMessage}</p>}
                  {form.status === 'failed' && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">Sorry, that did not send. Email {site.email} or call {site.phone}.</p>}
                  <Button type="submit" size="lg" disabled={form.status === 'sending'}>{form.status === 'sending' ? 'Sending…' : 'Send enquiry'}</Button>
                </form>
              )}
            </CardContent>
          </Card>
        </div>
      </section>
    </Layout>
  )
}
