import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Layout } from '@/components/layout/Layout'
import { Card, CardContent, CardTitle } from '@/components/ui/card'
import { CtaBanner, PageHero } from '@/components/sections/common'
import { docs, postCards } from '@/content/docs'

const fmt = (iso?: string | null) =>
  iso ? new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }) : ''

const readTime = (meta?: string | null) => meta?.match(/(\d+ min read)/i)?.[1] ?? null

const allTags = ['All', ...Array.from(new Set(postCards.map((c) => c.tag)))]

const PROXMOX_SLUG = 'blog-install-proxmox-ve-bare-metal-server'
const PROXMOX_THUMB_ALT = 'Proxmox VE logo'
const cardImage = (slug: string, image: string): { src: string; width?: number; height?: number; contain?: boolean; alt?: string } =>
  slug === PROXMOX_SLUG
    ? { src: '/images/sized/proxmox-240.webp', width: 240, height: 133, contain: true, alt: PROXMOX_THUMB_ALT }
    : { src: image }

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
                <CardContent className="flex flex-col justify-center p-6 sm:p-8">
                  <div className="flex flex-wrap items-center gap-2 text-sm">
                    <span className="rounded-full bg-brand/10 px-2.5 py-0.5 font-semibold text-brand-dark">{featured.tag}</span>
                    <span className="text-slate-500">{fmt(docs[featured.slug]?.article.datePublished)}</span>
                    {readTime(docs[featured.slug]?.hero.meta) && (
                      <span className="text-slate-600">{readTime(docs[featured.slug]?.hero.meta)}</span>
                    )}
                  </div>
                  <CardTitle className="mt-3 text-xl sm:text-2xl">
                    <Link to={`/${featured.slug}`} className="hover:underline">{featured.title}</Link>
                  </CardTitle>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">{featured.excerpt}</p>
                  <Link to={`/${featured.slug}`} className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-brand hover:underline">
                    Read article<span className="sr-only"> {featured.title}</span> <ArrowRight className="h-4 w-4" aria-hidden="true" />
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
                  <Card key={c.slug} className="flex flex-col overflow-hidden transition-shadow hover:shadow-lg">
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
                    <CardContent className="flex flex-1 flex-col">
                      <div className="flex flex-wrap items-center gap-2 text-sm">
                        <span className="rounded-full bg-brand/10 px-2.5 py-0.5 font-semibold text-brand-dark">{c.tag}</span>
                        <span className="text-slate-500">{fmt(docs[c.slug]?.article.datePublished)}</span>
                        {readTime(docs[c.slug]?.hero.meta) && (
                          <span className="text-slate-600">{readTime(docs[c.slug]?.hero.meta)}</span>
                        )}
                      </div>
                      <CardTitle className="mt-3"><Link to={`/${c.slug}`} className="hover:underline">{c.title}</Link></CardTitle>
                      <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-600">{c.excerpt}</p>
                      <Link to={`/${c.slug}`} className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand hover:underline">
                        Read article<span className="sr-only"> {c.title}</span> <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          )}
        </div>
      </section>
      <CtaBanner />
    </Layout>
  )
}
