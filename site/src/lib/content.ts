import { useEffect, useState } from 'react'

// Long-form page bodies (blog posts, legal pages ...) are loaded on demand so the main bundle stays small.
// At build time and before hydration they are preloaded, so the prerendered markup and the first client render match.
const loaders = import.meta.glob('../content/generated/*.json') as Record<string, () => Promise<{ default: { html: string } }>>
const cache = new Map<string, string>()
const inflight = new Map<string, Promise<string>>()

export function preloadHtml(slug: string): Promise<string> {
  const hit = cache.get(slug)
  if (hit !== undefined) return Promise.resolve(hit)
  let p = inflight.get(slug)
  if (!p) {
    const load = loaders[`../content/generated/${slug}.json`]
    if (!load) return Promise.reject(new Error(`No content for ${slug}`))
    p = load().then((m) => {
      cache.set(slug, m.default.html)
      return m.default.html
    })
    inflight.set(slug, p)
  }
  return p
}

/** Returns the body HTML, or null while it loads (client-side navigation only). */
export function useHtml(slug: string): string | null {
  const [html, setHtml] = useState<string | null>(cache.get(slug) ?? null)
  useEffect(() => {
    const cached = cache.get(slug)
    if (cached !== undefined) {
      // Slug changed and new value is already cached; skip update if state already matches.
      setHtml((prev) => (prev === cached ? prev : cached))
      return
    }
    let mounted = true
    preloadHtml(slug).then((h) => { if (mounted) setHtml(h) })
    return () => { mounted = false }
  }, [slug])
  return cache.get(slug) ?? html
}
