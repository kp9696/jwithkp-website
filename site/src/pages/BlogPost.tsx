import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Layout } from '@/components/layout/Layout'
import { HtmlContent } from '@/components/HtmlContent'
import { Card, CardContent, CardTitle } from '@/components/ui/card'
import { CtaBanner, FaqList, PageHero } from '@/components/sections/common'
import { docs, postCards, postSlugs } from '@/content/docs'
import { useHtml } from '@/lib/content'
import NotFound from '@/pages/NotFound'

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

  // Related: same tag first, then fill with others
  const badge = (d.hero.badge ?? '').trim().toLowerCase()
  const sameTag = postCards.filter((c) => c.slug !== slug && c.tag.trim().toLowerCase() === badge && postSlugs.includes(c.slug))
  const others = postCards.filter((c) => c.slug !== slug && c.tag.trim().toLowerCase() !== badge && postSlugs.includes(c.slug))
  const related = [...sameTag, ...others].slice(0, 3)

  const h1 = d.hero.h1 ?? [(d.article.headline ?? d.meta.title).replace(/\s*\|\s*JwithKP$/i, ''), '']
  return (
    <Layout>
      <PageHero eyebrow={d.hero.badge || 'Insights'} title={`${h1[0]} ${h1[1]}`.trim()} lead={d.hero.lead ?? d.meta.description} crumbs={[{ label: 'Insights', to: '/insights' }, { label: h1[0].length > 48 ? `${h1[0].slice(0, 45)}…` : h1[0] }]}>
        {d.hero.meta && <p className="text-sm text-slate-400">{d.hero.meta}</p>}
      </PageHero>
      <article className="section">
        <div className="container max-w-3xl">
          <Link to="/insights" className="mb-8 inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-brand">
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
                  <CardContent>
                    <span className="text-xs font-semibold uppercase tracking-wider text-brand">{r.tag}</span>
                    <CardTitle className="mt-2 text-base"><Link to={`/${r.slug}`} className="hover:underline">{r.title}</Link></CardTitle>
                    <p className="mt-2 line-clamp-3 text-sm text-slate-600">{r.excerpt}</p>
                    <Link to={`/${r.slug}`} className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-brand hover:underline">
                      Read<span className="sr-only"> {r.title}</span> <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}
      <CtaBanner />
    </Layout>
  )
}
