import { Link } from 'react-router-dom'
import { ArrowRight, Briefcase, Building2, Cloud, Network, Rocket, Settings, ShieldCheck, Terminal, TrendingUp } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { Layout } from '@/components/layout/Layout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardTitle } from '@/components/ui/card'
import { Icon } from '@/components/Icon'
import { PageHero, SectionHead } from '@/components/sections/common'
import { site } from '@/content/site'

const values = [
  {
    icon: 'Search',
    title: 'Clarity Before Code or Configuration',
    text: 'We start by understanding how your team actually works, where bottlenecks live, and what risks matter most—so every recommendation ties back to real business needs.',
  },
  {
    icon: 'Layers',
    title: 'Pragmatic Architecture',
    text: 'We favor clean, resilient, cost-aware setups over bloated stacks or unnecessary lock-in, spanning infrastructure, cloud, networking, security, virtualization, backup/DR, and custom development.',
  },
  {
    icon: 'ClipboardList',
    title: 'Accountable Execution',
    text: 'From initial assessment and migration planning to ongoing monitoring and support, you get direct, structured follow-through rather than vague handoffs.',
  },
]

const steps = [
  {
    num: '01',
    icon: 'SearchCheck',
    title: 'Assess & Prioritize',
    text: 'Review your current setup, identify single points of failure and quick wins, and map out what needs attention first.',
  },
  {
    num: '02',
    icon: 'Workflow',
    title: 'Architect & Implement',
    text: 'Build, migrate, or modernize infrastructure, networks, cloud environments, or applications with minimal disruption.',
  },
  {
    num: '03',
    icon: 'Activity',
    title: 'Operate & Evolve',
    text: 'Keep systems healthy through proactive monitoring, structured backups, and responsive support as your business scales.',
  },
]

const pillars = [
  { icon: 'Server', title: 'Infrastructure', text: 'Servers, cloud, virtualization, networks and backup, built and managed.', to: '/services/it-infrastructure' },
  { icon: 'ShieldCheck', title: 'Security', text: 'Firewalls, monitoring, access control and data protection.', to: '/services/cybersecurity' },
  { icon: 'Terminal', title: 'Development', text: 'Custom applications, websites, ERP and HRMS.', to: '/services/software-development' },
  { icon: 'Headset', title: 'Support', text: 'Managed IT, AMC and ongoing technical assistance.', to: '/services/managed-it' },
]

const promises = [
  { icon: 'Lock', title: 'No lock-in', text: 'You keep every configuration, runbook and admin access. Credentials are handed over securely at the end of the project.' },
  { icon: 'Scale', title: 'No unnecessary tools', text: 'We only recommend what your stage and budget need. If a free or cheaper option does the job, we say so.' },
  { icon: 'Info', title: 'No borrowed proof', text: 'We have no client logos or testimonials to show yet, so we show none. Our example scenarios are clearly labelled as illustrations, not past results.' },
  { icon: 'Headset', title: 'No overpromising', text: 'We do not promise that nothing will ever go wrong, and we do not run a 24x7 security operations centre. We write what we can do into your agreement.' },
]

const audiences = [
  { Icon: Rocket, title: 'Startups', text: 'Build the right IT foundation from day one without over-engineering.' },
  { Icon: Building2, title: 'Small & Medium Businesses', text: 'Scale technology reliably as headcount and complexity grow.' },
  { Icon: TrendingUp, title: 'Growing Enterprises', text: 'Modernize, secure and document existing environments.' },
  { Icon: Briefcase, title: 'Business Owners & Founders', text: 'Senior technical judgment without building a full internal team.' },
  { Icon: Settings, title: 'IT & Operations Teams', text: 'A capable partner for projects, overflow work and specialist areas.' },
]

