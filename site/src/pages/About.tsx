import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Layout } from '@/components/layout/Layout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardTitle } from '@/components/ui/card'
import { CtaBanner, PageHero, SectionHead } from '@/components/sections/common'
import { CloudSync, CodeEditor, Firewall } from '@/components/illustrations/SpotLibraryIT'
import { BackupRestore, Containers } from '@/components/illustrations/SpotLibraryIT2'
import { AssessmentReview, OnePartner } from '@/components/illustrations/SpotLibraryJwithkp'
import { RunbookDocs } from '@/components/illustrations/SpotLibraryITSvc2'
import { site } from '@/content/site'

const values = [
  {
    Art: AssessmentReview,
    title: 'Clarity before code or configuration',
    text: 'We start by learning how your team works, where bottlenecks sit and which risks matter most. Every recommendation ties back to a real business need.',
  },
  {
    Art: Containers,
    title: 'Pragmatic architecture',
    text: 'We favor simple, reliable and affordable setups over bloated stacks and lock-in. That covers infrastructure, cloud, networking, security, virtualization, backup and disaster recovery, and custom development.',
  },
  {
    Art: RunbookDocs,
    title: 'Accountable execution',
    text: 'From the first IT assessment and migration plan through monitoring and business-hours support, you get direct, structured follow-through.',
  },
]


const promises = [
  { svg: '/images/icons/it-services/no-lock-in-icon-rich.svg', title: 'No lock-in', text: 'At handover you get every configuration, runbook and admin login, so you never depend on us.' },
  { svg: '/images/icons/it-services/no-unnecessary-tools-icon-rich.svg', title: 'No unnecessary tools', text: 'We only recommend what your stage and budget need. If a free or cheaper option does the job, we say so.' },
  { svg: '/images/icons/it-services/no-borrowed-proof-icon-rich.svg', title: 'No borrowed proof', text: 'We do not invent client logos or testimonials. Delivered projects are listed on the Projects page, and scenarios there are marked as illustrations.' },
  { svg: '/images/icons/it-services/no-overpromising-icon-rich.svg', title: 'No overpromising', text: 'We do not promise zero incidents. First response is within 24 business hours (Monday to Saturday, 10 AM to 7 PM IST). We commit only to what your agreement states.' },
]

const audiences = [
  { svg: '/images/icons/it-services/getting-started-icon-rich.svg', title: 'Early-stage startups', text: 'Build secure, cost-conscious IT foundations without unnecessary complexity.' },
  { svg: '/images/icons/it-services/scale-icon-rich.svg', title: 'Growing businesses', text: 'Scale infrastructure, cloud and business systems as your organization expands.' },
  { svg: '/images/icons/it-services/modernize-icon-rich.svg', title: 'Established businesses', text: 'Modernize existing systems, strengthen security and improve IT operations.' },
  { svg: '/images/icons/it-services/founders-icon-rich.svg', title: 'Founders without an IT team', text: 'Get experienced technical guidance without building a full internal IT department.' },
  { svg: '/images/icons/it-services/operations-icon-rich.svg', title: 'Operations teams', text: 'Improve the reliability, visibility and management of business technology.' },
  { svg: '/images/icons/platform-and-it/cloud-infrastructure-icon-rich.svg', title: 'Internal IT teams', text: 'Get specialist support for infrastructure, security, migration and modernization projects.' },
]

const techLayers = [
  { Art: CloudSync, label: 'Cloud & infrastructure', sub: 'Azure · AWS · Proxmox' },
  { Art: Firewall, label: 'Network & security', sub: 'Firewall · VPN · Monitoring' },
  { Art: BackupRestore, label: 'Backup & recovery', sub: 'Backup · Restore · Runbooks' },
  { Art: CodeEditor, label: 'Apps & software', sub: 'Web · ERP · Custom builds' },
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
        title="Built for reliability,"
        accent="not guesswork"
        lead="We help businesses build reliable IT environments through practical engineering, clear documentation and founder-led technical delivery. We work remotely across India and internationally, with on-site engagements by arrangement."
        crumbs={[{ label: 'About' }]}
        visual={<OnePartner className="w-full max-w-[240px]" />}
      >
        <Button asChild size="lg" variant="accent">
          <Link to="/it-assessment">Request an IT assessment <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
        </Button>
      </PageHero>

      {/* ── 2. Who We Are ── */}
      <section className="section overflow-x-clip">
        <div className="container grid items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="eyebrow">Who we are</span>
            <h2 className="h2">Technology that works <span className="text-brand">around your business</span></h2>
            <p className="lead mt-4">
              Whether you are launching a venture, fixing{' '}
              <Link to="/services/it-infrastructure" className="font-semibold text-brand hover:underline">core infrastructure</Link>,
              moving to the cloud or building custom software, we focus on practical engineering and clear documentation. You get a setup your team can run and maintain long after we finish.
            </p>
            <p className="mt-4 text-slate-600">
              We help you make informed technology decisions and build IT that supports your operations and growth. We explain each choice in plain words. We recommend{' '}
              <Link to="/solutions/commercial" className="font-semibold text-brand hover:underline">commercial solutions</Link>{' '}
              such as <Link to="/blog-how-to-setup-microsoft-365-in-your-organization" className="font-semibold text-brand hover:underline">Microsoft 365</Link>,{' '}
              <Link to="/blog-deploy-fortigate-firewall-smb-200-users" className="font-semibold text-brand hover:underline">Fortinet</Link>{' '}
              or Cisco when they fit, and{' '}
              <Link to="/solutions/open-source" className="font-semibold text-brand hover:underline">open-source solutions</Link>{' '}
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
                  <div className="mb-4 h-16 w-16" aria-hidden="true">
                    <v.Art className="h-full w-full" />
                  </div>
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
            Startups, small businesses and operations teams that need practical technical advice without a full internal team.
          </SectionHead>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {audiences.map((a) => (
              <Card key={a.title} className="h-full">
                <CardContent className="flex h-full items-start gap-4">
                  <img src={a.svg} alt="" aria-hidden="true" width={48} height={48} loading="lazy" decoding="async" className="h-12 w-12 shrink-0 object-contain" />
                  <div>
                    <CardTitle className="text-base">{a.title}</CardTitle>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">{a.text}</p>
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
              <div className="flex flex-col sm:flex-row sm:gap-3"><dt className="w-28 shrink-0 font-medium text-navy">Location</dt><dd>{site.city}, {site.region}</dd></div>
              <div className="flex flex-col sm:flex-row sm:gap-3"><dt className="w-28 shrink-0 font-medium text-navy">Email</dt><dd><a href={`mailto:${site.email}`} className="text-brand hover:underline">{site.email}</a></dd></div>
              <div className="flex flex-col sm:flex-row sm:gap-3"><dt className="w-28 shrink-0 font-medium text-navy">Phone</dt><dd><a href={`tel:${site.phoneE164}`} className="text-brand hover:underline">{site.phone}</a></dd></div>
              {site.gstin && <div className="flex flex-col sm:flex-row sm:gap-3"><dt className="w-28 shrink-0 font-medium text-navy">GSTIN</dt><dd>{site.gstin}</dd></div>}
              {site.address && <div className="flex flex-col sm:flex-row sm:gap-3"><dt className="w-28 shrink-0 font-medium text-navy">Address</dt><dd>{site.address}</dd></div>}
            </dl>
          </div>
        </div>
      </section>

      <CtaBanner text="Want a clear plan for your IT? Book a free call to talk through your infrastructure, security or software goals." />
    </Layout>
  )
}
