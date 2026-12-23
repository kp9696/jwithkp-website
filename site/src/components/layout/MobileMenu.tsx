import { useEffect, useRef, type RefObject } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { CTA_LABELS } from '@/content/conventions'
import { ctaLink, mainNav } from '@/content/nav'

export function MobileMenu({ open, onClose, toggleRef }: { open: boolean; onClose: () => void; toggleRef: RefObject<HTMLButtonElement | null> }) {
  const menuRef = useRef<HTMLDivElement>(null)
  const firstLinkRef = useRef<HTMLAnchorElement>(null)

  useEffect(() => {
    if (!open) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const focusTimer = setTimeout(() => firstLinkRef.current?.focus(), 0)
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
        setTimeout(() => toggleRef.current?.focus(), 0)
        return
      }
      if (e.key === 'Tab' && menuRef.current) {
        const inMenu = [...menuRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')]
        const focusables = toggleRef.current ? [toggleRef.current, ...inMenu] : inMenu
        if (!focusables.length) return
        const first = focusables[0]
        const last = focusables[focusables.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      clearTimeout(focusTimer)
      document.body.style.overflow = prevOverflow
      document.removeEventListener('keydown', onKey)
    }
  }, [open, onClose, toggleRef])
  if (!open) return null
  return (
    <div
      id="mobile-menu"
      ref={menuRef}
      className="overflow-hidden border-t border-white/10 bg-navy lg:hidden"
    >
      <nav aria-label="Mobile navigation" className="container max-h-[calc(100vh-4rem)] overflow-y-auto py-4">
        {mainNav.map((item, idx) => (
          <div key={item.label} className="border-b border-white/5 py-1">
            <Link ref={idx === 0 ? firstLinkRef : undefined} to={item.to} className="flex min-h-[44px] items-center text-base font-semibold text-white">
              {item.label}
            </Link>
            {item.children && (
              <ul className="mb-1 ml-3 border-l border-white/10 pl-3">
                {item.children.map((c) => (
                  <li key={c.to}>
                    <Link to={c.to} className="flex min-h-[44px] items-center text-sm text-slate-300 hover:text-white">
                      {c.label}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
        <Button asChild className="mt-4 w-full" size="lg">
          <Link to={ctaLink}>
            {CTA_LABELS.discoveryCallCompact} <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Button>
      </nav>
    </div>
  )
}
