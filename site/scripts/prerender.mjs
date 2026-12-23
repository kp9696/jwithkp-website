// Renders every route to static HTML (so search engines and no-JS visitors get real content),
// then writes sitemap.xml. Run by `npm run build` after the client and server bundles exist.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
const { render, routes, notFound, admin, headTags, homeServices, why, whoWeHelp, challenges } = await import(pathToFileURL(path.join(root, 'dist-server', 'entry-server.js')).href)
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
if (!template.includes('<!--app-html-->') || !template.includes('<!--head-tags-->')) throw new Error('index.html template lost its placeholders')
const latinFont = fs.readdirSync(path.join(dist, 'assets')).find((f) => f.startsWith('inter-latin-wght-normal-') && f.endsWith('.woff2'))
const fontPreload = latinFont ? `\n  <link rel="preload" as="font" type="font/woff2" href="/assets/${latinFont}" crossorigin />` : ''

const fileFor = (p) => (p === '/' ? 'index.html' : `${p.replace(/^\//, '')}.html`)
let count = 0
for (const r of [...routes, admin, notFound]) {
  const appHtml = r.meta.path === '/admin' ? '' : await render(r.meta.path)
  if (r.meta.path === '/') {
    const groups = [
      { name: 'Why JwithKP', items: why.filter((x) => x.featured), checkCount: (n) => n === 4, rule: 'exactly 4' },
      { name: 'Who we help', items: whoWeHelp.filter((x) => x.featured), checkCount: (n) => n >= 3, rule: 'at least 3' },
      { name: 'Common IT challenges', items: challenges.filter((x) => x.featured), checkCount: (n) => n === 3, rule: 'exactly 3' },
      { name: 'Services', items: homeServices.filter((x) => x.featured), checkCount: (n) => n === 5, rule: 'exactly 5' },
    ]
    for (const g of groups) {
      if (!g.checkCount(g.items.length)) {
        throw new Error(`Home "${g.name}" expected ${g.rule} featured items, got ${g.items.length}`)
      }
      for (const item of g.items) {
        const htmlTitle = item.title.replace(/&/g, '&amp;')
        if (!appHtml.includes(htmlTitle)) {
          throw new Error(`Home prerender missing featured "${g.name}" title: "${item.title}"`)
        }
      }
    }
  }
  const heroPreload = r.meta.path === '/' ? '\n  <link rel="preload" as="image" href="/images/ecosystem-bg.webp" />' : ''
  const html = template
    .replace('<!--head-tags-->', () => headTags(r.meta) + fontPreload + heroPreload)
    .replace('<!--app-html-->', () => appHtml)
  const out = path.join(dist, fileFor(r.meta.path))
  fs.mkdirSync(path.dirname(out), { recursive: true })
  fs.writeFileSync(out, html)
  count++
}

const origin = 'https://www.jwithkp.com'
const urls = routes
  .filter((r) => !r.meta.noindex)
  .map((r) => `  <url>\n    <loc>${origin}${r.meta.path === '/' ? '/' : r.meta.path}</loc>\n    <lastmod>${r.lastmod}</lastmod>\n  </url>`)
fs.writeFileSync(path.join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`)

// The server bundle is a build artefact, not part of the deployed site.
fs.rmSync(path.join(root, 'dist-server'), { recursive: true, force: true })
console.log(`Prerendered ${count} pages and sitemap.xml (${urls.length} URLs)`)
