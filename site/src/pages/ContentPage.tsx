import type { ComponentType } from 'react'
import { Layout } from '@/components/layout/Layout'
import { HtmlContent } from '@/components/HtmlContent'
import { CtaBanner, PageHero } from '@/components/sections/common'
import { SmallBusiness } from '@/components/illustrations/SpotLibraryJwithkp'
import { VirtualMachines } from '@/components/illustrations/SpotLibraryITSvc2'
import { MfaAuth } from '@/components/illustrations/SpotLibraryIT3'
import { docs } from '@/content/docs'
import { useHtml } from '@/lib/content'

const PAGE_HERO_VISUAL: Record<string, ComponentType<{ className?: string }>> = {
  industries: SmallBusiness,
  technologies: VirtualMachines,
  'security-practices': MfaAuth,
}

const PAGE_CTA_TEXT: Record<string, string> = {
  projects: 'Planning an infrastructure, firewall or software rollout? Book a free call to discuss scope, timeline and handover.',
  technologies: 'Comparing open-source and commercial platforms for your environment? Book a free call to review your options.',
  industries: 'Need IT infrastructure, networking or security tailored to your industry workflows? Book a free call.',
  'security-practices': 'Have questions about our security baseline or want a review of your environment? Book a free call.',
}

/** A long-form page whose body was converted from the previous site (projects, technologies, legal ...). */
export default function ContentPage({ slug, crumb, cta = true }: { slug: string; crumb: string; cta?: boolean }) {
  const d = docs[slug]
  const html = useHtml(slug)
  const h1 = d.hero.h1 ?? [d.meta.title, '']
  const HeroVisual = PAGE_HERO_VISUAL[slug]
  return (
    <Layout>
      <PageHero eyebrow={d.hero.badge || crumb} title={h1[0]} accent={h1[1] || undefined} lead={d.hero.lead ?? d.meta.description} crumbs={[{ label: crumb }]} visual={HeroVisual ? <HeroVisual className="w-full max-w-xs" /> : undefined} />
      <section className="section">
        <div className="container max-w-4xl">
          {d.hero.meta && <p className="mb-6 text-sm font-semibold text-slate-500">{d.hero.meta}</p>}
          {html ? <HtmlContent html={html} /> : <div className="min-h-[40vh]" aria-busy="true" />}
        </div>
      </section>
      {cta && <CtaBanner text={PAGE_CTA_TEXT[slug]} />}
    </Layout>
  )
}
