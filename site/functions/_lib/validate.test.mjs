/**
 * Tests for functions/_lib/validate.ts
 * Run with: node functions/_lib/validate.test.mjs
 *
 * Imports the real frontend and backend service definitions instead of
 * maintaining copied lists in this test.
 */

import { parseEnquiry, SERVICES, SERVICE_LABELS } from './validate.ts'
import { SERVICE_IDS, isServiceId } from '../../shared/serviceIds.ts'
import { serviceOptions, servicePresetFromSearch } from '../../src/lib/enquiry.ts'
import { consultancyPackages } from '../../src/content/packages.ts'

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

const frontendValues = serviceOptions.map((s) => s.value)
const backendValues = [...SERVICES]
const sharedValues = [...SERVICE_IDS]

// ── 1. Shared source of truth ────────────────────────────────────────────────
section('1. Shared service IDs are complete and unique')

assert(`Shared count is 17 (got ${sharedValues.length})`, sharedValues.length === 17)
assert('Shared service IDs are unique', new Set(sharedValues).size === sharedValues.length)
assert('Backend SERVICES is the shared SERVICE_IDS list', SERVICES === SERVICE_IDS)
assert(
  'Every shared service ID passes isServiceId',
  sharedValues.every((value) => isServiceId(value)),
)
assert(
  'isServiceId rejects an arbitrary value',
  isServiceId('it-infrastructure-assessment-extra') === false,
)

// ── 2. Frontend and backend use the same service values ──────────────────────
section('2. Frontend / backend service value symmetry')

assert(
  `Frontend count (${frontendValues.length}) === shared count (${sharedValues.length})`,
  frontendValues.length === sharedValues.length,
)
assert(
  'Frontend service values are unique',
  new Set(frontendValues).size === frontendValues.length,
)

for (const value of sharedValues) {
  assert(`Shared value '${value}' is present in frontend serviceOptions`, frontendValues.includes(value))
}

for (const value of frontendValues) {
  assert(`Frontend value '${value}' is present in shared SERVICE_IDS`, sharedValues.includes(value))
}

for (const value of backendValues) {
  assert(`Backend value '${value}' is present in shared SERVICE_IDS`, sharedValues.includes(value))
}

for (const option of serviceOptions) {
  assert(`Frontend option '${option.value}' has a non-empty label`, typeof option.label === 'string' && option.label.length > 0)
}

// ── 3. Every current frontend service value is accepted ─────────────────────
section('3. Every frontend service value is accepted by backend')

for (const { value } of serviceOptions) {
  const result = parseEnquiry({ ...validBase, service: value })
  assert(`service='${value}' → ok`, result.ok === true)
}

// ── 4. Every backend service value is accepted ──────────────────────────────
section('4. Every backend service value is accepted')

for (const value of SERVICES) {
  const result = parseEnquiry({ ...validBase, service: value })
  assert(`service='${value}' → ok`, result.ok === true)
}

// ── 5. Package CTAs and contact preselection ────────────────────────────────
section('5. Package CTAs and contact preselection')

assert(`Package count is 3 (got ${consultancyPackages.length})`, consultancyPackages.length === 3)

for (const pkg of consultancyPackages) {
  assert(`Package '${pkg.id}' is a shared service ID`, isServiceId(pkg.id))
  assert(`Package '${pkg.id}' is accepted by parseEnquiry`, parseEnquiry({ ...validBase, service: pkg.id }).ok === true)
  assert(
    `Package '${pkg.id}' prefills Contact from ?service=`,
    servicePresetFromSearch(`?service=${encodeURIComponent(pkg.id)}`) === pkg.id,
  )
}

assert(
  'Main assessment CTA value is accepted',
  parseEnquiry({ ...validBase, service: 'it-infrastructure-assessment' }).ok === true,
)
assert(
  'Main assessment CTA value prefills Contact',
  servicePresetFromSearch('?service=it-infrastructure-assessment') === 'it-infrastructure-assessment',
)
assert(
  'Assessment page value is accepted',
  parseEnquiry({ ...validBase, service: 'it-assessment' }).ok === true,
)
assert(
  'Assessment page value prefills Contact',
  servicePresetFromSearch('?service=it-assessment') === 'it-assessment',
)

for (const value of sharedValues) {
  assert(
    `Contact prefills '${value}' from ?service=`,
    servicePresetFromSearch(`?service=${encodeURIComponent(value)}`) === value,
  )
}

assert('Contact prefills call from ?intent=call', servicePresetFromSearch('?intent=call') === 'call')
assert('Contact prefers ?service= over ?intent=call', servicePresetFromSearch('?intent=call&service=cloud') === 'cloud')
assert('Contact falls back to call for unknown ?service= when intent=call', servicePresetFromSearch('?service=unknown&intent=call') === 'call')
assert('Contact ignores unknown ?service=', servicePresetFromSearch('?service=unknown') === '')
assert('Contact ignores an empty query string', servicePresetFromSearch('') === '')
assert('Contact ignores an empty ?service=', servicePresetFromSearch('?service=') === '')

// ── 6. Invalid service values are still rejected ────────────────────────────
section('6. Invalid / arbitrary service values rejected')

const invalid = [
  '',
  ' ',
  'hack',
  'admin',
  'ALL',
  'it_infrastructure',
  'IT-Infrastructure',
  'free',
  'test',
  'it-infrastructure-assessment-extra',
  'startup-it-launch-pack-extra',
  'managed-it-retainer-extra',
]

for (const value of invalid) {
  const result = parseEnquiry({ ...validBase, service: value })
  assert(`service='${value}' → rejected (service error)`, result.ok === false && 'service' in result.errors)
}

for (const value of [undefined, null, 42, [], {}]) {
  const result = parseEnquiry({ ...validBase, service: value })
  assert(`service=${JSON.stringify(value)} → rejected (service error)`, result.ok === false && 'service' in result.errors)
}

// ── 7. Every backend service value has a label ──────────────────────────────
section('7. Every backend service value has a SERVICE_LABELS entry')

for (const value of SERVICE_IDS) {
  assert(
    `SERVICE_LABELS['${value}'] is defined`,
    typeof SERVICE_LABELS[value] === 'string' && SERVICE_LABELS[value].length > 0,
  )
}

// ── 8. Other validation rules remain intact ─────────────────────────────────
section('8. Other validation rules remain intact')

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
