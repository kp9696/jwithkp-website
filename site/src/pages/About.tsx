import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Layout } from '@/components/layout/Layout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardTitle } from '@/components/ui/card'
import { IconBadge } from '@/components/Icon'
import { CtaBanner, PageHero, SectionHead } from '@/components/sections/common'
import { CloudSync, CodeEditor, Firewall } from '@/components/illustrations/SpotLibraryIT'
import { BackupRestore } from '@/components/illustrations/SpotLibraryIT2'
import { site } from '@/content/site'

const values = [
  {
    icon: 'Search',
    title: 'Clarity before code or configuration',
    text: 'We start by understanding how your team actually works, where bottlenecks live, and what risks matter most. Every recommendation ties back to real business needs.',
  },
  {
    icon: 'Layers',
    title: 'Pragmatic architecture',
    text: 'We favor simple, reliable and affordable setups over bloated stacks or unnecessary lock-in, spanning infrastructure, cloud, networking, security, virtualization, backup and disaster recovery, and custom development.',
  },
  {
    icon: 'ClipboardList',
    title: 'Accountable execution',
    text: 'From initial assessment and migration planning through ongoing monitoring and support, you get direct, structured follow-through and care for your environment.',
  },
]


const promises = [
  { svg: '/images/icons/it-services/no-lock-in-icon-rich.svg', title: 'No lock-in', text: 'At handover you get every configuration, runbook and admin login, so you never depend on us.' },
  { svg: '/images/icons/it-services/no-unnecessary-tools-icon-rich.svg', title: 'No unnecessary tools', text: 'We only recommend what your stage and budget need. If a free or cheaper option does the job, we say so.' },
  { svg: '/images/icons/it-services/no-borrowed-proof-icon-rich.svg', title: 'No borrowed proof', text: 'We do not create client logos or fabricate testimonials. Our delivered projects are listed on the Projects page; the scenarios are marked as illustrations.' },
  { svg: '/images/icons/it-services/no-overpromising-icon-rich.svg', title: 'No overpromising', text: 'We do not guarantee zero incidents. Our monitoring follows agreed escalation windows and our first response is within 24 business hours. We state only what we can commit to in your agreement.' },
]

const audiences = [
  { svg: '/images/icons/it-services/getting-started-icon-rich.svg', title: 'Getting started', text: 'Build the right IT foundation from day one without over-engineering.' },
  { svg: '/images/icons/it-services/scale-icon-rich.svg', title: 'Scale', text: 'Scale technology reliably as headcount and complexity grow.' },
  { svg: '/images/icons/it-services/modernize-icon-rich.svg', title: 'Modernize', text: 'Modernize, secure and document existing environments.' },
  { svg: '/images/icons/it-services/founders-icon-rich.svg', title: 'Founders', text: 'Senior technical judgment without building a full internal team.' },
  { svg: '/images/icons/it-services/operations-icon-rich.svg', title: 'Operations', text: 'A capable partner for projects, overflow work and specialist areas.' },
  { svg: '/images/icons/platform-and-it/cloud-infrastructure-icon-rich.svg', title: 'Cloud & apps', text: 'Reliable cloud hosting, CI/CD, security hardening and infrastructure support.' },
]

const techLayers = [
  { Art: CloudSync, label: 'Cloud & Infrastructure', sub: 'Azure · AWS · Proxmox' },
  { Art: Firewall, label: 'Network & Security', sub: 'Firewall · VPN · Monitoring' },
  { Art: BackupRestore, label: 'Backup & Recovery', sub: 'Tested · Documented · Ready' },
  { Art: CodeEditor, label: 'Apps & Software', sub: 'Web · ERP · Custom builds' },
]

function TechLayersVisual() {
  return (
    <div className="space-y-3">
      {techLayers.map((item, i) => (
        <div
          key={item.label}
          style={{ animationDelay: `${i * 100}ms` }}
          className="tech-layer-in flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-3.5 shadow-card"
        >
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-slate-50 p-1" aria-hidden="true">
            <item.Art className="h-full w-full" />
          </span>
          <div className="min-w-0">
            <p className="font-semibold text-navy">{item.label}</p>
            <p className="text-sm text-slate-500">{item.sub}</p>
          </div>
          <span className="ml-auto flex h-2 w-2 shrink-0 rounded-full bg-green-400" aria-hidden="true" />
        </div>
      ))}
    </div>
  )
}

