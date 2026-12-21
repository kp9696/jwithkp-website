// Enquiry submission: POST /api/enquiry (Cloudflare Pages Function: Turnstile, D1, email).
import { SERVICE_IDS, isServiceId, type ServiceId } from '../../shared/serviceIds.ts'

const serviceLabels: Record<ServiceId, string> = {
  call: 'A free 30-minute call (not sure yet)',
  'it-assessment': 'IT Infrastructure Assessment (Custom Scope Review)',
  'it-infrastructure-assessment': 'IT Infrastructure & Security Assessment (3–5 Day Package)',
  'startup-it-launch-pack': 'Startup IT Launch Pack (Package)',
  'managed-it-retainer': 'Managed IT Retainer (Package)',
  'it-infrastructure': 'IT Infrastructure & Server Management',
  cloud: 'Cloud Solutions (Azure / AWS)',
  'network-design': 'Network & Firewall Security',
  cybersecurity: 'Cybersecurity & Security Monitoring',
  virtualization: 'Virtualization & Private Cloud (Proxmox / VMware)',
  'backup-dr': 'Backup & Disaster Recovery',
  'microsoft-365': 'Microsoft 365',
  'managed-it': 'IT Monitoring & Managed Support',
  'software-development': 'Web Application Development',
  'website-development': 'Website Development',
  'open-source': 'Open-source solutions',
  commercial: 'Commercial IT Solutions',
}

export const serviceOptions = SERVICE_IDS.map((value) => ({ value, label: serviceLabels[value] }))

export const budgetOptions = ['Not sure yet', 'Under ₹50,000', '₹50,000 – ₹2 lakh', '₹2 – ₹10 lakh', 'Above ₹10 lakh']

export const teamSizeOptions: { value: string; label: string }[] = [
  { value: 'just-me', label: 'Just me' },
  { value: '2-10', label: '2–10' },
  { value: '11-25', label: '11–25' },
  { value: '26-50', label: '26–50' },
  { value: '51-200', label: '51–200' },
  { value: '200+', label: '200+' },
]

export function isTeamSize(v: string): boolean {
  return teamSizeOptions.some((o) => o.value === v)
}

export function teamSizeLabel(v: string | undefined): string {
  return teamSizeOptions.find((o) => o.value === v)?.label ?? ''
}

export function servicePresetFromSearch(search: string): ServiceId | '' {
  const q = new URLSearchParams(search)
  const service = q.get('service')
  if (service && isServiceId(service)) return service
  return q.get('intent') === 'call' ? 'call' : ''
}

export function teamSizePresetFromSearch(search: string): string {
  const size = new URLSearchParams(search).get('size')
  return size && isTeamSize(size) ? size : ''
}

export interface EnquiryInput {
  name: string
  company: string
  email: string
  phone: string
  service: string
  budget: string
  teamSize?: string
  message: string
  website: string // honeypot: must stay empty
  startedAt: number
}

export type EnquiryErrors = Partial<Record<'name' | 'email' | 'service' | 'message' | 'phone', string>>

export function validate(d: EnquiryInput): EnquiryErrors {
  const e: EnquiryErrors = {}
  if (d.name.trim().length < 2) e.name = 'Please enter your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email.trim())) e.email = 'Please enter a valid business email.'
  if (d.phone.trim() && !/^[+\d][\d\s()-]{6,}$/.test(d.phone.trim())) e.phone = 'Please enter a valid phone number.'
  if (!d.service) e.service = 'Please choose a service.'
  if (d.message.trim().length < 10) e.message = 'Please describe your requirement in a sentence or two.'
  return e
}

export type SubmitResult =
  | { status: 'ok'; reference?: string }
  | { status: 'invalid'; message: string; fields?: EnquiryErrors }
  | { status: 'failed'; message?: string }

export async function submitEnquiry(d: EnquiryInput, turnstileToken = ''): Promise<SubmitResult> {
  try {
    const label = d.teamSize && isTeamSize(d.teamSize) ? teamSizeLabel(d.teamSize) : ''
    const prefix = label && !d.message.trimStart().startsWith('Team size:') ? `Team size: ${label}. ` : ''
    const res = await fetch('/api/enquiry', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...d, message: prefix + d.message, elapsedMs: Date.now() - d.startedAt, turnstileToken, sourcePage: window.location.pathname }),
    })
    const data = (await res.json().catch(() => ({}))) as { ok?: boolean; reference?: string; error?: string; fields?: EnquiryErrors }
    if (res.ok && data.ok) return { status: 'ok', reference: data.reference }
    if (res.status === 400 || res.status === 403 || res.status === 429) return { status: 'invalid', message: data.error ?? 'Please check the form and try again.', fields: data.fields }
    return { status: 'failed' }
  } catch {
    return { status: 'failed' }
  }
}
