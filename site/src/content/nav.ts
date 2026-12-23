import { servicePages } from './servicePages'

export interface NavItem { label: string; to: string; description?: string; external?: boolean }

export const serviceLinks: NavItem[] = [
  { label: 'All services', to: '/services', description: 'Explore all core IT services, packages and retainers' },
  ...servicePages
    .filter((p) => p.kind === 'services' && p.path !== '/services/managed-it')
    .map((p) => ({ label: p.crumb, to: p.path, description: p.sub })),
  { label: 'IT consultancy packages', to: '/it-consultancy-packages', description: 'Assessment and startup setup projects, plus optional managed IT' },
  { label: 'Managed IT services (optional support)', to: '/services/managed-it', description: 'Business-hours support after a project' },
]

export const solutionLinks: NavItem[] = [
  { label: 'Open-source solutions', to: '/solutions/open-source', description: 'Flexible and cost-effective' },
  { label: 'Commercial solutions', to: '/solutions/commercial', description: 'Implementation and support for commercial technology' },
  { label: 'Technologies', to: '/technologies', description: 'The platforms we implement and support' },
  { label: 'IT cost estimator', to: '/it-cost-estimator', description: 'Plan your IT budget' },
]

export const mainNav: { label: string; to: string; children?: NavItem[] }[] = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services', children: serviceLinks },
  { label: 'Solutions', to: '/solutions/open-source', children: solutionLinks },
  { label: 'Projects', to: '/projects' },
  { label: 'Insights', to: '/insights' },
]

export const ctaLink = '/contact?intent=call#enquiry'
