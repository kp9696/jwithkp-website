import test from 'node:test'
import assert from 'node:assert/strict'
import { applyHeadMetadata, headTags, metadataFor } from './seo.ts'

class FakeElement {
  constructor(tag) {
    this.tagName = tag.toUpperCase()
    this.attributes = {}
    this.children = []
    this.parent = null
    this.textContent = ''
    this.type = ''
  }
  setAttribute(k, v) { this.attributes[k] = v }
  getAttribute(k) { return this.attributes[k] }
  remove() {
    if (this.parent) {
      const i = this.parent.children.indexOf(this)
      if (i >= 0) this.parent.children.splice(i, 1)
      this.parent = null
    }
  }
  appendChild(child) {
    child.parent = this
    this.children.push(child)
  }
  querySelectorAll(sel) {
    if (sel === '[data-seo="managed"]') {
      return this.children.filter((c) => c.getAttribute('data-seo') === 'managed')
    }
    return []
  }
}

class FakeDocument {
  constructor() {
    this.head = new FakeElement('head')
    this.title = ''
  }
  createElement(tag) { return new FakeElement(tag) }
}

function managed(doc) {
  return doc.head.children.filter((c) => c.getAttribute('data-seo') === 'managed')
}
function findAll(doc, tag, attr, val) {
  return managed(doc).filter((e) => e.tagName === tag.toUpperCase() && (attr ? e.getAttribute(attr) === val : true))
}
function attrVal(doc, tag, attr, val, attr2) {
  const el = findAll(doc, tag, attr, val)[0]
  return el ? el.getAttribute(attr2) : undefined
}

const homeMeta = { path: '/', title: 'JwithKP Technology | IT Consulting & Software Solutions', description: 'Home description.' }
const insightsMeta = { path: '/insights', title: 'Insights: IT Cost, Security & Infrastructure | JwithKP', description: 'Insights description.', breadcrumbs: [{ name: 'Insights', path: '/insights' }] }
const articleAMeta = {
  path: '/blog-first-article', title: 'First Article | JwithKP', description: 'First description.',
  ogType: 'article', ogArticle: { publishedTime: '2026-01-01T00:00:00Z', modifiedTime: '2026-01-02T00:00:00Z' },
  breadcrumbs: [{ name: 'Insights', path: '/insights' }, { name: 'First Article', path: '/blog-first-article' }],
  jsonLd: [{ '@type': 'Article', headline: 'First Article' }],
}
const articleBMeta = {
  path: '/blog-second-article', title: 'Second Article | JwithKP', description: 'Second description.',
  ogType: 'article', ogArticle: { publishedTime: '2026-02-01T00:00:00Z', modifiedTime: '2026-02-02T00:00:00Z' },
  breadcrumbs: [{ name: 'Insights', path: '/insights' }, { name: 'Second Article', path: '/blog-second-article' }],
  jsonLd: [{ '@type': 'Article', headline: 'Second Article' }],
}
const notFoundMeta = { path: '/404', title: 'Page Not Found', description: 'The page you are looking for does not exist or has moved.', noindex: true }
const adminMeta = { path: '/admin', title: 'Team sign-in', description: 'JwithKP enquiry dashboard.', noindex: true }

test('metadataFor home is indexable with canonical, OG, Twitter and JSON-LD', () => {
  const m = metadataFor(homeMeta)
  assert.equal(m.title, 'JwithKP Technology | IT Consulting & Software Solutions')
  assert.ok(m.jsonLd)
  const canon = m.tags.find((t) => t.attrs.rel === 'canonical')
  assert.equal(canon?.attrs.href, 'https://www.jwithkp.com/')
  const robots = m.tags.find((t) => t.attrs.name === 'robots')
  assert.equal(robots?.attrs.content, 'index, follow')
  const ogUrl = m.tags.find((t) => t.attrs.property === 'og:url')
  assert.equal(ogUrl?.attrs.content, 'https://www.jwithkp.com/')
  const twTitle = m.tags.find((t) => t.attrs.name === 'twitter:title')
  assert.ok(twTitle)
})

test('metadataFor noindex routes omit canonical, OG, Twitter and JSON-LD', () => {
  for (const meta of [adminMeta, notFoundMeta]) {
    const m = metadataFor(meta)
    assert.equal(m.tags.find((t) => t.attrs.rel === 'canonical'), undefined)
    assert.equal(m.tags.find((t) => t.attrs.property?.startsWith('og:')), undefined)
    assert.equal(m.tags.find((t) => t.attrs.name?.startsWith('twitter:')), undefined)
    assert.equal(m.jsonLd, undefined)
    const robots = m.tags.find((t) => t.attrs.name === 'robots')
    assert.equal(robots?.attrs.content, 'noindex, follow')
  }
})

test('headTags for noindex contains no canonical or JSON-LD', () => {
  const html = headTags(adminMeta)
  assert.ok(!html.includes('rel="canonical"'))
  assert.ok(!html.includes('application/ld+json'))
  assert.ok(html.includes('noindex, follow'))
  assert.ok(html.includes('data-seo="managed"'))
})

