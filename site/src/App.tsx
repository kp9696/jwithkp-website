import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { routes, notFound, admin } from '@/routes'
import { applyHeadMetadata } from '@/lib/seo'
import { Analytics } from '@/components/Analytics'

/** Keeps title, description, canonical, robots, OG/Twitter and JSON-LD right after client-side navigation. */
function RouteEffects() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    const r = routes.find((x) => x.meta.path === pathname) ?? (pathname === '/admin' ? admin : notFound)
    applyHeadMetadata(r.meta)
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}

export default function App() {
  return (
    <>
      <RouteEffects />
      <Analytics />
      <Routes>
        {routes.map((r) => (
          <Route key={r.meta.path} path={r.meta.path} element={r.element} />
        ))}
        <Route path="/admin" element={admin.element} />
        <Route path="*" element={notFound.element} />
      </Routes>
    </>
  )
}
