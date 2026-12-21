import {
  Activity,
  AlertTriangle,
  AppWindow,
  Boxes,
  Briefcase,
  Building2,
  ClipboardList,
  Clock,
  Cloud,
  Database,
  DoorOpen,
  Eye,
  FileText,
  FileX,
  Flame,
  Gauge,
  GitBranch,
  GitMerge,
  Globe,
  Handshake,
  HardDrive,
  Headset,
  HeartPulse,
  Info,
  KeyRound,
  Laptop,
  Layers,
  LifeBuoy,
  LineChart,
  Lock,
  Mail,
  Network,
  Plug,
  RefreshCw,
  Scale,
  ScrollText,
  Search,
  SearchCheck,
  Server,
  ShieldCheck,
  ShoppingCart,
  Target,
  Terminal,
  Ticket,
  TrendingUp,
  UserCog,
  Users,
  Wallet,
  Wifi,
  Workflow,
  Wrench,
  Zap,
  type LucideIcon,
} from 'lucide-react'

// Icons are referenced by name from content files. Only the icons listed here are bundled
// (importing the whole library would add ~1.3 MB of JavaScript). Add a name here to use a new icon.
const icons: Record<string, LucideIcon> = {
  Activity,
  AlertTriangle,
  AppWindow,
  Boxes,
  Briefcase,
  Building2,
  ClipboardList,
  Clock,
  Cloud,
  Database,
  DoorOpen,
  Eye,
  FileText,
  FileX,
  Flame,
  Gauge,
  GitBranch,
  GitMerge,
  Globe,
  Handshake,
  HardDrive,
  Headset,
  HeartPulse,
  Info,
  KeyRound,
  Laptop,
  Layers,
  LifeBuoy,
  LineChart,
  Lock,
  Mail,
  Network,
  Plug,
  RefreshCw,
  Scale,
  ScrollText,
  Search,
  SearchCheck,
  Server,
  ShieldCheck,
  ShoppingCart,
  Target,
  Terminal,
  Ticket,
  TrendingUp,
  UserCog,
  Users,
  Wallet,
  Wifi,
  Workflow,
  Wrench,
  Zap,
}

/** Valid registered icon names. Use this type in content files for compile-time safety. */
export type IconName = keyof typeof icons

// Module-level set so each unknown name warns only once per page load; null in production (tree-shaken).
const warned: Set<string> | null = import.meta.env.DEV ? new Set() : null

const TONES = {
  blue: 'border-blue-200/80 bg-gradient-to-br from-blue-50 via-white to-cyan-50/80 text-brand shadow-[0_2px_10px_-3px_rgba(37,99,235,0.22)]',
  amber: 'border-amber-200/80 bg-gradient-to-br from-amber-50 via-white to-orange-50/80 text-amber-600 shadow-[0_2px_10px_-3px_rgba(217,119,6,0.2)]',
  indigo: 'border-indigo-200/80 bg-gradient-to-br from-indigo-50 via-white to-blue-50/80 text-indigo-600 shadow-[0_2px_10px_-3px_rgba(79,70,229,0.2)]',
  emerald: 'border-emerald-200/80 bg-gradient-to-br from-emerald-50 via-white to-teal-50/80 text-emerald-600 shadow-[0_2px_10px_-3px_rgba(5,150,105,0.2)]',
} as const

const SIZES = {
  sm: { box: 'h-9 w-9 rounded-lg', icon: 'h-4 w-4' },
  md: { box: 'h-11 w-11 rounded-xl', icon: 'h-5 w-5' },
  lg: { box: 'h-12 w-12 rounded-xl', icon: 'h-6 w-6' },
} as const

export type IconTone = keyof typeof TONES
export type IconSize = keyof typeof SIZES

export function Icon({ name, className }: { name: string; className?: string }) {
  const C = icons[name]
  if (!C) {
    if (import.meta.env.DEV && warned && !warned.has(name)) {
      warned.add(name)
      console.warn(`[Icon] Unknown icon name "${name}". Add it to src/components/Icon.tsx.`)
    }
    return <Server className={className} fill="currentColor" fillOpacity={0.14} strokeWidth={1.9} aria-hidden="true" />
  }
  return <C className={className} fill="currentColor" fillOpacity={0.14} strokeWidth={1.9} aria-hidden="true" />
}

/** Rich layered duotone icon badge used across service, challenge, and principle cards. */
export function IconBadge({ name, size = 'md', tone = 'blue', className = '' }: { name: string; size?: IconSize; tone?: IconTone; className?: string }) {
  const s = SIZES[size]
  return (
    <span className={`flex shrink-0 items-center justify-center border ring-1 ring-inset ring-white/80 ${s.box} ${TONES[tone]} ${className}`}>
      <Icon name={name} className={s.icon} />
    </span>
  )
}
