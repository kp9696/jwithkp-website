import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Layout } from '@/components/layout/Layout'
import { Card, CardContent, CardTitle } from '@/components/ui/card'
import { CtaBanner, PageHero, SectionHead } from '@/components/sections/common'
import { PartTimeItHead, ProfessionalServices, StartupLaunchKit, VmwareToProxmox } from '@/components/illustrations/SpotLibraryJwithkp2'
import { CTA_LABELS } from '@/content/conventions'
import { homeServices } from '@/content/home'

const servicePageDescriptions: Record<string, string> = {
  'IT infrastructure': 'Server builds, Active Directory, DNS/DHCP clean-up, and virtualization migrations scoped in writing, deployed in planned windows, and handed over with runbooks, diagrams, and admin access.',
  'Microsoft 365 & cloud': 'Tenant configuration, MFA and Conditional Access baselines, Intune policies, and email migrations delivered to an agreed scope, with admin access and onboarding guides at handover.',
  'Network & firewall': 'IP/subnet planning, VLAN segmentation, firewall rules, site-to-site VPNs, and dual-ISP failover configured and tested at cutover, with network diagrams and rule documentation handed over.',
  Cybersecurity: 'Endpoint baselines, CIS-aligned server hardening, MFA/access clean-up, and Wazuh SIEM alert tuning implemented against written scope, with dashboards, policies, and triage runbooks.',
  'Software development': 'Custom web apps, portals, API integrations, and ERP/CRM/HRMS builds scoped by milestone, tested with your team before cutover, and delivered with source code and documentation.',
}

const extras = [
  { Art: StartupLaunchKit, title: 'Startup Launch Pack', text: 'Day-1 IT setup for new teams: email, devices, sign-in, backups and the basics done right. Scope and price agreed in writing.', to: '/it-consultancy-packages#startup-it-launch-pack' },
  { Art: PartTimeItHead, title: 'Optional support retainer', text: 'Ongoing business-hours IT help after a project, with support terms agreed in writing.', to: '/it-consultancy-packages#managed-it-retainer' },
  { Art: VmwareToProxmox, title: 'Cost & migration', text: 'Cut license costs and move off VMware or Splunk with a phased, tested plan and rollback.', to: '/contact?service=cloud#enquiry' },
]

const divisions = [
  { n: '01', title: 'IT consulting and assessment', text: 'IT audits, architecture review, cost assessment and technology fit.', to: '/it-assessment' },
  { n: '02', title: 'Infrastructure, cloud and virtualization', text: 'Servers, virtualization, cloud and migration.', to: '/services/it-infrastructure' },
  { n: '03', title: 'Networking and cybersecurity', text: 'Network design, firewalls, monitoring and hardening.', to: '/services/cybersecurity' },
  { n: '04', title: 'Open-source and commercial solutions', text: 'Open-source, licensed and hybrid options, compared for your needs.', to: '/solutions/open-source' },
  { n: '05', title: 'Software and business applications', text: 'Custom software, ERP, HRMS, CRM and websites.', to: '/services/software-development' },
  { n: '06', title: 'Modernization and support', text: 'Infrastructure modernization, with optional business-hours support afterward.', to: '/services/managed-it' },
]

export default function Services() {
  return (
    <Layout>
      <PageHero
        title="Eight IT services"
        accent="for startups and growing businesses"
        lead="We help startups and growing businesses build secure IT infrastructure, develop applications and websites, and choose open-source or commercial solutions that fit."
        crumbs={[{ label: 'Services' }]}
        visual={<ProfessionalServices className="w-full max-w-xs" />}
      />
      <section className="section">
        <div className="container">
          <SectionHead eyebrow="How we work" title="Six areas," accent="project-first">Most work starts as a project: an assessment, a build or a modernization. Ongoing support is optional. We deliver remotely in India and internationally, and on site by arrangement.</SectionHead>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {divisions.map((d) => (
              <Card key={d.n}>
                <CardContent className="flex h-full flex-col">
                  <span className="text-xs font-bold tracking-widest text-brand">{d.n}</span>
                  <CardTitle>{d.title}</CardTitle>
                  <p className="mt-2 flex-1 text-sm text-slate-600">{d.text}</p>
                  <Link to={d.to} className="mt-4 inline-flex min-h-[44px] items-center gap-1 text-sm font-semibold text-brand hover:underline">
                    See {d.title.toLowerCase()} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
      <section className="section bg-slate-50">
        <div className="container">
          <SectionHead eyebrow="Core services" title="Eight ways we" accent="help">Each service has its own page with what you get, the tools we use and common questions.</SectionHead>
          <ul className="divide-y divide-slate-200 border-y border-slate-200">
            {homeServices.map((s) => (
              <li key={s.title} className="flex flex-col gap-2 py-5 sm:flex-row sm:items-baseline sm:gap-10">
                <h3 className="font-semibold text-navy sm:w-56 sm:shrink-0">{s.title}</h3>
                <p className="flex-1 text-sm leading-relaxed text-slate-600">{servicePageDescriptions[s.title] ?? s.text}</p>
                <Link to={s.to} className="inline-flex min-h-[44px] shrink-0 items-center text-sm font-semibold text-brand hover:underline">View {s.title}</Link>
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
                  <Link to={s.to} aria-label={`${CTA_LABELS.discoveryCall} about ${s.title}`} className="mt-4 inline-flex min-h-[44px] items-center gap-1 text-sm font-semibold text-brand hover:underline">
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
