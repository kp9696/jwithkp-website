import { useEffect, type RefObject } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { CTA_LABELS } from '@/content/conventions'
import { ctaLink, mainNav } from '@/content/nav'

export function MobileMenu({ open, onClose, toggleRef }: { open: boolean; onClose: () => void; toggleRef: RefObject<HTMLButtonElement | null> }) {
  useEffect(() => {
    if (!open) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
        setTimeout(() => toggleRef.current?.focus(), 0)
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      document.removeEventListener('keydown', onKey)
    }
  }, [open, onClose, toggleRef])
  if (!open) return null
  return (
    <div
      id="mobile-menu"
      className="overflow-hidden border-t border-white/10 bg-navy lg:hidden"
    >
      <nav aria-label="Mobile navigation" className="container max-h-[calc(100vh-4rem)] overflow-y-auto py-4">
        {mainNav.map((item) => (
          <div key={item.label} className="border-b border-white/5 py-2">
            <Link to={item.to} className="block py-2 text-base font-semibold text-white">
              {item.label}
            </Link>
            {item.children && (
              <ul className="mb-1 ml-3 border-l border-white/10 pl-3">
                {item.children.map((c) => (
                  <li key={c.to}>
                    <Link to={c.to} className="block py-1.5 text-sm text-slate-300 hover:text-white">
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
