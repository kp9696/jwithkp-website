import type { ComponentType } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Layout } from '@/components/layout/Layout'
import { HtmlContent } from '@/components/HtmlContent'
import { Card, CardContent, CardTitle } from '@/components/ui/card'
import { CtaBanner, FaqList, PageHero } from '@/components/sections/common'
import { Firewall, NetworkNodes } from '@/components/illustrations/SpotLibraryIT'
import { MonitoringDashboard } from '@/components/illustrations/SpotLibraryIT2'
import { Backup321, VirtualMachines } from '@/components/illustrations/SpotLibraryITSvc2'
import { EmailMigration, IncidentReport6h, SelfHostedFiles } from '@/components/illustrations/SpotLibraryJwithkp2'
import { CTA_LABELS } from '@/content/conventions'
import { docs, postCards, postSlugs } from '@/content/docs'
import { useHtml } from '@/lib/content'
import NotFound from '@/pages/NotFound'

const HEADER_SPOTS: Record<string, ComponentType<{ className?: string }>> = {
  'blog-install-configure-nextcloud-ubuntu': SelfHostedFiles,
  'blog-install-proxmox-ve-bare-metal-server': VirtualMachines,
  'blog-install-configure-proxmox-backup-server': Backup321,
  'blog-microsoft-365-india': EmailMigration,
  'blog-how-to-setup-microsoft-365-in-your-organization': EmailMigration,
  'blog-ntopng-network-monitoring': NetworkNodes,
  'blog-install-configure-wazuh-siem-ubuntu-server': IncidentReport6h,
  'blog-deploy-fortigate-firewall-smb-200-users': Firewall,
  'blog-install-configure-zabbix-ubuntu-server': MonitoringDashboard,
}

const ENHANCED_CODE_SLUGS = new Set([
  'blog-install-proxmox-ve-bare-metal-server',
  'blog-install-configure-wazuh-siem-ubuntu-server',
  'blog-install-configure-proxmox-backup-server',
  'blog-install-configure-nextcloud-ubuntu',
  'blog-install-configure-zabbix-ubuntu-server',
  'blog-deploy-fortigate-firewall-smb-200-users',
])

function ArticleSkeleton() {
  return (
    <div className="animate-pulse space-y-6 py-4" aria-busy="true" aria-label="Loading article">
      <div className="space-y-4">
        {[3, 4, 2.5, 4, 3.5, 2, 4, 3].map((w, i) => (
          <div key={i} className="h-4 rounded bg-slate-200" style={{ width: `${w / 4 * 100}%` }} />
        ))}
      </div>
      <div className="space-y-4">
        {[3.5, 4, 2.5, 4].map((w, i) => (
          <div key={i} className="h-4 rounded bg-slate-200" style={{ width: `${w / 4 * 100}%` }} />
        ))}
      </div>
    </div>
  )
}

export default function BlogPost({ slug }: { slug: string }) {
  const d = docs[slug]
  const html = useHtml(slug)
  if (!d) return <NotFound />

  // Related: shared topics first, then same tag, then keyword match. Never fill slots with unrelated posts.
  const myTopics = new Set(d.hero.topics ?? [])
  const badge = (d.hero.badge ?? '').trim().toLowerCase()
  const keywords = new Set(
    `${d.hero.badge ?? ''} ${d.meta.title} ${slug}`
      .toLowerCase()
      .split(/[^a-z0-9]+/)
      .filter((w) => w.length >= 4 && !['with', 'your', 'complete', 'guide', 'install', 'configure', 'setup', 'jwithkp', 'blog', 'ubuntu', 'server'].includes(w)),
  )
  const scorePost = (c: (typeof postCards)[number]) => {
    const sharedTopics = (c.topics ?? []).filter((t) => myTopics.has(t)).length
    if (sharedTopics === 0) return 0
    let score = sharedTopics * 10
    if (c.tag.trim().toLowerCase() === badge) score += 5
    const hay = `${c.tag} ${c.title} ${c.excerpt} ${c.slug}`.toLowerCase()
    for (const kw of keywords) {
      if (hay.includes(kw)) score += 1
    }
    return score
  }
  const related = postCards
    .filter((c) => c.slug !== slug && postSlugs.includes(c.slug))
    .map((c) => ({
      c,
      score: scorePost(c),
      date: docs[c.slug]?.article.datePublished ?? '',
    }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score || b.date.localeCompare(a.date))
    .slice(0, 3)
    .map((x) => x.c)

  const h1 = d.hero.h1 ?? [(d.article.headline ?? d.meta.title).replace(/\s*\|\s*JwithKP$/i, ''), '']
  const HeaderSpot = HEADER_SPOTS[slug]
  return (
    <Layout>
      <PageHero eyebrow={d.hero.badge || 'Insights'} title={`${h1[0]} ${h1[1]}`.trim()} lead={d.hero.lead ?? d.meta.description} crumbs={[{ label: 'Insights', to: '/insights' }, { label: h1[0].length > 48 ? `${h1[0].slice(0, 45)}…` : h1[0] }]} visual={HeaderSpot ? <HeaderSpot className="w-full max-w-[200px]" /> : undefined}>
        {d.hero.meta && <p className="text-sm text-slate-400">{d.hero.meta}</p>}
      </PageHero>
      <article className="section">
        <div className="container max-w-3xl">
          <Link to="/insights" className="mb-6 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-brand">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> All articles
          </Link>
          {html ? (
            <>
              <HtmlContent html={html} enhanceCodeBlocks={ENHANCED_CODE_SLUGS.has(slug)} />
              {d.faq.length > 0 && (
                <div className="mt-8">
                  <FaqList items={d.faq} />
                </div>
              )}
            </>
          ) : (
            <ArticleSkeleton />
          )}
        </div>
      </article>
      {related.length > 0 && (
        <section className="section bg-slate-50">
          <div className="container">
            <h2 className="mb-8 text-center text-2xl">Keep reading</h2>
            <div className="grid gap-6 md:grid-cols-3">
              {related.map((r) => (
                <Card key={r.slug} className="transition-shadow hover:shadow-lg">
                  <Link to={`/${r.slug}`} aria-describedby={`rel-desc-${r.slug}`} className="group block h-full rounded-2xl focus-visible:outline-2 focus-visible:outline-brand">
                    <CardContent>
                      <span className="text-sm font-semibold uppercase tracking-wider text-brand">{r.tag}</span>
                      <CardTitle className="mt-2 text-base group-hover:underline">{r.title}</CardTitle>
                      <p id={`rel-desc-${r.slug}`} className="mt-2 line-clamp-3 text-sm text-slate-600">{r.excerpt}</p>
                      <span aria-hidden="true" className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-brand group-hover:underline">
                        {CTA_LABELS.readArticle} <ArrowRight className="h-4 w-4" />
                      </span>
                    </CardContent>
                  </Link>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}
      <CtaBanner text={`Need help with ${d.hero.badge || 'this topic'} in your environment? Book a free call to discuss your requirements.`} />
    </Layout>
  )
}
