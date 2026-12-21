import type { ReactNode } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowRight, Calculator } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { CTA_LABELS } from '@/content/conventions'
import { ctaLink } from '@/content/nav'

export function SectionHead({ eyebrow, title, accent, children, center = true, dark = false }: { eyebrow?: string; title: string; accent?: string; children?: ReactNode; center?: boolean; dark?: boolean }) {
  return (
    <div className={center ? 'mx-auto mb-10 max-w-3xl text-center' : 'mb-10 max-w-3xl'}>
      {eyebrow && <span className={`eyebrow ${dark ? 'eyebrow-dark' : ''}`}>{eyebrow}</span>}
      <h2 className={`h2 ${dark ? 'text-white' : ''}`}>
        {title} {accent}
      </h2>
      {children && <p className={`lead mt-4 ${center ? 'mx-auto max-w-2xl' : 'max-w-2xl'} ${dark ? '!text-slate-300' : ''}`}>{children}</p>}
    </div>
  )
}

export function Breadcrumbs({ items }: { items: { label: string; to?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-5 text-sm text-slate-300">
      <ol className="flex min-w-0 items-center gap-2">
        <li className="shrink-0"><Link to="/" className="text-cyan2 hover:underline">Home</Link></li>
        {items.map((i, idx) => (
          <li key={i.label} className={`flex min-w-0 items-center gap-2 ${idx === items.length - 1 ? 'min-w-0' : 'shrink-0'}`}>
            <span aria-hidden="true" className="shrink-0">/</span>
            {i.to
              ? <Link to={i.to} className="shrink-0 text-cyan2 hover:underline">{i.label}</Link>
              : <span aria-current={idx === items.length - 1 ? 'page' : undefined} className="truncate">{i.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  )
}

/** Dark hero used by inner pages. */
export function PageHero({ eyebrow, title, accent, lead, crumbs, children, visual }: { eyebrow?: string; title: string; accent?: string; lead: string; crumbs?: { label: string; to?: string }[]; children?: ReactNode; visual?: ReactNode }) {
  return (
    <section className="bg-navy bg-[radial-gradient(ellipse_at_top_right,rgba(37,99,235,0.35),transparent_55%)] py-16 sm:py-20">
      <div className={visual ? 'container grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]' : 'container'}>
      <div className="min-w-0">
        {crumbs && <Breadcrumbs items={crumbs} />}
        {eyebrow && <span className="eyebrow eyebrow-dark">{eyebrow}</span>}
        <h1 className="max-w-3xl text-[2rem] leading-[1.1] text-white sm:text-5xl sm:leading-[1.1]">
          {title} {accent && <span className="text-cyan2">{accent}</span>}
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-300">{lead}</p>
        {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
      </div>
      {visual && <div className="flex items-center justify-center rounded-2xl bg-white p-6 shadow-sm sm:p-8" aria-hidden="true">{visual}</div>}
      </div>
    </section>
  )
}

export function FaqList({ items }: { items: { q: string; a: string }[] }) {
  return (
    <Accordion type="single" collapsible className="mx-auto max-w-3xl space-y-2.5">
      {items.map((f, i) => (
        <AccordionItem key={f.q} value={`q${i}`}>
          <AccordionTrigger>{f.q}</AccordionTrigger>
          <AccordionContent>{f.a}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  )
}

export function CtaBanner({ text = "Whether you need IT infrastructure support, cloud migration, network security, server deployment, Microsoft 365 management, or a new business application, let’s discuss your requirements." }: { text?: string }) {
  const { pathname } = useLocation()
  return (
    <section className="section">
      <div className="container">
        <div className="rounded-3xl bg-navy bg-[radial-gradient(ellipse_at_top_left,rgba(34,211,238,0.22),transparent_50%)] px-6 py-14 text-center sm:px-12">
          <h2 className="text-3xl text-white sm:text-4xl">Let’s make your IT work better for your business.</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-300">{text}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button asChild size="lg" variant="accent">
              <Link to={ctaLink}>{CTA_LABELS.discoveryCall} <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            </Button>
            {pathname !== '/it-cost-estimator' && (
              <Button asChild size="lg" variant="onDark">
                <Link to="/it-cost-estimator"><Calculator className="h-4 w-4" aria-hidden="true" /> {CTA_LABELS.estimator}</Link>
              </Button>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
