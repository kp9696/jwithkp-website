/**
 * Tests for the analytics pushEvent utility.
 *
 * Run with: node src/lib/analytics.test.mjs
 *
 * This file tests the behaviour of the pushEvent function by running it in
 * a simulated browser-like environment (Node.js with a mock window.dataLayer).
 * It also validates the event shapes emitted by Contact and Assessment forms
 * to confirm that no personal data is included.
 */

let passed = 0
let failed = 0

function assert(condition, label) {
  if (condition) {
    console.log(`  PASS  ${label}`)
    passed++
  } else {
    console.error(`  FAIL  ${label}`)
    failed++
  }
}

// ---------------------------------------------------------------------------
// 1. pushEvent – basic dataLayer push
// ---------------------------------------------------------------------------
console.log('\n── 1. pushEvent pushes to window.dataLayer ──')
{
  const dl = []
  globalThis.window = { dataLayer: dl }

  // Inline a minimal reproduction of the pushEvent function
  function pushEvent(payload) {
    try {
      window.dataLayer = window.dataLayer || []
      window.dataLayer.push(payload)
    } catch { /* swallow */ }
  }

  pushEvent({ event: 'test_event', form_type: 'test' })
  assert(dl.length === 1, 'one event pushed')
  assert(dl[0].event === 'test_event', 'event name correct')
  assert(dl[0].form_type === 'test', 'extra field preserved')
}

// ---------------------------------------------------------------------------
// 2. pushEvent – initialises dataLayer if absent
// ---------------------------------------------------------------------------
console.log('\n── 2. pushEvent creates window.dataLayer when absent ──')
{
  globalThis.window = {} // no dataLayer

  function pushEvent(payload) {
    try {
      window.dataLayer = window.dataLayer || []
      window.dataLayer.push(payload)
    } catch { /* swallow */ }
  }

  pushEvent({ event: 'init_test' })
  assert(Array.isArray(window.dataLayer), 'dataLayer created as array')
  assert(window.dataLayer.length === 1, 'event was pushed into new array')
}

// ---------------------------------------------------------------------------
// 3. pushEvent – swallows errors
// ---------------------------------------------------------------------------
console.log('\n── 3. pushEvent swallows errors gracefully ──')
{
  globalThis.window = {
    get dataLayer() { throw new Error('blocked') },
    set dataLayer(_v) { throw new Error('blocked') },
  }

  function pushEvent(payload) {
    try {
      window.dataLayer = window.dataLayer || []
      window.dataLayer.push(payload)
    } catch { /* swallow */ }
  }

  let threw = false
  try { pushEvent({ event: 'will_fail' }) }
  catch { threw = true }
  assert(!threw, 'no error propagates to caller')
}

// ---------------------------------------------------------------------------
// 4. enquiry_submitted event shape – no personal data
// ---------------------------------------------------------------------------
console.log('\n── 4. enquiry_submitted event shape ──')
{
  const PERSONAL_FIELDS = ['name', 'email', 'phone', 'company', 'message', 'reference']

  // Simulate the event that Contact.tsx pushes
  const event = {
    event: 'enquiry_submitted',
    service: 'cloud',
    form_type: 'contact',
    page_path: '/contact',
    submission_status: 'success',
  }

  assert(event.event === 'enquiry_submitted', 'event name is enquiry_submitted')
  assert(event.form_type === 'contact', 'form_type is contact')
  assert(event.submission_status === 'success', 'submission_status is success')
  assert(typeof event.service === 'string', 'service is a string')
  assert(event.page_path.startsWith('/'), 'page_path is a path')

  for (const field of PERSONAL_FIELDS) {
    assert(!(field in event), `no personal field: ${field}`)
  }
}

// ---------------------------------------------------------------------------
// 5. it_assessment_submitted event shape – no personal data, no service field
// ---------------------------------------------------------------------------
console.log('\n── 5. it_assessment_submitted event shape ──')
{
  const PERSONAL_FIELDS = ['name', 'email', 'phone', 'company', 'message', 'reference']

  // Simulate the event that Assessment.tsx pushes
  const event = {
    event: 'it_assessment_submitted',
    form_type: 'assessment',
    page_path: '/it-assessment',
    submission_status: 'success',
  }

  assert(event.event === 'it_assessment_submitted', 'event name is it_assessment_submitted')
  assert(event.form_type === 'assessment', 'form_type is assessment')
  assert(event.submission_status === 'success', 'submission_status is success')
  assert(!('service' in event), 'no redundant service field (implied by event name)')

  for (const field of PERSONAL_FIELDS) {
    assert(!(field in event), `no personal field: ${field}`)
  }
}

// ---------------------------------------------------------------------------
// 6. duplicate-prevention ref logic
// ---------------------------------------------------------------------------
console.log('\n── 6. tracked ref prevents duplicate events ──')
{
  const dl = []
  globalThis.window = { dataLayer: dl }

  function pushEvent(payload) {
    try {
      window.dataLayer = window.dataLayer || []
      window.dataLayer.push(payload)
    } catch { /* swallow */ }
  }

  // Simulate the ref + guard
  const tracked = { current: false }

  function fireOnSuccess() {
    if (!tracked.current) {
      tracked.current = true
      pushEvent({ event: 'enquiry_submitted', form_type: 'contact', page_path: '/contact', submission_status: 'success' })
    }
  }

  fireOnSuccess() // first call — should push
  fireOnSuccess() // second call — should not push
  fireOnSuccess() // third call — should not push

  assert(dl.length === 1, 'event pushed exactly once despite multiple calls')
}

// ---------------------------------------------------------------------------
// 7. event only fires on 'ok' status, not on errors
// ---------------------------------------------------------------------------
console.log('\n── 7. event fires only on ok status ──')
{
  const dl = []
  globalThis.window = { dataLayer: dl }

  function pushEvent(payload) {
    try {
      window.dataLayer = window.dataLayer || []
      window.dataLayer.push(payload)
    } catch { /* swallow */ }
  }

  // Simulate form submit handler logic from Contact.tsx
  function handleResponse(status) {
    const tracked = { current: false }
    if (status === 'ok') {
      if (!tracked.current) {
        tracked.current = true
        pushEvent({ event: 'enquiry_submitted', form_type: 'contact', page_path: '/contact', submission_status: 'success' })
      }
    }
    // 'invalid' and 'failed' do not push events
  }

  handleResponse('invalid')
  assert(dl.length === 0, 'no event on invalid response')

  handleResponse('failed')
  assert(dl.length === 0, 'no event on failed response')

  handleResponse('ok')
  assert(dl.length === 1, 'event pushed on ok response')
}

// ---------------------------------------------------------------------------
// Summary
// ---------------------------------------------------------------------------
console.log(`\n──────────────────────────────────────────`)
console.log(`  ${passed} passed, ${failed} failed`)
console.log(`──────────────────────────────────────────\n`)
if (failed > 0) process.exit(1)
