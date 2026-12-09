import { Link } from 'react-router-dom'
import { trackCtaClick } from '@/lib/analytics'
import { ArrowRight } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { Layout } from '@/components/layout/Layout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardTitle } from '@/components/ui/card'
import { Icon } from '@/components/Icon'
import { FaqList, SectionHead } from '@/components/sections/common'
import { TechnologyEcosystemAnimation } from '@/components/sections/TechnologyEcosystemAnimation'
import { challenges, homeFaq, homeServices, whoWeHelp, why } from '@/content/home'

const featuredServices = homeServices.filter(({ title }) =>
  ['IT Infrastructure', 'Cloud & Microsoft 365', 'Network & Firewall', 'Cybersecurity', 'Software Development'].includes(title),
)

const featuredChallenges = challenges.filter(({ title }) =>
  ['Unreliable infrastructure', 'Security blind spots', 'Backup uncertainty'].includes(title),
)

const featuredAudiences = whoWeHelp.filter(({ title }) =>
  ['Small & Medium Businesses', 'Startups', 'Growing Companies', 'Multi-site Organizations'].includes(title),
)

const featuredWhy = why.filter(({ title }) =>
  ['One Technology Partner', 'Practical Cost Planning', 'Security Built In', 'Fully Documented'].includes(title),
)

