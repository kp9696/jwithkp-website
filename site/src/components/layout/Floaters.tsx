import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { MessageCircle, Phone } from 'lucide-react'
import { CTA_LABELS } from '@/content/conventions'
import { site } from '@/content/site'
import { trackContactClick } from '@/lib/analytics'

/** Floating WhatsApp button on every page, plus (on phones only) a sticky call bar once the visitor scrolls past the hero. */
export function Floaters() {
  const [scrolled, setScrolled] = useState(false)
  const [waVisible, setWaVisible] = useState(false)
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
  return (
    <>
      <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" onClick={() => trackContactClick('whatsapp', 'floater')} className={`fixed bottom-6 right-4 z-40 hidden h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-[opacity,transform] duration-150 ease-[cubic-bezier(0.4,0,0.2,1)] hover:scale-105 lg:flex ${waVisible ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
        <MessageCircle className="h-6 w-6" aria-hidden="true" />
      </a>
      <div role="region" aria-label="Quick contact" className={`fixed inset-x-0 bottom-0 z-30 grid grid-cols-2 gap-2 border-t border-slate-200 bg-white p-3 shadow-[0_-6px_20px_rgba(11,20,40,0.12)] transition-transform lg:hidden ${scrolled ? 'translate-y-0' : 'translate-y-full'}`} aria-hidden={!scrolled}>
        <a href={`tel:${site.phoneE164}`} tabIndex={scrolled ? 0 : -1} onClick={() => trackContactClick('phone', 'sticky_bar')} className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white text-sm font-semibold text-navy"><Phone className="h-4 w-4" aria-hidden="true" /> Call Us</a>
        <Link to="/contact?intent=call#enquiry" tabIndex={scrolled ? 0 : -1} className="inline-flex h-11 items-center justify-center rounded-lg bg-brand text-sm font-semibold text-white">{CTA_LABELS.discoveryCallCompact}</Link>
      </div>
    </>
  )
}
