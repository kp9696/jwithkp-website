import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Layout } from '@/components/layout/Layout'
import { Card, CardContent, CardTitle } from '@/components/ui/card'
import { CtaBanner, PageHero } from '@/components/sections/common'
import { CTA_LABELS } from '@/content/conventions'
import { docs, postCards } from '@/content/docs'

const fmt = (iso?: string | null) =>
  iso ? new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }) : ''

const readTime = (meta?: string | null) => meta?.match(/(\d+ min read)/i)?.[1] ?? null

const allTags = ['All', ...Array.from(new Set(postCards.map((c) => c.tag)))]

const PROXMOX_SLUG = 'blog-install-proxmox-ve-bare-metal-server'
const PROXMOX_THUMB_ALT = 'Proxmox VE logo'
const IMAGE_DIMENSIONS: Record<string, { width: number; height: number }> = {
  '/images/fortigate-smb-featured.webp': { width: 1200, height: 675 },
  '/images/zabbix-featured.webp': { width: 1200, height: 675 },
  '/images/pbs-featured.webp': { width: 1200, height: 675 },
  '/images/wazuh-featured.webp': { width: 1200, height: 675 },
  '/images/sized/proxmox-240.webp': { width: 240, height: 133 },
  '/images/nextcloud-featured.webp': { width: 1200, height: 675 },
  '/images/w365-anc-overview.webp': { width: 1200, height: 675 },
  '/images/m365-guide-hero-1200.webp': { width: 1200, height: 675 },
  '/images/m365-vs-gw-hero-1200.webp': { width: 1200, height: 675 },
  '/images/custom-cloud-collab-800.webp': { width: 800, height: 597 },
  '/images/custom-security-ops-1400.webp': { width: 1400, height: 781 },
  '/images/tech-visual-2-960.webp': { width: 960, height: 524 },
  '/images/custom-hero-security-1200.webp': { width: 1200, height: 670 },
  '/images/custom-traffic-monitor-1200.webp': { width: 1200, height: 896 },
  '/images/custom-hero-infra-1200.webp': { width: 1200, height: 670 },
  '/images/wazuh.webp': { width: 1080, height: 690 },
  '/images/nextcloud.jpg': { width: 1280, height: 720 },
}

const cardImage = (slug: string, image: string): { src: string; width?: number; height?: number; contain?: boolean; alt?: string } => {
  if (slug === PROXMOX_SLUG) {
    return { src: '/images/sized/proxmox-240.webp', width: 240, height: 133, contain: true, alt: PROXMOX_THUMB_ALT }
  }
  const dims = IMAGE_DIMENSIONS[image]
  return dims ? { src: image, width: dims.width, height: dims.height } : { src: image }
}

export default function Insights() {
  const [active, setActive] = useState('All')
  const cards = active === 'All' ? postCards : postCards.filter((c) => c.tag === active)
  const [featured, ...rest] = cards
  const featuredImage = featured?.image ? cardImage(featured.slug, featured.image) : null

  return (
    <Layout>
      <PageHero eyebrow="Insights" title="Plain-language notes on" accent="IT cost, security and tools" lead="Practical articles on infrastructure, security, collaboration and HR software for startups and growing businesses." crumbs={[{ label: 'Insights' }]} />
      <section className="section">
        <div className="container">
          <h2 className="sr-only">Latest guides and articles</h2>
          {/* Tag filter */}
          <div className="mb-8 flex flex-wrap gap-2">
            {allTags.map((t) => (
              <button
                key={t}
                type="button"
                aria-pressed={active === t}
                onClick={() => setActive(t)}
                className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${active === t ? 'bg-brand text-white' : 'border border-slate-200 bg-white text-slate-600 hover:border-brand hover:text-brand'}`}
              >
                {t}
              </button>
            ))}
          </div>

          {/* Featured card — full-width horizontal layout */}
          {featured && (
            <Card className="mb-6 overflow-hidden transition-shadow hover:shadow-lg">
              <div className="grid md:grid-cols-[1.6fr_1fr]">
                {featuredImage && (
                  <img
                    src={featuredImage.src}
                    alt={featuredImage.alt ?? featured.alt}
                    width={featuredImage.width}
                    height={featuredImage.height}
                    loading="eager"
                    decoding="async"
                    className={featuredImage.contain ? 'h-40 w-full bg-white object-contain p-4 md:h-full md:p-8' : 'h-56 w-full object-cover md:h-full'}
                  />
                )}
                <CardContent className="flex min-w-0 flex-col justify-center p-6 sm:p-8">
                  <Link to={`/${featured.slug}`} aria-describedby={`feat-desc-${featured.slug}`} className="group block rounded-xl focus-visible:outline-2 focus-visible:outline-brand">
                    <div className="flex flex-wrap items-center gap-2 text-sm">
                      <span className="rounded-full bg-brand/10 px-2.5 py-0.5 font-semibold text-brand-dark">{featured.tag}</span>
                      <span className="text-slate-500">{fmt(docs[featured.slug]?.article.datePublished)}</span>
                      {readTime(docs[featured.slug]?.hero.meta) && (
                        <span className="text-slate-600">{readTime(docs[featured.slug]?.hero.meta)}</span>
                      )}
                    </div>
                    <CardTitle className="mt-3 text-xl group-hover:underline sm:text-2xl">{featured.title}</CardTitle>
                    <p id={`feat-desc-${featured.slug}`} className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">{featured.excerpt}</p>
                    <span aria-hidden="true" className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-brand group-hover:underline">
                      {CTA_LABELS.readArticle} <ArrowRight className="h-4 w-4" />
                    </span>
                  </Link>
                </CardContent>
              </div>
            </Card>
          )}

          {/* Remaining cards */}
          {rest.length > 0 && (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {rest.map((c) => {
                const image = cardImage(c.slug, c.image)
                return (
                  <Card key={c.slug} className="flex min-w-0 flex-col overflow-hidden transition-shadow hover:shadow-lg">
                    {image.src && (
                      <img
                        src={image.src}
                        alt={c.alt}
                        width={image.width}
                        height={image.height}
                        loading="lazy"
                        decoding="async"
                        className={image.contain ? 'aspect-[16/9] w-full bg-white object-contain p-6' : 'aspect-[16/9] w-full object-cover'}
                      />
                    )}
                    <Link to={`/${c.slug}`} aria-describedby={`card-desc-${c.slug}`} className="group flex flex-1 flex-col focus-visible:outline-2 focus-visible:outline-brand">
                      <CardContent className="flex flex-1 flex-col">
                        <div className="flex flex-wrap items-center gap-2 text-sm">
                          <span className="rounded-full bg-brand/10 px-2.5 py-0.5 font-semibold text-brand-dark">{c.tag}</span>
                          <span className="text-slate-500">{fmt(docs[c.slug]?.article.datePublished)}</span>
                          {readTime(docs[c.slug]?.hero.meta) && (
                            <span className="text-slate-600">{readTime(docs[c.slug]?.hero.meta)}</span>
                          )}
                        </div>
                        <CardTitle className="mt-3 group-hover:underline">{c.title}</CardTitle>
                        <p id={`card-desc-${c.slug}`} className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-600">{c.excerpt}</p>
                        <span aria-hidden="true" className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand group-hover:underline">
                          {CTA_LABELS.readArticle} <ArrowRight className="h-4 w-4" />
                        </span>
                      </CardContent>
                    </Link>
                  </Card>
                )
              })}
            </div>
          )}
        </div>
      </section>
      <CtaBanner text="Have questions about these IT guides or want help applying them? Book a free call with our team." />
    </Layout>
  )
}
