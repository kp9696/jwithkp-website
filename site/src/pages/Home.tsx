import { Link } from 'react-router-dom'
import { trackCtaClick, trackContactClick } from '@/lib/analytics'
import { site } from '@/content/site'
import { Layout } from '@/components/layout/Layout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardTitle } from '@/components/ui/card'
import { FaqList, SectionHead } from '@/components/sections/common'
import { OpenSourceSolutionsArt, CommercialSolutionsArt } from '@/components/illustrations/SpotLibrarySolutions'
import { TechnologyEcosystemAnimation } from '@/components/sections/TechnologyEcosystemAnimation'
import { BlindSpot, ServerDown, UntestedBackup } from '@/components/illustrations/SpotLibraryJwithkp'
import { FreeCall30 } from '@/components/illustrations/SpotLibraryJwithkp2'
import { RunbookDocs } from '@/components/illustrations/SpotLibraryITSvc2'
import { QuotationPricing } from '@/components/illustrations/SpotLibraryOps'
import { CTA_LABELS } from '@/content/conventions'
import { challenges, homeFaq, homeServices, whoWeHelp, why } from '@/content/home'

const featuredServices = homeServices.filter(({ title }) =>
  ['IT Infrastructure', 'Microsoft 365 & Cloud', 'Network & Firewall', 'Cybersecurity', 'Software Development'].includes(title),
)

const featuredChallenges = challenges.filter(({ title }) =>
  ['Unreliable infrastructure', 'Security blind spots', 'Backup uncertainty'].includes(title),
)

const featuredAudiences = whoWeHelp.filter(({ title }) =>
  ['Small & Medium Businesses', 'Startups', 'Growing Companies', 'Multi-site Organizations'].includes(title),
)

const featuredWhy = why.filter(({ title }) =>
  ['One Technology Partner', 'Practical Cost Planning', 'Security and Backup Planning', 'Documentation and Handover'].includes(title),
)

