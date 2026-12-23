import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { MessageCircle, Phone } from 'lucide-react'
import { CTA_LABELS } from '@/content/conventions'
import { site } from '@/content/site'
import { trackContactClick } from '@/lib/analytics'

/** Floating WhatsApp button on every page, plus (on phones only) a sticky call bar once the visitor scrolls past the hero. */
export function Floaters() {
  const { pathname } = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [waVisible, setWaVisible] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [footerInView, setFooterInView] = useState(false)

  useEffect(() => {
    const on = () => {
      const y = window.scrollY
      setScrolled(y > 700)
      setWaVisible(y > 200)
    }
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  useEffect(() => {
    const onMenu = (e: Event) => setMenuOpen(Boolean((e as CustomEvent<boolean>).detail))
    window.addEventListener('jwithkp:menu', onMenu)
    return () => window.removeEventListener('jwithkp:menu', onMenu)
  }, [])

  useEffect(() => {
    const footer = document.querySelector('footer')
    if (!footer || typeof IntersectionObserver === 'undefined') return
    const io = new IntersectionObserver((entries) => {
      setFooterInView(entries.some((e) => e.isIntersecting))
    }, { threshold: 0.05 })
    io.observe(footer)
    return () => io.disconnect()
  }, [pathname])

  const showBar = scrolled && !menuOpen && !footerInView && pathname !== '/contact'

  return (
    <>
      <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" onClick={() => trackContactClick('whatsapp', 'floater')} className={`fixed bottom-6 right-4 z-40 hidden h-12 w-12 items-center justify-center rounded-full bg-whatsapp text-white shadow-lg transition-[opacity,transform] duration-150 ease-[cubic-bezier(0.4,0,0.2,1)] hover:scale-105 lg:flex ${waVisible ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
        <MessageCircle className="h-6 w-6" aria-hidden="true" />
      </a>
      <div role="region" aria-label="Quick contact options" className={`fixed inset-x-0 bottom-0 z-30 grid grid-cols-2 gap-2 border-t border-border bg-surface p-3 shadow-bar transition-transform lg:hidden ${showBar ? 'translate-y-0' : 'translate-y-full'}`} aria-hidden={!showBar}>
        <a href={`tel:${site.phoneE164}`} tabIndex={showBar ? 0 : -1} onClick={() => trackContactClick('phone', 'sticky_bar')} className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white text-sm font-semibold text-navy"><Phone className="h-4 w-4" aria-hidden="true" /> Call us</a>
        <Link to="/contact?intent=call#enquiry" tabIndex={showBar ? 0 : -1} className="inline-flex h-11 items-center justify-center rounded-lg bg-brand text-sm font-semibold text-white">{CTA_LABELS.discoveryCallCompact}</Link>
      </div>
    </>
  )
}
