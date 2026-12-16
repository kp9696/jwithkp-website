import { site } from '../content/site.ts'

export interface PageMeta {
  path: string
  title: string
  description: string
  noindex?: boolean
  image?: string
  imageAlt?: string
  imageWidth?: number
  imageHeight?: number
  breadcrumbs?: { name: string; path: string }[]
  faq?: { q: string; a: string }[]
  /** Extra schema.org nodes for this page (Service, Article, ItemList ...). */
  jsonLd?: Record<string, unknown>[]
  /** og:type override — defaults to 'website'. Pass 'article' for blog posts. */
  ogType?: string
  /** Article-specific Open Graph dates. Only used when ogType is 'article'. */
  ogArticle?: { publishedTime: string; modifiedTime?: string }
}

export const fullTitle = (t: string) => (t.includes('JwithKP') ? t : `${t} | JwithKP`)
export const canonicalFor = (path: string) => `${site.origin}${path === '/' ? '/' : path}`
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const json = (o: unknown) => JSON.stringify(o).replace(/</g, '\\u003c')

function organization() {
  const org: Record<string, unknown> = {
    '@type': ['Organization', 'ProfessionalService'],
    '@id': `${site.origin}/#organization`,
    name: site.short,
    legalName: site.legalName,
    url: `${site.origin}/`,
    slogan: site.tagline,
    description: site.description,
    logo: { '@type': 'ImageObject', url: `${site.origin}/images/icons/icon-512.png`, width: 512, height: 512 },
    telephone: site.phoneE164,
    email: site.email,
    areaServed: [
      { '@type': 'Country', name: 'India' },
      { '@type': 'City', name: site.city, containedInPlace: { '@type': 'State', name: site.region } },
    ],
    address: {
      '@type': 'PostalAddress',
      addressLocality: site.city,
      addressRegion: site.region,
      addressCountry: site.country,
      ...(site.address ? { streetAddress: site.address } : {}),
    },
    sameAs: [site.social.x, site.social.linkedin],
    contactPoint: { '@type': 'ContactPoint', telephone: site.phoneE164, email: site.email, contactType: 'customer service', areaServed: 'IN', availableLanguage: ['en', 'hi'] },
  }
  return org
}

export function graphFor(m: PageMeta) {
  const url = canonicalFor(m.path)
  const graph: Record<string, unknown>[] = [
    organization(),
    { '@type': 'WebSite', '@id': `${site.origin}/#website`, url: `${site.origin}/`, name: site.short, publisher: { '@id': `${site.origin}/#organization` } },
    { '@type': 'WebPage', '@id': `${url}#webpage`, url, name: fullTitle(m.title), description: m.description, isPartOf: { '@id': `${site.origin}/#website` }, about: { '@id': `${site.origin}/#organization` } },
  ]
  if (m.breadcrumbs?.length) {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [{ name: 'Home', path: '/' }, ...m.breadcrumbs].map((b, i) => ({ '@type': 'ListItem', position: i + 1, name: b.name, item: canonicalFor(b.path) })),
    })
  }
  if (m.faq?.length) {
    graph.push({ '@type': 'FAQPage', mainEntity: m.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) })
  }
  if (m.jsonLd) graph.push(...m.jsonLd)
  return { '@context': 'https://schema.org', '@graph': graph }
}

export interface HeadMetadata {
  title: string
  tags: Array<{ tag: 'meta' | 'link' | 'script'; attrs: Record<string, string>; content?: string }>
  jsonLd?: unknown
}