export default function Home() {
  return (
    <Layout>
      <div className="home-page">
        {/* Hero */}
        <section className="bg-navy bg-[radial-gradient(ellipse_at_top_right,rgba(37,99,235,0.4),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(34,211,238,0.12),transparent_50%)]">
          <div className="container grid items-center gap-8 py-10 sm:py-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12 lg:py-20">
            <div>
              <span className="eyebrow eyebrow-dark">IT consulting and solutions in India</span>
              <h1 className="text-[2rem] font-bold leading-[1.12] tracking-[-0.02em] text-white sm:text-5xl sm:leading-[1.12] lg:text-[3.25rem] lg:leading-[1.12]">
                You focus on your business.{' '}
                <span className="text-cyan2">We take care of your IT.</span>
              </h1>
              <p className="mt-5 max-w-xl text-base leading-[1.6] text-slate-300 sm:text-lg sm:leading-[1.6]">
                From IT infrastructure and cloud to cybersecurity, networking, Microsoft 365 and custom software. Clear scope, clear documentation, and tools you are free to take with you.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild size="lg">
                  <Link to="/contact?intent=call#enquiry" onClick={() => trackCtaClick('hero', CTA_LABELS.discoveryCallCompact)}>{CTA_LABELS.discoveryCallCompact}</Link>
                </Button>
                <Button asChild size="lg" variant="onDark">
                  <Link to="/services" onClick={() => trackCtaClick('hero', 'Explore Services')}>Explore services</Link>
                </Button>
              </div>
              <p className="mt-4 text-sm text-slate-300">No-obligation consultation. Scope and price agreed in writing.</p>
            </div>

            <div>
              <TechnologyEcosystemAnimation />
            </div>
          </div>
        </section>

        {/* Worked with */}
        <div className="border-b border-slate-100 bg-white py-6">
          <div className="container">
            <p className="mb-4 text-center text-xs font-semibold uppercase tracking-widest text-slate-500">Worked with</p>
            <div className="worked-marquee relative mx-auto max-w-4xl overflow-hidden py-1">
              <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-white to-transparent sm:w-20" />
              <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-white to-transparent sm:w-20" />
              <div className="worked-marquee-track items-center">
                {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
                  <div
                    key={i}
                    aria-hidden={i > 0 || undefined}
                    className={`flex shrink-0 items-center gap-12 pr-12 sm:gap-16 sm:pr-16${i > 0 ? ' motion-reduce:hidden' : ''}`}
                  >
                    <span className="inline-flex h-12 shrink-0 items-center justify-center rounded-lg bg-slate-600 px-3.5 py-1.5 sm:h-14">
                      <img
                        src="/images/sized/client-zhivo-320.webp"
                        alt={i === 0 ? 'Zhivo Consulting' : ''}
                        width={320}
                        height={125}
                        loading="lazy"
                        decoding="async"
                        className="h-9 w-auto object-contain sm:h-10"
                      />
                    </span>
                    <img
                      src="/images/client-zerobsproducts.svg"
                      alt={i === 0 ? 'ZeroBS Products' : ''}
                      width={1080}
                      height={1080}
                      loading="lazy"
                      decoding="async"
                      className="h-12 w-auto shrink-0 object-contain sm:h-14"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Services */}
        <section className="section bg-slate-50">
          <div className="container">
            <SectionHead eyebrow="Services" title="Complete IT solutions" accent="for your business">
              From setting up your first server to deploying enterprise security monitoring — we provide the technology services your business needs to run reliably.
            </SectionHead>
            <ul className="divide-y divide-slate-200 border-y border-slate-200">
              {featuredServices.map((s) => (
                <li key={s.title} className="flex flex-col gap-2 py-5 sm:flex-row sm:items-baseline sm:gap-10">
                  <h3 className="text-base font-semibold text-navy sm:w-56 sm:shrink-0">{s.title}</h3>
                  <p className="flex-1 text-base leading-[1.6] text-slate-600">{s.text}</p>
                  <Link to={s.to} className="shrink-0 text-sm font-semibold text-brand hover:underline">View {s.title}</Link>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-center">
              <Button asChild variant="secondary">
                <Link to="/services">View all services</Link>
              </Button>
            </p>
          </div>
        </section>

        {/* IT Assessment CTA */}
        <section className="bg-brand/5 border-y border-brand/15">
          <div className="container flex flex-col items-center gap-4 py-8 text-center sm:flex-row sm:justify-between sm:text-left">
            <div>
              <p className="font-semibold text-navy">Not sure where your IT stands?</p>
              <p className="mt-1 text-sm text-slate-600">Get a written review of your infrastructure, security, Microsoft 365 and backup — with prioritized recommendations.</p>
            </div>
            <Button asChild size="lg" className="shrink-0">
              <Link to="/it-assessment">{CTA_LABELS.assessment}</Link>
            </Button>
          </div>
        </section>

        {/* Business Challenges (2-col split on desktop) */}
        <section className="section bg-white">
          <div className="container grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-12">
            <div>
              <SectionHead center={false} eyebrow="Common IT challenges" title="Is your IT holding" accent="your business back?">
                Businesses rely on IT every day. When something is missing, broken or not set up properly, it creates friction, risk and cost that compounds over time.
              </SectionHead>
              <Button asChild variant="secondary">
                <Link to="/it-assessment" onClick={() => trackCtaClick('challenges', 'Get a quick IT check')}>
                  Get a quick IT check
                </Link>
              </Button>
              <div className="mt-8 border-t border-slate-100 pt-6">
                <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-slate-500">Who we help</p>
                <div className="flex flex-wrap gap-2">
                  {featuredAudiences.map((w) => (
                    <span key={w.title} className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm font-medium text-slate-700">
                      {w.title}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <ul className="space-y-4">
              {featuredChallenges.map((c, idx) => {
                const Art = idx === 0 ? ServerDown : idx === 1 ? BlindSpot : UntestedBackup
                return (
                  <li key={c.title} className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-5">
                    <span className="h-16 w-16 shrink-0" aria-hidden="true">
                      <Art className="h-full w-full" />
                    </span>
                    <div>
                      <h3 className="mb-1 text-base font-semibold text-navy">{c.title}</h3>
                      <p className="text-base leading-[1.6] text-slate-600">{c.text}</p>
                    </div>
                  </li>
                )
              })}
            </ul>
          </div>
        </section>

        {/* How we work */}
        <section className="section bg-slate-50">
          <div className="container">
            <SectionHead eyebrow="How we work" title="Simple, transparent" accent="delivery">
              Clear steps from the first conversation to a documented setup your team owns.
            </SectionHead>
            <div className="grid gap-6 md:grid-cols-3">
              {[
                { step: '01', Art: FreeCall30, title: 'Free 30-min call', text: 'Understand your setup and goals.' },
                { step: '02', Art: QuotationPricing, title: 'Written scope & price', text: 'Clear deliverables, zero surprises.' },
                { step: '03', Art: RunbookDocs, title: 'Build, document & hand over', text: 'Clean setup you own completely.' },
              ].map((item) => (
                <Card key={item.step}>
                  <CardContent>
                    <div className="mb-3 h-16 w-16" aria-hidden="true">
                      <item.Art className="h-full w-full" />
                    </div>
                    <span className="inline-block text-xs font-semibold uppercase tracking-widest text-brand">{item.step}</span>
                    <CardTitle className="mt-2 mb-2">{item.title}</CardTitle>
                    <p className="text-base leading-[1.6] text-slate-600">{item.text}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Why JwithKP */}
        <section className="section bg-navy text-slate-300">
          <div className="container">
            <SectionHead dark eyebrow="Why JwithKP Technology" title="Technology should solve business problems," accent="not create new ones" />
            <ul className="divide-y divide-white/10 border-y border-white/10">
              {featuredWhy.map((w) => (
                <li key={w.title} className="flex flex-col gap-2 py-5 sm:flex-row sm:items-baseline sm:gap-10">
                  <h3 className="text-base font-semibold text-white sm:w-56 sm:shrink-0">{w.title}</h3>
                  <p className="text-base leading-[1.6] text-slate-300">{w.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Open source vs commercial */}
        <section className="section bg-white">
          <div className="container">
            <SectionHead eyebrow="Open source & commercial" title="The right technology." accent="The right investment.">
              We help businesses choose between open-source and commercial technology based on their requirements, security, scalability and budget.
            </SectionHead>
            <div className="grid gap-6 md:grid-cols-2">
              {[
                {
                  icon: 'GitMerge',
                  Art: OpenSourceSolutionsArt,
                  title: 'Open-source solutions',
                  sub: 'Flexible & cost-effective',
                  flexibility: 'More control over self-hosted or cloud servers without per-seat software lock-in.',
                  licensing: 'No per-user license fees; optional vendor support or managed maintenance.',
                  bestFor: 'Teams wanting clearer long-term software costs and direct data ownership.',
                  items: ['Proxmox VE', 'pfSense / OPNsense', 'Zabbix', 'Wazuh', 'Nextcloud', 'GLPI'],
                  to: '/solutions/open-source',
                  cta: 'Explore open-source solutions',
                },
                {
                  icon: 'Building2',
                  Art: CommercialSolutionsArt,
                  title: 'Commercial technology implementation & support',
                  sub: 'Deployment, migration, troubleshooting and support',
                  flexibility: 'Cloud and enterprise ecosystems with native vendor integrations.',
                  licensing: 'Subscription or hardware licensing billed per user/device, plus agreed implementation scope.',
                  bestFor: 'Organizations standardizing on Microsoft 365, Google Workspace, Azure, or enterprise firewalls.',
                  items: ['Microsoft Azure', 'Microsoft 365', 'Google Workspace', 'VMware', 'Fortinet', 'Sophos', 'Cisco'],
                  to: '/solutions/commercial',
                  cta: 'Explore commercial solutions',
                },
              ].map((c) => (
                <Card key={c.title} className="flex flex-col">
                  <CardContent className="flex flex-1 flex-col">
                    <div className="flex items-center gap-3">
                      <div className="h-14 w-14 shrink-0" aria-hidden="true">
                        <c.Art className="h-full w-full" />
                      </div>
                      <div>
                        <CardTitle className="mb-1">{c.title}</CardTitle>
                        <p className="text-sm text-slate-600">{c.sub}</p>
                      </div>
                    </div>
                    <dl className="mt-5 divide-y divide-slate-100 border-y border-slate-100 text-sm">
                      <div className="py-3">
                        <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">Flexibility &amp; cost</dt>
                        <dd className="mt-1 text-base leading-[1.6] text-slate-700">{c.flexibility}</dd>
                      </div>
                      <div className="py-3">
                        <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">Licensing &amp; support</dt>
                        <dd className="mt-1 text-base leading-[1.6] text-slate-700">{c.licensing}</dd>
                      </div>
                      <div className="py-3">
                        <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">Best for</dt>
                        <dd className="mt-1 text-base leading-[1.6] text-slate-700">{c.bestFor}</dd>
                      </div>
                      <div className="py-3">
                        <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">Tools covered</dt>
                        <dd className="mt-2 flex flex-wrap gap-2">
                          {c.items.map((i) => <span key={i} className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-sm font-medium text-slate-700">{i}</span>)}
                        </dd>
                      </div>
                    </dl>
                    <Link to={c.to} className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-brand hover:underline">
                      {c.cta}
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
            <p className="mx-auto mt-6 max-w-3xl text-center text-sm leading-relaxed text-slate-600">
              JwithKP Technology is an independent IT consultancy and is not an authorized partner of these commercial vendors. All trademarks belong to their respective owners.
            </p>
          </div>
        </section>

        {/* FAQ */}
        <section className="section bg-slate-50">
          <div className="container">
            <SectionHead eyebrow="FAQ" title="Questions we" accent="often hear">
              Short, honest answers. If yours is not here, ask on a free call.
            </SectionHead>
            <FaqList items={homeFaq} />
            <p className="mt-6 text-center text-sm text-slate-600">
              Still have questions?{' '}
              <a
                href={`https://wa.me/${site.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackContactClick('whatsapp', 'faq')}
                className="inline-flex items-center gap-1 font-semibold text-brand hover:underline"
              >
                Ask us on WhatsApp
              </a>
            </p>
          </div>
        </section>

        <section className="bg-navy">
          <div className="container flex flex-col items-stretch gap-5 py-10 sm:flex-row sm:items-center sm:justify-between">
            <div className="text-center sm:text-left">
              <h2 className="text-2xl font-semibold leading-[1.2] text-white sm:text-3xl sm:leading-[1.2]">Need help planning your IT?</h2>
              <p className="mt-1.5 text-base leading-[1.6] text-slate-300">Book a free 30-minute call or estimate your IT costs.</p>
            </div>
            <div className="grid w-full grid-cols-1 gap-3 sm:flex sm:w-auto sm:shrink-0 sm:flex-wrap sm:justify-end">
              <Button asChild size="lg" variant="accent" className="w-full sm:w-auto">
                <Link to="/contact?intent=call#enquiry" onClick={() => trackCtaClick('bottom_cta', CTA_LABELS.discoveryCall)}>{CTA_LABELS.discoveryCall}</Link>
              </Button>
              <Button asChild size="lg" variant="onDark" className="w-full sm:w-auto">
                <Link to="/it-cost-estimator" onClick={() => trackCtaClick('bottom_cta', CTA_LABELS.estimator)}>{CTA_LABELS.estimator}</Link>
              </Button>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  )
}
