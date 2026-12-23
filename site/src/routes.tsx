import { lazy, type ReactElement } from 'react'
import type { PageMeta } from '@/lib/seo'
import { site } from '@/content/site'
import { servicePages } from '@/content/servicePages'
import Home from '@/pages/Home'
import About from '@/pages/About'
import Services from '@/pages/Services'
import ConsultancyPackages from '@/pages/ConsultancyPackages'
import ServicePage from '@/pages/ServicePage'
import Contact from '@/pages/Contact'
import NotFound from '@/pages/NotFound'
import ContentPage from '@/pages/ContentPage'
import BlogPost from '@/pages/BlogPost'
import Insights from '@/pages/Insights'
import Guides from '@/pages/Guides'
import Estimator from '@/pages/Estimator'
import Roi from '@/pages/Roi'
import Checklist from '@/pages/Checklist'
const Admin = lazy(() => import('@/pages/Admin'))
import Assessment from '@/pages/Assessment'
import { docs, postSlugs } from '@/content/docs'
import { lastmodByPath, pageMeta } from '@/content/meta'

export interface RouteDef {
  meta: PageMeta
  element: ReactElement
  lastmod: string
  /** Body files (src/content/generated/<slug>.json) that must be loaded before this page can render. */
  content?: string[]
}

const TODAY = '2026-12-02'

const LOCAL_FEATURED_META: Record<string, { alt: string; width: number; height: number }> = {
  'blog-install-proxmox-ve-bare-metal-server': {
    alt: 'Isometric Proxmox VE bare-metal server illustration with an orange virtualization layer connecting virtual machine and container nodes above the rack',
    width: 1200,
    height: 675,
  },
  'blog-install-configure-wazuh-siem-ubuntu-server': {
    alt: 'Isometric illustration of a central Wazuh SIEM server on Ubuntu receiving encrypted security telemetry from Linux, Windows, and cloud endpoints',
    width: 1200,
    height: 675,
  },
  'blog-install-configure-proxmox-backup-server': {
    alt: 'Isometric illustration of a Proxmox VE virtualization cluster sending encrypted backup chunks over TLS to a dedicated Proxmox Backup Server on Debian',
    width: 1200,
    height: 675,
  },
  'blog-install-configure-zabbix-ubuntu-server': {
    alt: 'Isometric illustration of a central Zabbix monitoring server on Ubuntu collecting metrics from Linux, Windows, and network devices',
    width: 1200,
    height: 675,
  },
  'blog-deploy-fortigate-firewall-smb-200-users': {
    alt: 'Isometric illustration of a FortiGate firewall protecting employee, guest, server, and internet network segments for a small business',
    width: 1200,
    height: 675,
  },
}

const lm = (path: string) => lastmodByPath[path] ?? TODAY

const base: RouteDef[] = [
  {
    meta: { path: '/', title: 'JwithKP Technology | IT Consulting for Startups and SMBs', description: 'We cover IT infrastructure, cloud, cybersecurity, networking, Microsoft 365 and custom software for startups and growing businesses in India. Book a free call.' },
    element: <Home />,
    lastmod: lm('/'),
  },
  {
    meta: {
      path: '/about',
      title: 'About Us: IT for Growing Businesses | JwithKP',
      description: 'We help startups and growing businesses in India build reliable IT infrastructure, cloud and security. Request an IT assessment or book a free call.',
      breadcrumbs: [{ name: 'About', path: '/about' }],
      jsonLd: [{
        '@type': 'AboutPage',
        '@id': `${site.origin}/about#aboutpage`,
        name: 'About JwithKP Technology',
        url: `${site.origin}/about`,
        isPartOf: { '@id': `${site.origin}/#website` },
        about: { '@id': `${site.origin}/#organization` },
      }],
    },
    element: <About />,
    lastmod: lm('/about'),
  },
  {
    meta: { path: '/services', title: 'Eight IT Services for Startups and SMBs | JwithKP', description: 'Eight IT services: infrastructure, cloud, networking, cybersecurity, backup, software and managed IT, using open-source or commercial tools. Book a free call.', breadcrumbs: [{ name: 'Services', path: '/services' }] },
    element: <Services />,
    lastmod: lm('/services'),
  },
  {
    meta: { path: '/contact', title: 'Contact Us: Book a Free 30-Minute Call | JwithKP', description: 'Book a free 30-minute call with the engineer who would do the work. Tell us what you are working on. First response within 24 business hours.', breadcrumbs: [{ name: 'Contact', path: '/contact' }] },
    element: <Contact />,
    lastmod: lm('/contact'),
  },
  {
    meta: { path: '/it-assessment', title: 'IT Assessment: A Written Review of Your IT | JwithKP', description: 'We review your IT environment and give you a written summary of what works, what is a risk and what to fix first. Request an IT assessment.', breadcrumbs: [{ name: 'IT assessment', path: '/it-assessment' }] },
    element: <Assessment />,
    lastmod: lm('/it-assessment'),
  },
]