/** Pure function that returns structured head metadata for a page. */
export function metadataFor(m: PageMeta): HeadMetadata {
  const title = fullTitle(m.title)
  const url = canonicalFor(m.path)
  const image = `${site.origin}${m.image ?? site.ogImage}`
  const tags: HeadMetadata['tags'] = [
    { tag: 'meta', attrs: { name: 'description', content: m.description, 'data-seo': 'managed' } },
    { tag: 'meta', attrs: { name: 'author', content: site.short, 'data-seo': 'managed' } },
    { tag: 'meta', attrs: { name: 'robots', content: m.noindex ? 'noindex, follow' : 'index, follow', 'data-seo': 'managed' } },
  ]
  if (!m.noindex) {
    tags.push(
      { tag: 'link', attrs: { rel: 'canonical', href: url, 'data-seo': 'managed' } },
      { tag: 'link', attrs: { rel: 'alternate', hreflang: 'en-IN', href: url, 'data-seo': 'managed' } },
      { tag: 'link', attrs: { rel: 'alternate', hreflang: 'x-default', href: url, 'data-seo': 'managed' } },
      { tag: 'meta', attrs: { property: 'og:title', content: title, 'data-seo': 'managed' } },
      { tag: 'meta', attrs: { property: 'og:description', content: m.description, 'data-seo': 'managed' } },
      { tag: 'meta', attrs: { property: 'og:type', content: m.ogType ?? 'website', 'data-seo': 'managed' } },
    )
    if (m.ogArticle?.publishedTime) {
      tags.push({ tag: 'meta', attrs: { property: 'article:published_time', content: m.ogArticle.publishedTime, 'data-seo': 'managed' } })
    }
    if (m.ogArticle?.modifiedTime) {
      tags.push({ tag: 'meta', attrs: { property: 'article:modified_time', content: m.ogArticle.modifiedTime, 'data-seo': 'managed' } })
    }
    tags.push(
      { tag: 'meta', attrs: { property: 'og:locale', content: 'en_IN', 'data-seo': 'managed' } },
      { tag: 'meta', attrs: { property: 'og:site_name', content: site.short, 'data-seo': 'managed' } },
      { tag: 'meta', attrs: { property: 'og:url', content: url, 'data-seo': 'managed' } },
      { tag: 'meta', attrs: { property: 'og:image', content: image, 'data-seo': 'managed' } },
    )
    if (m.image) {
      if (m.imageWidth && m.imageHeight) {
        tags.push({ tag: 'meta', attrs: { property: 'og:image:width', content: String(m.imageWidth), 'data-seo': 'managed' } })
        tags.push({ tag: 'meta', attrs: { property: 'og:image:height', content: String(m.imageHeight), 'data-seo': 'managed' } })
      }
      if (m.imageAlt) {
        tags.push({ tag: 'meta', attrs: { property: 'og:image:alt', content: m.imageAlt, 'data-seo': 'managed' } })
      }
    } else {
      tags.push({ tag: 'meta', attrs: { property: 'og:image:width', content: '1200', 'data-seo': 'managed' } })
      tags.push({ tag: 'meta', attrs: { property: 'og:image:height', content: '630', 'data-seo': 'managed' } })
    }
    tags.push(
      { tag: 'meta', attrs: { name: 'twitter:card', content: 'summary_large_image', 'data-seo': 'managed' } },
      { tag: 'meta', attrs: { name: 'twitter:site', content: '@JwithKP', 'data-seo': 'managed' } },
      { tag: 'meta', attrs: { name: 'twitter:title', content: title, 'data-seo': 'managed' } },
      { tag: 'meta', attrs: { name: 'twitter:description', content: m.description, 'data-seo': 'managed' } },
      { tag: 'meta', attrs: { name: 'twitter:image', content: image, 'data-seo': 'managed' } },
    )
    if (m.imageAlt) {
      tags.push({ tag: 'meta', attrs: { name: 'twitter:image:alt', content: m.imageAlt, 'data-seo': 'managed' } })
    }
  }
  return { title, tags, jsonLd: m.noindex ? undefined : graphFor(m) }
}

/** The <head> tags for one page, as an HTML string (used at build time to prerender). */
export function headTags(m: PageMeta): string {
  const { title, tags, jsonLd } = metadataFor(m)
  const parts = [`<title>${esc(title)}</title>`]
  for (const t of tags) {
    const attrs = Object.entries(t.attrs).map(([k, v]) => `${k}="${esc(v)}"`).join(' ')
    parts.push(`<${t.tag} ${attrs} />`)
  }
  if (jsonLd) {
    parts.push(`<script type="application/ld+json" data-seo="managed">${json(jsonLd)}</script>`)
  }
  return parts.join('\n    ')
}

/** Apply metadata to the live document head (client-side navigation). */
export function applyHeadMetadata(m: PageMeta, doc: Document = document): void {
  const { title, tags, jsonLd } = metadataFor(m)
  doc.title = title
  for (const el of Array.from(doc.head.querySelectorAll('[data-seo="managed"]'))) {
    el.remove()
  }
  for (const t of tags) {
    const el = doc.createElement(t.tag)
    for (const [k, v] of Object.entries(t.attrs)) {
      el.setAttribute(k, v)
    }
    doc.head.appendChild(el)
  }
  if (jsonLd) {
    const s = doc.createElement('script')
    s.setAttribute('type', 'application/ld+json')
    s.setAttribute('data-seo', 'managed')
    s.textContent = json(jsonLd)
    doc.head.appendChild(s)
  }
}