test('Home -> Insights updates title, canonical, robots, OG/Twitter and JSON-LD', () => {
  const doc = new FakeDocument()
  applyHeadMetadata(homeMeta, doc)
  applyHeadMetadata(insightsMeta, doc)
  assert.equal(doc.title, 'Insights: IT Cost, Security & Infrastructure | JwithKP')
  assert.equal(findAll(doc, 'link', 'rel', 'canonical').length, 1)
  assert.equal(attrVal(doc, 'link', 'rel', 'canonical', 'href'), 'https://www.jwithkp.com/insights')
  assert.equal(attrVal(doc, 'meta', 'name', 'robots', 'content'), 'index, follow')
  assert.equal(attrVal(doc, 'meta', 'name', 'description', 'content'), 'Insights description.')
  assert.equal(attrVal(doc, 'meta', 'property', 'og:url', 'content'), 'https://www.jwithkp.com/insights')
  assert.equal(attrVal(doc, 'meta', 'name', 'twitter:title', 'content'), 'Insights: IT Cost, Security & Infrastructure | JwithKP')
  const scripts = findAll(doc, 'script', 'type', 'application/ld+json')
  assert.equal(scripts.length, 1)
  assert.ok(scripts[0].textContent.includes('/insights'))
  assert.ok(!scripts[0].textContent.includes('/#webpage'))
})

test('Insights -> blog article sets article OG and single JSON-LD', () => {
  const doc = new FakeDocument()
  applyHeadMetadata(insightsMeta, doc)
  applyHeadMetadata(articleAMeta, doc)
  assert.equal(doc.title, 'First Article | JwithKP')
  assert.equal(attrVal(doc, 'link', 'rel', 'canonical', 'href'), 'https://www.jwithkp.com/blog-first-article')
  assert.equal(attrVal(doc, 'meta', 'property', 'og:type', 'content'), 'article')
  assert.equal(attrVal(doc, 'meta', 'property', 'article:published_time', 'content'), '2026-01-01T00:00:00Z')
  assert.equal(attrVal(doc, 'meta', 'property', 'article:modified_time', 'content'), '2026-01-02T00:00:00Z')
  const scripts = findAll(doc, 'script', 'type', 'application/ld+json')
  assert.equal(scripts.length, 1)
  assert.ok(scripts[0].textContent.includes('First Article'))
  assert.ok(!scripts[0].textContent.includes('Insights description'))
})

test('Blog article -> another blog article replaces canonical and JSON-LD without duplicates', () => {
  const doc = new FakeDocument()
  applyHeadMetadata(articleAMeta, doc)
  applyHeadMetadata(articleBMeta, doc)
  assert.equal(findAll(doc, 'link', 'rel', 'canonical').length, 1)
  assert.equal(attrVal(doc, 'link', 'rel', 'canonical', 'href'), 'https://www.jwithkp.com/blog-second-article')
  assert.equal(attrVal(doc, 'meta', 'property', 'og:url', 'content'), 'https://www.jwithkp.com/blog-second-article')
  assert.equal(attrVal(doc, 'meta', 'property', 'article:published_time', 'content'), '2026-02-01T00:00:00Z')
  const scripts = findAll(doc, 'script', 'type', 'application/ld+json')
  assert.equal(scripts.length, 1)
  assert.ok(scripts[0].textContent.includes('Second Article'))
  assert.ok(!scripts[0].textContent.includes('First Article'))
})

test('Known route -> unknown route is noindex with no canonical, OG, Twitter or JSON-LD', () => {
  const doc = new FakeDocument()
  applyHeadMetadata(homeMeta, doc)
  applyHeadMetadata(notFoundMeta, doc)
  assert.equal(doc.title, 'Page Not Found | JwithKP')
  assert.equal(attrVal(doc, 'meta', 'name', 'robots', 'content'), 'noindex, follow')
  assert.equal(findAll(doc, 'link', 'rel', 'canonical').length, 0)
  assert.equal(managed(doc).filter((e) => e.getAttribute('property')?.startsWith('og:')).length, 0)
  assert.equal(managed(doc).filter((e) => e.getAttribute('name')?.startsWith('twitter:')).length, 0)
  assert.equal(findAll(doc, 'script', 'type', 'application/ld+json').length, 0)
})

test('Known route -> /admin is noindex and strips public metadata', () => {
  const doc = new FakeDocument()
  applyHeadMetadata(insightsMeta, doc)
  applyHeadMetadata(adminMeta, doc)
  assert.equal(doc.title, 'Team sign-in | JwithKP')
  assert.equal(attrVal(doc, 'meta', 'name', 'robots', 'content'), 'noindex, follow')
  assert.equal(findAll(doc, 'link', 'rel', 'canonical').length, 0)
  assert.equal(findAll(doc, 'script', 'type', 'application/ld+json').length, 0)
})

test('/admin -> known public route restores indexable metadata', () => {
  const doc = new FakeDocument()
  applyHeadMetadata(adminMeta, doc)
  applyHeadMetadata(homeMeta, doc)
  assert.equal(doc.title, 'JwithKP Technology | IT Consulting & Software Solutions')
  assert.equal(attrVal(doc, 'meta', 'name', 'robots', 'content'), 'index, follow')
  assert.equal(findAll(doc, 'link', 'rel', 'canonical').length, 1)
  assert.equal(findAll(doc, 'script', 'type', 'application/ld+json').length, 1)
  assert.ok(managed(doc).some((e) => e.getAttribute('property') === 'og:title'))
  assert.ok(managed(doc).some((e) => e.getAttribute('name') === 'twitter:title'))
})

test('Repeated application does not duplicate tags', () => {
  const doc = new FakeDocument()
  applyHeadMetadata(homeMeta, doc)
  applyHeadMetadata(homeMeta, doc)
  applyHeadMetadata(homeMeta, doc)
  assert.equal(findAll(doc, 'link', 'rel', 'canonical').length, 1)
  assert.equal(findAll(doc, 'meta', 'name', 'description').length, 1)
  assert.equal(findAll(doc, 'meta', 'name', 'robots').length, 1)
  assert.equal(findAll(doc, 'script', 'type', 'application/ld+json').length, 1)
})