const service: RouteDef[] = servicePages.map((p) => ({
  meta: {
    path: p.path,
    title: p.title,
    description: p.description,
    breadcrumbs: [p.kind === 'services' ? { name: 'Services', path: '/services' } : { name: 'Solutions', path: '/solutions/open-source' }, { name: p.crumb, path: p.path }],
    faq: p.faq,
    jsonLd: [{ '@type': 'Service', name: p.badge, serviceType: p.badge, description: p.description, provider: { '@id': `${site.origin}/#organization` }, areaServed: { '@type': 'Country', name: 'India' }, url: `${site.origin}${p.path}` }],
  },
  element: <ServicePage page={p} />,
  lastmod: lm(p.path),
}))

const tools: RouteDef[] = [
  { meta: { path: '/it-consultancy-packages', ...pageMeta['it-consultancy-packages'], breadcrumbs: [{ name: 'Services', path: '/services' }, { name: 'IT consultancy packages', path: '/it-consultancy-packages' }] }, element: <ConsultancyPackages />, lastmod: TODAY },
  { meta: { path: '/guides', ...pageMeta.guides, breadcrumbs: [{ name: 'Guides', path: '/guides' }] }, element: <Guides />, lastmod: lm('/guides') },
  { meta: { path: '/it-cost-estimator', ...pageMeta['it-cost-estimator'], breadcrumbs: [{ name: 'IT cost estimator', path: '/it-cost-estimator' }] }, element: <Estimator />, lastmod: lm('/it-cost-estimator') },
  { meta: { path: '/roi-calculator', ...pageMeta['roi-calculator'], breadcrumbs: [{ name: 'ROI calculator', path: '/roi-calculator' }] }, element: <Roi />, lastmod: lm('/roi-calculator') },
  { meta: { path: '/startup-it-checklist', ...pageMeta['startup-it-checklist'], breadcrumbs: [{ name: 'Startup IT checklist', path: '/startup-it-checklist' }] }, element: <Checklist />, lastmod: lm('/startup-it-checklist') },
  { meta: { path: '/insights', ...pageMeta.insights, breadcrumbs: [{ name: 'Insights', path: '/insights' }] }, element: <Insights />, lastmod: lm('/insights') },
]

// Pages whose body was converted from the previous site.
const converted: { slug: string; crumb: string; cta?: boolean }[] = [
  { slug: 'projects', crumb: 'Projects' },
  { slug: 'technologies', crumb: 'Technologies' },
  { slug: 'industries', crumb: 'Industries' },
  { slug: 'security-practices', crumb: 'Security practices' },
  { slug: 'privacy-policy', crumb: 'Privacy policy', cta: false },
  { slug: 'terms', crumb: 'Terms and conditions', cta: false },
]
const contentRoutes: RouteDef[] = converted.map((c) => {
  const d = docs[c.slug]
  const path = `/${c.slug}`
  return {
    meta: { path, title: d.meta.title, description: d.meta.description, breadcrumbs: [{ name: c.crumb, path }], faq: d.faq },
    element: <ContentPage slug={c.slug} crumb={c.crumb} cta={c.cta} />,
    lastmod: lm(path),
    content: [c.slug],
  }
})

const postRoutes: RouteDef[] = postSlugs.map((slug) => {
  const d = docs[slug]
  const path = `/${slug}`
  const url = `${site.origin}${path}`
  const localFeatured = LOCAL_FEATURED_META[slug]
  const image = d.article.image
    ? (d.article.image.startsWith('/') ? `${site.origin}${d.article.image}` : d.article.image)
    : `${site.origin}${site.ogImage}`
  return {
    meta: {
      path,
      title: d.meta.title,
      description: d.meta.description,
      image: d.meta.image || undefined,
      ...(localFeatured ? { imageAlt: localFeatured.alt, imageWidth: localFeatured.width, imageHeight: localFeatured.height } : {}),
      ogType: 'article',
      ogArticle: {
        publishedTime: d.article.datePublished ?? '',
        ...(d.article.dateModified ? { modifiedTime: d.article.dateModified } : {}),
      },
      breadcrumbs: [{ name: 'Insights', path: '/insights' }, { name: d.article.headline ?? d.meta.title, path }],
      faq: d.faq,
      jsonLd: [{
        '@type': 'Article',
        headline: d.article.headline ?? d.meta.title,
        description: d.meta.description,
        image: [image],
        author: { '@id': `${site.origin}/#organization` },
        publisher: { '@id': `${site.origin}/#organization` },
        datePublished: d.article.datePublished,
        dateModified: d.article.dateModified ?? d.article.datePublished,
        mainEntityOfPage: url,
      }],
    },
    element: <BlogPost slug={slug} />,
    lastmod: d.article.dateModified ?? d.article.datePublished ?? lm(path),
    content: [slug],
  }
})

export const routes: RouteDef[] = [...base, ...service, ...tools, ...contentRoutes, ...postRoutes]

/** Staff dashboard: not indexed, not in the sitemap, disallowed in robots.txt. */
export const admin: RouteDef = {
  meta: { path: '/admin', title: 'Team sign-in', description: 'JwithKP enquiry dashboard.', noindex: true },
  element: <Admin />,
  lastmod: TODAY,
}

export const notFound: RouteDef = {
  meta: { path: '/404', title: 'Page Not Found | JwithKP', description: 'We can’t find that page. It may have moved. Start from our home page, services or contact page to find what you need at JwithKP Technology.', noindex: true },
  element: <NotFound />,
  lastmod: TODAY,
}