export default function About() {
  return (
    <Layout>
      {/* ── 1. Hero ── */}
      <PageHero
        eyebrow="About JwithKP Technology"
        title="Built for Reliability,"
        accent="Not Guesswork"
        lead="JwithKP Technology helps startups and growing businesses in India build reliable IT infrastructure, cloud and security. Request an IT Assessment or book a free call."
        crumbs={[{ label: 'About' }]}
      >
        <Button asChild size="lg" variant="accent">
          <Link to="/it-assessment">Request an IT Assessment <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
        </Button>
      </PageHero>

      {/* ── 2. Who We Are ── */}
      <section className="section overflow-x-clip">
        <div className="container grid items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="eyebrow">Who we are</span>
            <h2 className="h2">Technology that works <span className="text-brand">around your business</span></h2>
            <p className="lead mt-4">
              Whether you are launching a new venture, stabilizing{' '}
              <Link to="/services/it-infrastructure" className="font-semibold text-brand hover:underline">core infrastructure</Link>,
              moving workloads to the cloud, or building custom software and web platforms, we focus on practical engineering, clear documentation, and long-term maintainability. At JwithKP, knowledge drives decisions and we deliver reliable IT environments that support your operations and growth.
            </p>
            <p className="mt-4 text-slate-600">
              JwithKP Technology focuses on knowledge-driven practice. We help businesses make informed technology decisions and build reliable IT environments that support their operations and growth. We recommend{' '}
              <Link to="/solutions/commercial" className="font-semibold text-brand hover:underline">commercial platforms</Link>{' '}
              such as <Link to="/blog-how-to-setup-microsoft-365-in-your-organization" className="font-semibold text-brand hover:underline">Microsoft 365</Link>,{' '}
              <Link to="/blog-deploy-fortigate-firewall-smb-200-users" className="font-semibold text-brand hover:underline">Fortinet</Link>{' '}
              or Cisco when they fit, and{' '}
              <Link to="/solutions/open-source" className="font-semibold text-brand hover:underline">open-source options</Link>{' '}
              like <Link to="/blog-install-proxmox-ve-bare-metal-server" className="font-semibold text-brand hover:underline">Proxmox</Link>,{' '}
              <Link to="/blog-install-configure-wazuh-siem-ubuntu-server" className="font-semibold text-brand hover:underline">Wazuh</Link>{' '}
              or <Link to="/blog-install-configure-nextcloud-ubuntu" className="font-semibold text-brand hover:underline">Nextcloud</Link>{' '}
              when they are the better choice.
            </p>
          </div>
          <div><TechLayersVisual /></div>
        </div>
      </section>

      {/* ── 3. What We Stand For + What We Won't Do ── */}
      <section className="section bg-slate-50">
        <div className="container">
          <SectionHead eyebrow="Our principles" title="What we" accent="stand for" />
          <div className="grid gap-6 md:grid-cols-3">
            {values.map((v) => (
              <Card key={v.title}>
                <CardContent className="flex h-full flex-col">
                  <IconBadge name={v.icon} size="lg" className="mb-4" />
                  <CardTitle>{v.title}</CardTitle>
                  <p className="mt-3 flex-1 text-slate-600">{v.text}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-12 border-t border-slate-200 pt-10">
            <h2 className="mb-6 text-center text-xl font-semibold text-navy">What we will not do</h2>
            <div className="grid gap-5 sm:grid-cols-2">
              {promises.map((p) => (
                <div key={p.title} className="flex items-start gap-3">
                  <img src={p.svg} alt="" aria-hidden="true" width={44} height={44} loading="lazy" decoding="async" className="h-11 w-11 shrink-0 object-contain" />
                  <div>
                    <h3 className="font-semibold text-navy">{p.title}</h3>
                    <p className="mt-1 text-sm text-slate-600">{p.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. Who We Serve ── */}
      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Who we serve" title="Built for growing businesses" accent="and operational teams">
            Startups, SMBs, and operational teams that need senior technical judgment without a full internal team.
          </SectionHead>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {audiences.map((a) => (
              <Card key={a.title}>
                <CardContent className="flex items-start gap-4">
                  <img src={a.svg} alt="" aria-hidden="true" width={52} height={52} loading="lazy" decoding="async" className="h-13 w-13 shrink-0 object-contain" />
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

      {/* ── 5. Company details ── */}
      <section className="section bg-slate-50">
        <div className="container">
          <div className="mx-auto max-w-xl rounded-2xl border border-slate-200 bg-white p-6 text-sm shadow-card">
            <h2 className="mb-3 text-base font-semibold">Company details</h2>
            <dl className="space-y-2">
              <div className="flex flex-col sm:flex-row sm:gap-3"><dt className="w-28 shrink-0 font-medium text-navy">Legal name</dt><dd>{site.legalName}</dd></div>
              <div className="flex flex-col sm:flex-row sm:gap-3"><dt className="w-28 shrink-0 font-medium text-navy">Tagline</dt><dd>{site.tagline}</dd></div>
              <div className="flex flex-col sm:flex-row sm:gap-3"><dt className="w-28 shrink-0 font-medium text-navy">Sub-tagline</dt><dd>{site.subTagline}</dd></div>
              {site.gstin && <div className="flex flex-col sm:flex-row sm:gap-3"><dt className="w-28 shrink-0 font-medium text-navy">GSTIN</dt><dd>{site.gstin}</dd></div>}
              {site.address && <div className="flex flex-col sm:flex-row sm:gap-3"><dt className="w-28 shrink-0 font-medium text-navy">Address</dt><dd>{site.address}</dd></div>}
            </dl>
          </div>
        </div>
      </section>

      <CtaBanner text="Looking for an engineering-led IT partner? Book a free call to discuss your infrastructure, security or software goals." />
    </Layout>
  )
}
