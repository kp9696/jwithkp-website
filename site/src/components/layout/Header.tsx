import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react'
import { Logo } from './Logo'
import { MobileMenu } from './MobileMenu'
import { Button } from '@/components/ui/button'
import { CTA_LABELS } from '@/content/conventions'
import { ctaLink, mainNav } from '@/content/nav'
import { cn } from '@/lib/utils'

export function Header() {
  const [open, setOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)
  const navRef = useRef<HTMLElement>(null)
  const menuBtnRef = useRef<HTMLButtonElement>(null)
  const { pathname } = useLocation()

  useEffect(() => { setOpen(false); setOpenDropdown(null) }, [pathname])
  useEffect(() => { window.dispatchEvent(new CustomEvent('jwithkp:menu', { detail: open })) }, [open])

  // Close on Escape or pointer-down outside the nav
  useEffect(() => {
    if (!openDropdown) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      const focusInside = navRef.current?.contains(document.activeElement)
      setOpenDropdown(null)
      if (focusInside) navRef.current?.querySelector<HTMLButtonElement>('button[aria-expanded="true"]')?.focus()
    }
    const onPointer = (e: PointerEvent) => {
      if (!navRef.current?.contains(e.target as Node)) setOpenDropdown(null)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onPointer)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onPointer)
    }
  }, [openDropdown])

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    cn('inline-flex min-h-[44px] items-center rounded-md px-3 py-2 text-sm font-medium transition-colors', isActive ? 'text-cyan2' : 'text-slate-200 hover:text-white')

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-navy/95 backdrop-blur">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-2 focus:rounded focus:bg-white focus:px-3 focus:py-2 focus:text-navy">
        Skip to main content
      </a>
      <div className="container flex h-16 items-center justify-between gap-4">
        <Logo />

        <nav ref={navRef} aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
          {mainNav.map((item) =>
            item.children ? (
              <div key={item.label} className="relative">
                <button
                  type="button"
                  aria-expanded={openDropdown === item.label}
                  aria-haspopup="true"
                  onClick={() => setOpenDropdown(openDropdown === item.label ? null : item.label)}
                  className={cn(
                    'inline-flex min-h-[44px] items-center gap-1 rounded-md px-3 py-2 text-sm font-medium transition-colors',
                    pathname.startsWith(item.to) ? 'text-cyan2' : 'text-slate-200 hover:text-white',
                  )}
                >
                  {item.label}
                  <ChevronDown
                    className={cn('h-3.5 w-3.5 transition-transform', openDropdown === item.label && 'rotate-180')}
                    aria-hidden="true"
                  />
                </button>
                {openDropdown === item.label && (
                  <div className="absolute left-1/2 top-full z-50 w-[28rem] -translate-x-1/2 pt-2">
                    <div className="grid gap-1 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl">
                      {item.children.map((c) => (
                        <Link
                          key={c.to}
                          to={c.to}
                          className="rounded-xl px-4 py-3 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-brand"
                        >
                          <span className="block text-sm font-semibold text-navy">{c.label}</span>
                          {c.description && <span className="mt-0.5 block text-sm text-slate-500">{c.description}</span>}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <NavLink key={item.to} to={item.to} end={item.to === '/'} className={linkClass}>
                {item.label}
              </NavLink>
            ),
          )}
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild size="sm" className="hidden sm:inline-flex">
            <Link to={ctaLink}>
              {CTA_LABELS.discoveryCallCompact} <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
          <button
            ref={menuBtnRef}
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/20 text-white lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <MobileMenu open={open} onClose={() => setOpen(false)} toggleRef={menuBtnRef} />
    </header>
  )
}
