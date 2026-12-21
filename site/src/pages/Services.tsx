import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Layout } from '@/components/layout/Layout'
import { Card, CardContent, CardTitle } from '@/components/ui/card'
import { CtaBanner, PageHero, SectionHead } from '@/components/sections/common'
import { PartTimeItHead, ProfessionalServices, StartupLaunchKit, VmwareToProxmox } from '@/components/illustrations/SpotLibraryJwithkp2'
import { CTA_LABELS } from '@/content/conventions'
import { homeServices } from '@/content/home'

const extras = [
  { Art: StartupLaunchKit, title: 'Startup Launch Pack', text: 'Day-1 IT setup for new teams: email, devices, sign-in, backups and the basics done right. Scope and price agreed in writing.', to: '/it-consultancy-packages#startup-it-launch-pack' },
  { Art: PartTimeItHead, title: 'IT Retainer', text: 'Ongoing IT help and a part-time IT head, with support terms agreed in writing.', to: '/it-consultancy-packages#managed-it-retainer' },
  { Art: VmwareToProxmox, title: 'Cost & migration', text: 'Cut license costs and move off VMware or Splunk with a phased, tested plan and rollback.', to: '/contact?service=cloud#enquiry' },
]

export default function Services() {
  return (
    <Layout>
      <PageHero
        title="From infrastructure"
        accent="to innovation"
        lead="JwithKP Technology helps startups and growing businesses build secure IT infrastructure, develop applications and websites, and adopt the right technology, open source or commercial, whichever fits."
        crumbs={[{ label: 'Services' }]}
        visual={<ProfessionalServices className="w-full max-w-xs" />}
      />
      <section className="section bg-slate-50">
        <div className="container">
          <SectionHead eyebrow="Core services" title="Eight ways we" accent="help">Each service has its own page with what we deliver, the tools we use and common questions.</SectionHead>
          <ul className="divide-y divide-slate-200 border-y border-slate-200">
            {homeServices.map((s) => (
              <li key={s.title} className="flex flex-col gap-2 py-5 sm:flex-row sm:items-baseline sm:gap-10">
                <h3 className="font-semibold text-navy sm:w-56 sm:shrink-0">{s.title}</h3>
                <p className="flex-1 text-sm leading-relaxed text-slate-600">{s.text}</p>
                <Link to={s.to} className="shrink-0 text-sm font-semibold text-brand hover:underline">View {s.title}</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Packages" title="Ways to" accent="engage" />
          <div className="grid gap-6 md:grid-cols-3">
            {extras.map((s) => (
              <Card key={s.title}>
                <CardContent className="flex h-full flex-col">
                  <div className="mb-4 h-16 w-16" aria-hidden="true"><s.Art className="h-full w-full" /></div>
                  <CardTitle>{s.title}</CardTitle>
                  <p className="mt-2 flex-1 text-slate-600">{s.text}</p>
                  <Link to={s.to} aria-label={`${CTA_LABELS.discoveryCall} about ${s.title}`} className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand hover:underline">
                    {CTA_LABELS.discoveryCall} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
      <CtaBanner />
    </Layout>
  )
}
