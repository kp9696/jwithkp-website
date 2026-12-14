// Enquiry submission: POST /api/enquiry (Cloudflare Pages Function: Turnstile, D1, email).
export const serviceOptions = [
  { value: 'call', label: 'A free 30-minute call (not sure yet)' },
  { value: 'it-assessment', label: 'IT Infrastructure Assessment (Custom Scope Review)' },
  { value: 'it-infrastructure-assessment', label: 'IT Infrastructure & Security Assessment (3–5 Day Package)' },
  { value: 'startup-it-launch-pack', label: 'Startup IT Launch Pack (Package)' },
  { value: 'managed-it-retainer', label: 'Managed IT Retainer (Package)' },
  { value: 'it-infrastructure', label: 'IT Infrastructure & Server Management' },
  { value: 'cloud', label: 'Cloud Solutions (Azure / AWS)' },
  { value: 'network-design', label: 'Network & Firewall Security' },
  { value: 'cybersecurity', label: 'Cybersecurity & Security Monitoring' },
  { value: 'virtualization', label: 'Virtualization & Private Cloud (Proxmox / VMware)' },
  { value: 'backup-dr', label: 'Backup & Disaster Recovery' },
  { value: 'microsoft-365', label: 'Microsoft 365' },
  { value: 'managed-it', label: 'IT Monitoring & Managed Support' },
  { value: 'software-development', label: 'Web Application Development' },
  { value: 'website-development', label: 'Website Development' },
  { value: 'open-source', label: 'Open-Source Solutions' },
  { value: 'commercial', label: 'Commercial IT Solutions' },
]

export const budgetOptions = ['Not sure yet', 'Under ₹50,000', '₹50,000 – ₹2 lakh', '₹2 – ₹10 lakh', 'Above ₹10 lakh']

export interface EnquiryInput {
  name: string
  company: string
  email: string
  phone: string
  service: string
  budget: string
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
    const res = await fetch('/api/enquiry', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...d, elapsedMs: Date.now() - d.startedAt, turnstileToken, sourcePage: window.location.pathname }),
    })
    const data = (await res.json().catch(() => ({}))) as { ok?: boolean; reference?: string; error?: string; fields?: EnquiryErrors }
    if (res.ok && data.ok) return { status: 'ok', reference: data.reference }
    if (res.status === 400 || res.status === 403 || res.status === 429) return { status: 'invalid', message: data.error ?? 'Please check the form and try again.', fields: data.fields }
    return { status: 'failed' }
  } catch {
    return { status: 'failed' }
  }
}