const techLayers = [
  { Icon: Cloud, label: 'Cloud & Infrastructure', sub: 'Azure · AWS · Proxmox' },
  { Icon: Network, label: 'Network & Security', sub: 'Firewall · VPN · Monitoring' },
  { Icon: ShieldCheck, label: 'Backup & Recovery', sub: 'Tested · Documented · Ready' },
  { Icon: Terminal, label: 'Apps & Software', sub: 'Web · ERP · Custom builds' },
]

function TechLayersVisual() {
  const rm = useReducedMotion()
  return (
    <div className="space-y-3">
      {techLayers.map((item, i) => (
        <motion.div
          key={item.label}
          initial={{ opacity: 0, x: rm ? 0 : 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={rm ? { duration: 0.15 } : { delay: i * 0.1, duration: 0.5, ease: 'easeOut' }}
          className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-card"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand/10 text-brand">
            <item.Icon className="h-5 w-5" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <p className="font-semibold text-navy">{item.label}</p>
            <p className="text-xs text-slate-500">{item.sub}</p>
          </div>
          <span className="ml-auto flex h-2 w-2 shrink-0 rounded-full bg-green-400" aria-hidden="true" />
        </motion.div>
      ))}
    </div>
  )
}

export default function About() {
  const rm = useReducedMotion()
  return (
    <Layout>
      {/* ── 1. Hero ── */}
      <PageHero
        eyebrow="About JwithKP Technology"
        title="Built for Reliability,"
        accent="Not Guesswork"
        lead="Most growing businesses don't have an IT problem—they have an operational visibility problem. Systems get added one project at a time, cloud bills creep up quietly, backups go untested until something breaks, and teams spend half their week patching fires instead of shipping work. JwithKP Technology helps organizations untangle that complexity and run dependable, well-structured technology environments."
        crumbs={[{ label: 'About' }]}
      >
        <Button asChild size="lg" variant="accent">
          <Link to="/it-assessment">Start an IT Assessment <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
        </Button>
        <Button asChild size="lg" variant="onDark">
          <Link to="/contact">Talk to Our Team</Link>
        </Button>
      </PageHero>

      {/* ── 2. Who We Are ── */}
      <section className="section">
        <div className="container grid items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="eyebrow">Who we are</span>
            <h2 className="h2">Technology That Works <span className="text-brand">Around Your Business</span></h2>
            <p className="lead mt-4">
              Whether you are launching a new venture, stabilizing core infrastructure, moving workloads to the cloud, or building custom software and web platforms, we focus on practical engineering, clear documentation, and long-term maintainability.
            </p>
            <p className="mt-4 text-slate-600">
              JwithKP stands for <em>Journey with Knowledge &amp; Practice</em>. We help businesses make informed technology decisions and build reliable IT environments that support their operations and growth—recommending commercial platforms like Microsoft 365, Fortinet or Cisco when they fit, and open source like Proxmox, Wazuh or Nextcloud when it is better.
            </p>
          </div>
          <TechLayersVisual />
        </div>
      </section>

      {/* ── 3. What We Stand For ── */}
      <section className="section bg-slate-50">
        <div className="container">
          <SectionHead eyebrow="Our principles" title="What We" accent="Stand For" />
          <div className="grid gap-6 md:grid-cols-3">
            {values.map((v) => (
              <Card key={v.title}>
                <CardContent className="flex h-full flex-col">
                  <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-brand/10 text-brand">
                    <Icon name={v.icon} className="h-6 w-6" />
                  </span>
                  <CardTitle>{v.title}</CardTitle>
                  <p className="mt-3 flex-1 text-slate-600">{v.text}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4. What We Do ── */}
      <section className="section">
        <div className="container">
          <SectionHead eyebrow="What we do" title="Build. Secure." accent="Innovate." />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map((p) => (
              <Card key={p.title}>
                <CardContent>
                  <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-brand/10 text-brand">
                    <Icon name={p.icon} className="h-6 w-6" />
                  </span>
                  <CardTitle>{p.title}</CardTitle>
                  <p className="mt-2 text-slate-600">{p.text}</p>
                  <Link to={p.to} className="mt-3 inline-block text-sm font-semibold text-brand hover:underline">
                    Learn more<span className="sr-only"> about {p.title}</span>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ── 5. How We Work ── */}
      <section className="section bg-slate-50">
        <div className="container">
          <SectionHead eyebrow="How we work" title="A Practical Approach" accent="to Better IT" />
          <div className="grid gap-8 md:grid-cols-3">
            {steps.map((s, i) => (
              <motion.div
                key={s.num}
                initial={{ opacity: 0, y: rm ? 0 : 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={rm ? { duration: 0.15 } : { delay: i * 0.12, duration: 0.5, ease: 'easeOut' }}
                className="relative"
              >
                {/* Connector line on desktop */}
                {i < steps.length - 1 && (
                  <span className="absolute left-full top-6 hidden h-px w-8 -translate-y-px bg-slate-200 md:block" aria-hidden="true" />
                )}
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand text-white">
                    <span className="text-sm font-bold">{s.num}</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-navy">{s.title}</h3>
                    <p className="mt-2 text-slate-600">{s.text}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Button asChild size="lg">
              <Link to="/it-assessment">Start with an Assessment <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            </Button>
          </div>
        </div>
      </section>

      {/* ── 6. Who We Serve ── */}
      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Who we serve" title="Built for Growing Businesses" accent="and Operational Teams">
            We partner with startups, growing enterprises, and operational teams that need senior-level technical judgment without building a massive internal bureaucracy from day one—teams that value straight talk, predictable execution, and systems that work quietly in the background.
          </SectionHead>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {audiences.map((a) => (
              <Card key={a.title}>
                <CardContent className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand">
                    <a.Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <CardTitle className="text-base">{a.title}</CardTitle>
                    <p className="mt-1 text-sm text-slate-600">{a.text}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ── 7. Our Promises ── */}
      <section className="section bg-slate-50">
        <div className="container">
          <SectionHead eyebrow="Our promises" title="What we will" accent="not do" />
          <div className="grid gap-6 sm:grid-cols-2">
            {promises.map((p) => (
              <Card key={p.title}>
                <CardContent className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand">
                    <Icon name={p.icon} className="h-5 w-5" />
                  </span>
                  <div>
                    <CardTitle>{p.title}</CardTitle>
                    <p className="mt-1 text-slate-600">{p.text}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Company details */}
          <div className="mx-auto mt-10 max-w-xl rounded-2xl border border-slate-200 bg-white p-6 text-sm shadow-card">
            <h3 className="mb-3 text-base font-semibold">Company details</h3>
            <dl className="space-y-1">
              <div className="flex gap-3"><dt className="w-28 font-medium text-navy">Legal name</dt><dd>{site.legalName} (IT Consulting)</dd></div>
              {site.gstin && <div className="flex gap-3"><dt className="w-28 font-medium text-navy">GSTIN</dt><dd>{site.gstin}</dd></div>}
              {site.address && <div className="flex gap-3"><dt className="w-28 font-medium text-navy">Address</dt><dd>{site.address}</dd></div>}
            </dl>
          </div>
        </div>
      </section>

      {/* ── 8. Final CTA ── */}
      <section className="section">
        <div className="container">
          <div className="rounded-3xl bg-navy bg-[radial-gradient(ellipse_at_top_left,rgba(34,211,238,0.22),transparent_50%)] px-6 py-14 text-center sm:px-12">
            <h2 className="text-3xl text-white sm:text-4xl">Ready to Make Your IT More Reliable?</h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-300">
              Looking for a clear starting point? Start with an IT Assessment to get a prioritized view of your environment, or reach out directly to talk through what you are building or fixing next.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button asChild size="lg" variant="accent">
                <Link to="/it-assessment">Start an IT Assessment <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
              </Button>
              <Button asChild size="lg" variant="onDark">
                <Link to="/contact">Contact JwithKP</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  )
}
