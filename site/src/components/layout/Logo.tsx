import { Link } from 'react-router-dom'

/** The JK mark. `onDark` picks the white-and-orange version for the navy header and footer. */
export function LogoMark({ onDark = true, className = 'h-10 w-auto' }: { onDark?: boolean; className?: string }) {
  return <img src={onDark ? '/images/sized/jk-mark-on-dark-98.webp' : '/images/sized/jk-mark-98.webp'} width={98} height={80} alt="" className={className} decoding="async" />
}

export function Logo({ light = true }: { light?: boolean }) {
  return (
    <Link to="/" className="flex items-center gap-3">
      <LogoMark onDark={light} />
      <span className="leading-none">
        <span className={`block text-lg font-bold ${light ? 'text-white' : 'text-navy'}`}>JwithKP</span>
        <span className={`block text-[10px] font-semibold uppercase tracking-[0.28em] ${light ? 'text-cyan2' : 'text-brand'}`}>Technology</span>
      </span>
    </Link>
  )
}