export default function Home() {
  const rm = useReducedMotion()
  return (
    <Layout>
      <div className="home-page">
      {/* Hero */}
      <section className="bg-navy bg-[radial-gradient(ellipse_at_top_right,rgba(37,99,235,0.4),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(34,211,238,0.12),transparent_50%)]">
        <div className="container grid items-center gap-8 py-10 sm:py-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12 lg:py-20">
          <div>
            <span className="eyebrow eyebrow-dark">IT consulting &amp; solutions · India</span>
            <h1 className="text-3xl leading-tight text-white sm:text-5xl lg:text-[3.25rem] lg:leading-tight">
              You Focus on Your Business.{' '}
              <span className="text-cyan2">We Take Care of Your IT.</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              From IT infrastructure and cloud solutions to cybersecurity, networking, Microsoft 365 and software development — JwithKP helps businesses build reliable, secure technology environments.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link to="/services" onClick={() => trackCtaClick('hero', 'Explore Services')}>Explore Services <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
              </Button>
              <Button asChild size="lg" variant="onDark">
                <Link to="/contact" onClick={() => trackCtaClick('hero', "Let's Talk IT")}>Let's Talk IT</Link>
              </Button>
            </div>
            <p className="mt-4 text-sm text-slate-400">Free consultation · No obligation · Scope and price agreed in writing</p>
          </div>

          <div>
            <TechnologyEcosystemAnimation />
          </div>
        </div>
      </section>

      {/* Worked with */}
      <div className="border-b border-slate-100 bg-white py-6">
        <div className="container">
          <p className="mb-5 text-center text-xs font-semibold uppercase tracking-wider text-slate-400">Worked with</p>
          <div className="mx-auto grid max-w-3xl gap-4 sm:grid-cols-2">
            <div className="flex flex-col items-center gap-2 rounded-xl border border-slate-200 bg-slate-50/60 p-4 text-center">
              <img src="/images/sized/client-zhivo-320.webp" alt="Zhivo Consulting" className="h-9 w-auto opacity-80 grayscale transition duration-200 hover:opacity-100 hover:grayscale-0" />
              <p className="text-xs font-semibold text-navy">Zhivo Consulting</p>
              <span className="text-xs text-slate-600">Website development, Microsoft 365 &amp; business email setup</span>
            </div>
            <div className="flex flex-col items-center gap-2 rounded-xl border border-slate-200 bg-slate-50/60 p-4 text-center">
              <img src="/images/client-zerobsproducts.svg" alt="ZeroBS Products" className="h-9 w-auto opacity-80 grayscale transition duration-200 hover:opacity-100 hover:grayscale-0" />
              <p className="text-xs font-semibold text-navy">ZeroBS Products</p>
              <span className="text-xs text-slate-600">End-to-end B2C e-commerce app, hosting &amp; business email setup</span>
            </div>
          </div>
          <p className="mt-4 text-center text-xs">
            <Link to="/projects" className="inline-flex items-center gap-1 font-semibold text-brand hover:underline">
              See example scenarios &amp; problems we solve <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </p>
        </div>
      </div>

      {/* Services */}
      <section className="section bg-slate-50">
        <div className="container">
          <SectionHead eyebrow="Services" title="Complete IT solutions" accent="for your business">
            From setting up your first server to deploying enterprise security monitoring — we provide the technology services your business needs to run reliably.
          </SectionHead>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-5">
            {featuredServices.map((s) => (
              <motion.div key={s.title} whileHover={rm ? {} : { y: -4 }} transition={{ duration: 0.15 }}>
                <Card className="h-full">
                  <CardContent className="flex h-full flex-col p-4 sm:p-6">
                    <span className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-brand/10 text-brand sm:h-11 sm:w-11">
                      <Icon name={s.icon} className="h-4 w-4 sm:h-5 sm:w-5" />
                    </span>
                    <CardTitle className="text-sm sm:text-base">{s.title}</CardTitle>
                    <p className="mt-2 flex-1 text-xs leading-relaxed text-slate-600 sm:text-sm">{s.text}</p>
                    <Link to={s.to} className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-brand hover:underline sm:text-sm">
                      Learn more<span className="sr-only"> about {s.title}</span> <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
          <p className="mt-6 text-center text-sm text-slate-600">
            Facing any of these IT challenges?{' '}
            <Link to="/contact" onClick={() => trackCtaClick('challenges', "Let's discuss how we can help")} className="inline-flex items-center gap-1 font-semibold text-brand hover:underline">
              Let&apos;s discuss how we can help <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </p>
          <p className="mt-8 text-center">
            <Button asChild variant="secondary">
              <Link to="/services">View all services <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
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
            <Link to="/it-assessment">Request an IT Assessment <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
          </Button>
        </div>
      </section>

      {/* Business Challenges */}
      <section className="section bg-white">
        <div className="container">
          <SectionHead eyebrow="Common IT challenges" title="Is your IT holding" accent="your business back?">
            Businesses rely on IT every day. When something is missing, broken or not set up properly, it creates friction, risk and cost that compounds over time.
          </SectionHead>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {featuredChallenges.map((c) => (
              <div key={c.title} className="rounded-2xl border border-orange-100 bg-orange-50/60 p-4 sm:p-6">
                <span className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-orange-100 text-orange-600 sm:h-11 sm:w-11">
                  <Icon name={c.icon} className="h-4 w-4 sm:h-5 sm:w-5" />
                </span>
                <h3 className="mb-2 text-sm font-semibold text-navy sm:text-base">{c.title}</h3>
                <p className="text-xs leading-relaxed text-slate-600 sm:text-sm">{c.text}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-center text-sm text-slate-600">
            Facing any of these IT challenges?{' '}
            <Link to="/contact" onClick={() => trackCtaClick('challenges', "Let's discuss how we can help")} className="inline-flex items-center gap-1 font-semibold text-brand hover:underline">
              Let&apos;s discuss how we can help <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </p>
          <div className="mt-10 border-t border-slate-100 pt-8">
            <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-500">Who we help</p>
            <div className="flex flex-wrap gap-2">
              {featuredAudiences.map((w) => (
                <span key={w.title} className="rounded-full border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-700">
                  {w.title}
                </span>
              ))}
            </div>
            <p className="mt-6 text-center">
              <Button asChild variant="secondary">
                <Link to="/contact">Talk to us about your business <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
              </Button>
            </p>
          </div>
        </div>
      </section>

      {/* Why JwithKP */}
      <section className="section bg-navy text-slate-300">
        <div className="container">
          <SectionHead dark eyebrow="Why JwithKP Technology" title="Technology should solve business problems," accent="not create new ones" />
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-5">
            {featuredWhy.map((w) => (
              <div key={w.title} className="rounded-2xl border border-white/10 bg-white/5 p-4 sm:p-6">
                <span className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-cyan2/15 text-cyan2 sm:mb-4 sm:h-11 sm:w-11">
                  <Icon name={w.icon} className="h-4 w-4 sm:h-5 sm:w-5" />
                </span>
                <h3 className="text-sm font-semibold text-white sm:text-lg">{w.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-400 sm:text-sm">{w.text}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-center text-sm text-slate-600">
            Facing any of these IT challenges?{' '}
            <Link to="/contact" onClick={() => trackCtaClick('challenges', "Let's discuss how we can help")} className="inline-flex items-center gap-1 font-semibold text-brand hover:underline">
              Let&apos;s discuss how we can help <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </p>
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
              { icon: 'GitMerge', title: 'Open-source solutions', sub: 'Flexible & cost-effective', items: ['Proxmox VE', 'pfSense / OPNsense', 'Zabbix', 'Wazuh', 'Nextcloud', 'GLPI'], note: 'Licensing and support costs depend on the selected product and deployment.', to: '/solutions/open-source', cta: 'Explore open-source solutions' },
              { icon: 'Building2', title: 'Commercial solutions', sub: 'Enterprise support', items: ['Microsoft Azure', 'Microsoft 365', 'Google Workspace', 'VMware', 'Fortinet', 'Sophos', 'Cisco'], note: 'Licensed platforms with vendor support and enterprise capabilities.', to: '/solutions/commercial', cta: 'Explore commercial solutions' },
            ].map((c) => (
              <Card key={c.title}>
                <CardContent>
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand/10 text-brand">
                      <Icon name={c.icon} className="h-5 w-5" />
                    </span>
                    <div>
                      <CardTitle>{c.title}</CardTitle>
                      <p className="text-sm text-slate-500">{c.sub}</p>
                    </div>
                  </div>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {c.items.map((i) => <li key={i} className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-sm font-medium text-slate-700">{i}</li>)}
                  </ul>
                  <p className="mt-4 text-sm text-slate-500">{c.note}</p>
                  <Link to={c.to} className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand hover:underline">
                    {c.cta} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
          <p className="mt-6 text-center text-sm text-slate-600">
            Facing any of these IT challenges?{' '}
            <Link to="/contact" onClick={() => trackCtaClick('challenges', "Let's discuss how we can help")} className="inline-flex items-center gap-1 font-semibold text-brand hover:underline">
              Let&apos;s discuss how we can help <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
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
            <Link to="/contact" onClick={() => trackCtaClick('faq', "Let's talk IT")} className="inline-flex items-center gap-1 font-semibold text-brand hover:underline">
              Let&apos;s talk IT <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </p>
        </div>
      </section>

      <section className="bg-navy">
        <div className="container flex flex-col items-center gap-4 py-8 text-center sm:flex-row sm:justify-between sm:text-left">
          <div>
            <h2 className="text-xl font-semibold text-white">Need help planning your IT?</h2>
            <p className="mt-1 text-sm text-slate-300">Book a free 30-minute call or estimate your IT costs.</p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            <Button asChild size="lg" variant="accent">
              <Link to="/contact" onClick={() => trackCtaClick('bottom_cta', "Let's Talk IT")}>Let&apos;s Talk IT <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            </Button>
            <Button asChild size="lg" variant="onDark">
              <Link to="/it-cost-estimator" onClick={() => trackCtaClick('bottom_cta', 'Estimate IT cost')}>Estimate IT cost</Link>
            </Button>
          </div>
        </div>
      </section>
      </div>
    </Layout>
  )
}
