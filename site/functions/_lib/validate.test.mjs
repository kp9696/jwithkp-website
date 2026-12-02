/**
 * Tests for functions/_lib/validate.ts
 * Run with: node functions/_lib/validate.test.mjs
 *
 * Uses only Node built-ins — no test runner required.
 * crypto.getRandomValues is available in Node 18+.
 */

// --- minimal import shim (TypeScript compiled inline) ---
// We test the logic directly by inlining the relevant parts, since
// the .ts file cannot be import()'d directly without a build step.

// Copy of SERVICES and SERVICE_LABELS from validate.ts (must stay in sync)
const SERVICES = [
  'call',
  'it-assessment',
  'it-infrastructure',
  'cloud',
  'network-design',
  'cybersecurity',
  'virtualization',
  'backup-dr',
  'microsoft-365',
  'managed-it',
  'software-development',
  'website-development',
  'open-source',
  'commercial',
]

const SERVICE_LABELS = {
  call: 'A free 30-minute call',
  'it-assessment': 'IT Assessment',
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
  'open-source': 'Open-Source Solutions',
  commercial: 'Commercial IT Solutions',
}

const BUDGETS = ['', 'Not sure yet', 'Under ₹50,000', '₹50,000 – ₹2 lakh', '₹2 – ₹10 lakh', 'Above ₹10 lakh']

const clean = (v, max) => (typeof v === 'string' ? v.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim().slice(0, max) : '')

function parseEnquiry(raw) {
  const v = {
    name: clean(raw.name, 120),
    company: clean(raw.company, 160),
    email: clean(raw.email, 200).toLowerCase(),
    phone: clean(raw.phone, 40),
    service: clean(raw.service, 40),
    budget: clean(raw.budget, 40),
    message: clean(raw.message, 4000),
    sourcePage: clean(raw.sourcePage, 200),
  }
  const errors = {}
  if (v.name.length < 2) errors.name = 'Please enter your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email)) errors.email = 'Please enter a valid email address.'
  if (v.phone && !/^[+\d][\d\s()-]{6,}$/.test(v.phone)) errors.phone = 'Please enter a valid phone number.'
  if (!SERVICES.includes(v.service)) errors.service = 'Please choose a service.'
  if (!BUDGETS.includes(v.budget)) v.budget = ''
  if (v.message.length < 10) errors.message = 'Please describe your requirement in a sentence or two.'
  return Object.keys(errors).length ? { ok: false, errors } : { ok: true, value: v }
}

// --- Frontend serviceOptions (copy from enquiry.ts — must stay in sync) ---
const serviceOptions = [
  { value: 'call', label: 'A free 30-minute call (not sure yet)' },
  { value: 'it-assessment', label: 'IT Assessment' },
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

// --- Test harness ---
let passed = 0
let failed = 0
const failures = []

function assert(description, condition) {
  if (condition) {
    passed++
    console.log(`  ✓ ${description}`)
  } else {
    failed++
    failures.push(description)
    console.log(`  ✗ FAIL: ${description}`)
  }
}

function section(title) {
  console.log(`\n${title}`)
  console.log('─'.repeat(title.length))
}

const validBase = {
  name: 'Test User',
  company: 'Test Co',
  email: 'test@example.com',
  phone: '',
  budget: '',
  message: 'This is a test message long enough.',
  sourcePage: '/contact',
}

// ── 1. All 14 valid service values must be accepted ──────────────────────────
section('1. All 14 valid service values accepted by backend')

for (const { value } of serviceOptions) {
  const result = parseEnquiry({ ...validBase, service: value })
  assert(`service='${value}' → ok`, result.ok === true)
}

// ── 2. Invalid service values must be rejected ───────────────────────────────
section('2. Invalid / arbitrary service values rejected')

const invalid = ['', ' ', 'hack', 'admin', 'ALL', 'it_infrastructure', 'IT-Infrastructure', 'free', 'test']
for (const v of invalid) {
  const result = parseEnquiry({ ...validBase, service: v })
  assert(`service='${v}' → rejected (service error)`, result.ok === false && 'service' in result.errors)
}

// ── 3. Backend SERVICES array matches frontend serviceOptions exactly ─────────
section('3. Frontend / backend service value symmetry')

const frontendValues = serviceOptions.map((s) => s.value).sort()
const backendValues = [...SERVICES].sort()

assert(
  `Frontend count (${frontendValues.length}) === backend count (${backendValues.length})`,
  frontendValues.length === backendValues.length,
)

for (const v of frontendValues) {
  assert(`Frontend value '${v}' present in backend SERVICES`, backendValues.includes(v))
}

for (const v of backendValues) {
  assert(`Backend value '${v}' present in frontend serviceOptions`, frontendValues.includes(v))
}

// ── 4. Every SERVICES value has a SERVICE_LABELS entry ───────────────────────
section('4. Every service value has a SERVICE_LABELS entry')

for (const v of SERVICES) {
  assert(`SERVICE_LABELS['${v}'] is defined`, typeof SERVICE_LABELS[v] === 'string' && SERVICE_LABELS[v].length > 0)
}

// ── 5. Validation still rejects genuinely bad fields ─────────────────────────
section('5. Other validation rules remain intact')

assert(
  'Missing name rejected',
  (() => { const r = parseEnquiry({ ...validBase, service: 'call', name: 'X' }); return !r.ok && 'name' in r.errors })(),
)
assert(
  'Invalid email rejected',
  (() => { const r = parseEnquiry({ ...validBase, service: 'call', email: 'notanemail' }); return !r.ok && 'email' in r.errors })(),
)
assert(
  'Short message rejected',
  (() => { const r = parseEnquiry({ ...validBase, service: 'call', message: 'short' }); return !r.ok && 'message' in r.errors })(),
)
assert(
  'Invalid phone rejected',
  (() => { const r = parseEnquiry({ ...validBase, service: 'call', phone: 'abc' }); return !r.ok && 'phone' in r.errors })(),
)
assert(
  'Valid phone accepted',
  (() => { const r = parseEnquiry({ ...validBase, service: 'call', phone: '+91 79829 12207' }); return r.ok === true })(),
)
assert(
  'Unknown budget silently cleared (not rejected)',
  (() => { const r = parseEnquiry({ ...validBase, service: 'call', budget: 'invalid_budget' }); return r.ok === true && r.value.budget === '' })(),
)
assert(
  'All valid fields → ok:true with correct service',
  (() => { const r = parseEnquiry({ ...validBase, service: 'it-assessment' }); return r.ok === true && r.value.service === 'it-assessment' })(),
)

// ── Summary ──────────────────────────────────────────────────────────────────
console.log(`\n${'═'.repeat(50)}`)
console.log(`Results: ${passed} passed, ${failed} failed`)
if (failures.length) {
  console.log('\nFailed assertions:')
  failures.forEach((f) => console.log(`  • ${f}`))
  process.exit(1)
} else {
  console.log('All tests passed.')
}
