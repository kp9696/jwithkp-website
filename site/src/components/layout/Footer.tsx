import { Link } from 'react-router-dom'
import { MessageCircle, Mail, Phone, MapPin } from 'lucide-react'
import { Logo } from './Logo'
import { Newsletter } from './Newsletter'
import { COOKIE_SETTINGS_EVENT } from '@/components/Analytics'
import { serviceLinks, solutionLinks } from '@/content/nav'
import { site } from '@/content/site'
import { trackContactClick } from '@/lib/analytics'
import { useClientYear } from '@/lib/useHydrationSafeTime'

const resources = [
  { label: 'IT assessment', to: '/it-assessment' },
  { label: 'Insights', to: '/insights' },
  { label: 'Guides', to: '/guides' },
  { label: 'Projects', to: '/projects' },
  { label: 'Startup IT checklist', to: '/startup-it-checklist' },
  { label: 'ROI calculator', to: '/roi-calculator' },
  { label: 'Industries', to: '/industries' },
]
const legal = [
  { label: 'Privacy policy', to: '/privacy-policy' },
  { label: 'Terms and conditions', to: '/terms' },
  { label: 'Security practices', to: '/security-practices' },
]

function Col({ title, links }: { title: string; links: { label: string; to: string; external?: boolean }[] }) {
  return (
    <div>
      <h3 className="mb-4 text-xs font-semibold uppercase tracking-widest text-white">{title}</h3>
      <ul className="text-sm">
        {links.map((l) => (
          <li key={l.to}>
            {l.external ? (
              <a href={l.to} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center text-slate-300 hover:text-white">
                {l.label}
              </a>
            ) : (
              <Link to={l.to} className="inline-flex min-h-[44px] items-center text-slate-300 hover:text-white">
                {l.label}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}

export function Footer() {
  const year = useClientYear()

  return (
    <footer className="bg-navy pb-24 text-slate-300 lg:pb-0">
      <div className="container grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-sm text-sm leading-relaxed">
            <strong className="text-white">{site.tagline}</strong> IT consulting, infrastructure, cybersecurity and software development for startups and growing businesses in India.
          </p>
          <ul className="mt-4 text-sm">
            <li className="flex items-center gap-2"><Mail className="h-4 w-4 shrink-0 text-cyan2" aria-hidden="true" /><a className="inline-flex min-h-[44px] items-center hover:text-white" href={`mailto:${site.email}`} onClick={() => trackContactClick('email', 'footer')}>{site.email}</a></li>
            <li className="flex items-center gap-2"><Phone className="h-4 w-4 shrink-0 text-cyan2" aria-hidden="true" /><a className="inline-flex min-h-[44px] items-center hover:text-white" href={`tel:${site.phoneE164}`} onClick={() => trackContactClick('phone', 'footer')}>{site.phone}</a></li>
            <li className="flex min-h-[44px] items-center gap-2"><MapPin className="h-4 w-4 shrink-0 text-cyan2" aria-hidden="true" /><span>{site.address || `${site.city}, ${site.region}`}</span></li>
          </ul>
          <div className="mt-2 flex flex-wrap items-center gap-x-4 text-sm">
            <a className="inline-flex min-h-[44px] items-center hover:text-white" href={site.social.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a className="inline-flex min-h-[44px] items-center hover:text-white" href={site.social.x} target="_blank" rel="noopener noreferrer">X</a>
            <a className="inline-flex min-h-[44px] items-center gap-1 hover:text-white" href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer" onClick={() => trackContactClick('whatsapp', 'footer')}>
              <MessageCircle className="h-4 w-4" aria-hidden="true" /> WhatsApp
            </a>
          </div>
        </div>
        <Col title="IT infrastructure services" links={serviceLinks} />
        <Col title="Commercial solutions" links={[...solutionLinks, { label: 'JwithKP HRMS', to: site.hrmsUrl, external: true }]} />
        <Col title="Open-source resources" links={resources} />
      </div>
      <div className="border-t border-white/10">
        <div className="container grid gap-6 py-8 md:grid-cols-[1fr_1.2fr] md:items-start"><Newsletter /></div>
      </div>
      <div className="border-t border-white/10">
        <div className="container flex flex-col gap-3 py-6 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {year === null ? '' : `${year} `}{site.legalName}. All rights reserved.
            {site.gstin ? ` GSTIN ${site.gstin}.` : ''}
          </p>
          <ul className="flex flex-wrap gap-x-5">
            {legal.map((l) => (
              <li key={l.to}><Link to={l.to} className="inline-flex min-h-[44px] items-center hover:text-white">{l.label}</Link></li>
            ))}
            <li><button type="button" className="inline-flex min-h-[44px] items-center hover:text-white" onClick={() => window.dispatchEvent(new Event(COOKIE_SETTINGS_EVENT))}>Cookie settings</button></li>
          </ul>
        </div>
      </div>
    </footer>
  )
}
