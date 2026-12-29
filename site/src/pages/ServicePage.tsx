import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Layout } from '@/components/layout/Layout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardTitle } from '@/components/ui/card'
import { Icon, IconBadge } from '@/components/Icon'
import { CTA_LABELS } from '@/content/conventions'
import { CtaBanner, FaqList, PageHero, SectionHead } from '@/components/sections/common'
import type { ServicePageData } from '@/content/servicePages'
import type { ComponentType } from 'react'
import { ServerRack, Firewall, NetworkNodes, BugFix, DeployRocket } from '@/components/illustrations/SpotLibraryIT'
import { MonitoringDashboard, VpnTunnel, HelpdeskTicket, SslLock, CiCdPipeline, DevDesk } from '@/components/illustrations/SpotLibraryIT2'
import { OpenSourceSolutionsArt, CommercialSolutionsArt } from '@/components/illustrations/SpotLibrarySolutions'
import { NetworkTopology, NetworkSwitch } from '@/components/illustrations/SpotLibraryNet'
import { WebsiteBuild, EcommerceStore, FileIntegrity, AssessmentReview } from '@/components/illustrations/SpotLibraryJwithkp'
import { DualIsp, IncidentReport6h } from '@/components/illustrations/SpotLibraryJwithkp2'
import { VirtualMachines, Backup321, ActiveDirectory, CloudRightSizing, EndpointProtection, PatchManagement, MigrationCutover, RunbookDocs, SmartAlerts } from '@/components/illustrations/SpotLibraryITSvc2'
import { AuditLogs, AccessControl, K8sCluster, ApiGateway, DnsDomain } from '@/components/illustrations/SpotLibraryIT3'
import { QuotationPricing, ContractRenewal, DealPipeline, OnboardingChecklist } from '@/components/illustrations/SpotLibraryOps'

const ILLUSTRATIONS: Record<string, ComponentType<{ className?: string }>> = {
  'it-infrastructure': ServerRack,
  'network-design': NetworkTopology,
  cybersecurity: Firewall,
  'managed-it': MonitoringDashboard,
  'software-development': DevDesk,
  'website-development': WebsiteBuild,
  'open-source': OpenSourceSolutionsArt,
  commercial: CommercialSolutionsArt,
}

const CARD_SPOTS: Record<string, Record<string, ComponentType<{ className?: string }>>> = {
  'it-infrastructure': {
    'Virtualization & Private Cloud': VirtualMachines,
    'Microsoft 365 & Business IT': ActiveDirectory,
    'Backup & Disaster Recovery': Backup321,
    'Cloud Solutions': CloudRightSizing,
    'Infrastructure Monitoring': MonitoringDashboard,
    'Documentation & Handover': RunbookDocs,
  },
  'network-design': {
    'Network Architecture': NetworkTopology,
    'Firewall Installation & Management': Firewall,
    'VLAN & Network Segmentation': NetworkSwitch,
    'VPN & Secure Connectivity': VpnTunnel,
    'WAN Failover & Optimization': DualIsp,
    'Network Monitoring & Traffic Analysis': NetworkNodes,
  },
  cybersecurity: {
    'Endpoint Security': EndpointProtection,
    'Wazuh SIEM Deployment': AuditLogs,
    'File Integrity Monitoring': FileIntegrity,
    'Access Control & Identity': AccessControl,
    'Vulnerability Assessment & Hardening': PatchManagement,
    'Security Event Investigation': IncidentReport6h,
    'Security Policies & Baseline': RunbookDocs,
  },
  'software-development': {
    'Custom Web Applications': DevDesk,
    'ERP & CRM Systems': DealPipeline,
    'HRMS (Ready-Made or Custom)': OnboardingChecklist,
    'SaaS Platforms': K8sCluster,
    'Integrations & APIs': ApiGateway,
    'Maintenance & Support': BugFix,
  },
  'website-development': {
    'Corporate websites': WebsiteBuild,
    'E-commerce': EcommerceStore,
    'Business portals': CiCdPipeline,
    'SEO foundations': DnsDomain,
    'Performance & hosting': SslLock,
    'Ongoing care': DeployRocket,
  },
  'managed-it': {
    'IT Infrastructure Assessment': AssessmentReview,
    'Remote Support': HelpdeskTicket,
    'Annual Maintenance': ContractRenewal,
    'Monitoring & Alerting': SmartAlerts,
    'Patching & Maintenance': PatchManagement,
    'IT Consulting & Migration Planning': MigrationCutover,
    'Onboarding & Offboarding': OnboardingChecklist,
  },
  'open-source': {
    'No per-seat licensing': QuotationPricing,
    'Direct ownership & portability': RunbookDocs,
    'Flexible hosting options': VirtualMachines,
    'Setup & ongoing maintenance': PatchManagement,
    'Business-hours support': HelpdeskTicket,
    'When open source fits': OpenSourceSolutionsArt,
  },
  commercial: {
    'Transparent licensing costs': QuotationPricing,
    'Direct vendor ownership': ContractRenewal,
    'Vendor-backed support & SLAs': HelpdeskTicket,
    'Native ecosystem integrations': ApiGateway,
    'Independent implementation': MigrationCutover,
    'When commercial fits best': CommercialSolutionsArt,
  },
}

