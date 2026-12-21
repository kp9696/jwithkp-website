import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Layout } from '@/components/layout/Layout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardTitle } from '@/components/ui/card'
import { Icon, IconBadge } from '@/components/Icon'
import { CtaBanner, FaqList, PageHero, SectionHead } from '@/components/sections/common'
import type { ServicePageData } from '@/content/servicePages'
import type { ComponentType } from 'react'
import { ServerRack, Firewall, CloudSync } from '@/components/illustrations/SpotLibraryIT'
import { MonitoringDashboard, DevDesk, Containers } from '@/components/illustrations/SpotLibraryIT2'
import { NetworkTopology } from '@/components/illustrations/SpotLibraryNet'
import { PayrollFlow } from '@/components/illustrations/PayrollFlow'

const ILLUSTRATIONS: Record<string, ComponentType<{ className?: string }>> = {
  'it-infrastructure': ServerRack,
  'network-design': NetworkTopology,
  cybersecurity: Firewall,
  'managed-it': MonitoringDashboard,
  'software-development': PayrollFlow,
  'website-development': DevDesk,
  'open-source': Containers,
  commercial: CloudSync,
}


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
          <Link to={`/contact?service=${page.key}#enquiry`}>Let's talk IT <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
        </Button>
        <Button asChild size="lg" variant="onDark">
          <Link to="/it-assessment">Request IT Assessment</Link>
        </Button>
      </PageHero>

      <section className="section bg-slate-50">
        <div className="container">
          <SectionHead eyebrow="What we deliver" title={page.h2[0]} accent={page.h2[1]}>{page.sub}</SectionHead>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {page.cards.map((c) => (
              <Card key={c.title}>
                <CardContent>
                  {c.svg
                    ? <img src={c.svg} alt="" aria-hidden="true" width={56} height={56} loading="lazy" decoding="async" className="mb-4 h-14 w-14 object-contain" />
                    : <IconBadge name={c.icon} size="lg" className="mb-4" />}
                  <CardTitle>{c.title}</CardTitle>
                  <p className="mt-2 text-slate-600">{c.text}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {page.deliverySteps && page.deliverySteps.length > 0 && (
        <section className="section">
          <div className="container">
            <SectionHead eyebrow="How we deliver" title="Our delivery" accent="process">
              A structured, documented approach from initial discovery through handover.
            </SectionHead>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {page.deliverySteps.map((step, i) => (
                <Card key={step.title}>
                  <CardContent>
                    <span className="mb-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-brand/10 text-sm font-bold text-brand-dark">
                      {i + 1}
                    </span>
                    <CardTitle className="text-base">{step.title}</CardTitle>
                    <p className="mt-2 text-sm text-slate-600">{step.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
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