const DELIVERY_SPOTS = [AssessmentReview, QuotationPricing, MigrationCutover, RunbookDocs]


function Chips({ title, icon, items }: { title: string; icon: string; items: string[] }) {
  return (
    <Card>
      <CardContent>
        <CardTitle className="flex items-center gap-2"><Icon name={icon} className="h-5 w-5 text-brand" /> {title}</CardTitle>
        <ul className="mt-4 flex flex-wrap gap-2">
          {items.map((i) => <li key={i} className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-sm font-medium text-slate-700">{i}</li>)}
        </ul>
      </CardContent>
    </Card>
  )
}

export default function ServicePage({ page }: { page: ServicePageData }) {
  const Art = ILLUSTRATIONS[page.key]
  const parent = page.parent ?? (page.kind === 'services' ? { label: 'Services', to: '/services' } : { label: 'Solutions', to: '/solutions/open-source' })
  const hasTech = Boolean(page.open || page.comm)
  return (
    <Layout>
      <PageHero eyebrow={page.badge} title={page.h1[0]} accent={page.h1[1]} lead={page.lede} crumbs={[parent, { label: page.crumb }]} visual={Art ? <Art className="w-full" /> : undefined}>
        <Button asChild size="lg">
          <Link to={`/contact?service=${page.key}#enquiry`}>{CTA_LABELS.secondaryContact} <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
        </Button>
        <Button asChild size="lg" variant="onDark">
          <Link to="/it-assessment">{CTA_LABELS.assessment}</Link>
        </Button>
      </PageHero>

      <section className="section bg-slate-50">
        <div className="container">
          <SectionHead eyebrow="What we deliver" title={page.h2[0]} accent={page.h2[1]}>{page.sub}</SectionHead>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {page.cards.map((c) => {
              const CardSpot = CARD_SPOTS[page.slug]?.[c.title]
              return (
                <Card key={c.title}>
                  <CardContent>
                    {c.svg
                      ? <img src={c.svg} alt="" aria-hidden="true" width={56} height={56} loading="lazy" decoding="async" className="mb-4 h-14 w-14 object-contain" />
                      : CardSpot
                        ? <div className="mb-4 h-14 w-14" aria-hidden="true"><CardSpot className="h-full w-full" /></div>
                        : <IconBadge name={c.icon} size="lg" className="mb-4" />}
                    <CardTitle>{c.title}</CardTitle>
                    <p className="mt-2 text-slate-600">{c.text}</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {page.deliverySteps && page.deliverySteps.length > 0 && (
        <section className="section">
          <div className="container">
            <SectionHead eyebrow="How we deliver" title="Our delivery" accent="process">
              {page.slug === 'it-infrastructure' ? 'A structured, documented approach from initial discovery through handover.' : undefined}
            </SectionHead>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {page.deliverySteps.map((step, i) => {
                const StepSpot = DELIVERY_SPOTS[i]
                return (
                  <Card key={step.title}>
                    <CardContent>
                      {StepSpot && (
                        <div className="mb-3 h-14 w-14" aria-hidden="true">
                          <StepSpot className="h-full w-full" />
                        </div>
                      )}
                      <span className="mb-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-brand/10 text-sm font-bold text-brand-dark">
                        {i + 1}
                      </span>
                      <CardTitle className="text-base">{step.title}</CardTitle>
                      <p className="mt-2 text-sm text-slate-600">{step.description}</p>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>
        </section>
      )}

      {page.howWeWork && (
        <section className="section">
          <div className="container max-w-3xl">
            <h2 className="h2">How we work</h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">{page.howWeWork}</p>
          </div>
        </section>
      )}

      {hasTech && (
        <section className={`section ${page.deliverySteps?.length ? 'bg-slate-50' : ''}`}>
          <div className="container">
            <SectionHead eyebrow="Technology" title="Tools we" accent="work with" />
            <div className={Boolean(page.open) !== Boolean(page.comm) ? 'mx-auto max-w-xl' : 'mx-auto grid max-w-4xl gap-6 sm:grid-cols-2'}>
              {page.open && <Chips title="Open source" icon="GitMerge" items={page.open} />}
              {page.comm && <Chips title="Commercial" icon="Building2" items={page.comm} />}
            </div>
          </div>
        </section>
      )}

      <section className={`section ${Boolean(hasTech) !== Boolean(page.deliverySteps?.length) ? 'bg-slate-50' : ''}`}>
        <div className="container">
          <SectionHead eyebrow="FAQ" title="Common" accent="questions" />
          <FaqList items={page.faq} />
          {page.related.length > 0 && (
            <p className="mt-8 text-center text-sm text-slate-600">
              Related:{' '}
              {page.related.map((r, i) => (
                <span key={r.to}>
                  {i > 0 && ' · '}
                  <Link to={r.to} className="font-semibold text-brand hover:underline">{r.label}</Link>
                </span>
              ))}
            </p>
          )}
        </div>
      </section>

      <CtaBanner text={page.cta} />
    </Layout>
  )
}
