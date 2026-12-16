import { afterEach, beforeEach, test } from 'node:test'
import assert from 'node:assert/strict'
import { servicePresetFromSearch, submitEnquiry, teamSizePresetFromSearch } from './enquiry.ts'

let originalFetch
let originalWindow

beforeEach(() => {
  originalFetch = globalThis.fetch
  originalWindow = globalThis.window
  globalThis.window = { location: { pathname: '/contact' } }
})

afterEach(() => {
  globalThis.fetch = originalFetch
  if (originalWindow === undefined) delete globalThis.window
  else globalThis.window = originalWindow
})

const input = {
  name: 'Test User',
  company: 'Test Co',
  email: 'test@example.com',
  phone: '',
  service: 'call',
  budget: '',
  message: 'This is a long enough test enquiry message.',
  website: '',
  startedAt: Date.now() - 3000,
}

test('successful enquiry response returns its reference', async () => {
  const calls = []
  globalThis.fetch = async (url, init) => {
    calls.push({ url, init })
    return new Response(JSON.stringify({ ok: true, reference: 'JWK-TEST-12345' }), { status: 200 })
  }

  const result = await submitEnquiry(input, 'turnstile-token')

  assert.deepEqual(result, { status: 'ok', reference: 'JWK-TEST-12345' })
  assert.equal(calls.length, 1)
  assert.equal(calls[0].url, '/api/enquiry')
  assert.equal(calls[0].init.method, 'POST')
  const body = JSON.parse(calls[0].init.body)
  assert.equal(body.service, 'call')
  assert.equal(body.sourcePage, '/contact')
  assert.equal(body.turnstileToken, 'turnstile-token')
  assert.equal(body.elapsedMs >= 3000, true)
})

test('validation response is surfaced to the form', async () => {
  globalThis.fetch = async () => new Response(JSON.stringify({
    ok: false,
    error: 'Please check the highlighted fields.',
    fields: { service: 'Please choose a service.' },
  }), { status: 400 })

  const result = await submitEnquiry(input, '')

  assert.equal(result.status, 'invalid')
  assert.equal(result.message, 'Please check the highlighted fields.')
  assert.deepEqual(result.fields, { service: 'Please choose a service.' })
})

test('rate-limit response is surfaced to the form', async () => {
  globalThis.fetch = async () => new Response(JSON.stringify({
    ok: false,
    error: 'Too many enquiries from this connection.',
  }), { status: 429 })

  const result = await submitEnquiry(input, '')

  assert.equal(result.status, 'invalid')
  assert.equal(result.message, 'Too many enquiries from this connection.')
})

test('server failure is not treated as success', async () => {
  globalThis.fetch = async () => new Response(JSON.stringify({ ok: false }), { status: 500 })

  const result = await submitEnquiry(input, '')

  assert.deepEqual(result, { status: 'failed' })
})

test('success status with ok:false is not treated as success', async () => {
  globalThis.fetch = async () => new Response(JSON.stringify({ ok: false }), { status: 200 })

  const result = await submitEnquiry(input, '')

  assert.deepEqual(result, { status: 'failed' })
})

test('network failure is not treated as success', async () => {
  globalThis.fetch = async () => { throw new Error('network down') }

  const result = await submitEnquiry(input, '')

  assert.deepEqual(result, { status: 'failed' })
})

test('teamSizePresetFromSearch accepts every ROI team-size band', () => {
  for (const size of ['just-me', '2-10', '11-25', '26-50', '51-200', '200+']) {
    assert.equal(teamSizePresetFromSearch(`?size=${encodeURIComponent(size)}`), size)
  }
})

test('teamSizePresetFromSearch returns empty for missing or invalid size', () => {
  assert.equal(teamSizePresetFromSearch(''), '')
  assert.equal(teamSizePresetFromSearch('?intent=call'), '')
  assert.equal(teamSizePresetFromSearch('?size='), '')
  assert.equal(teamSizePresetFromSearch('?size=huge'), '')
  assert.equal(teamSizePresetFromSearch('?size=0'), '')
  assert.equal(teamSizePresetFromSearch('?size=11-25x'), '')
})

test('service and intent presets are preserved alongside size', () => {
  assert.equal(servicePresetFromSearch('?intent=call&size=11-25'), 'call')
  assert.equal(servicePresetFromSearch('?service=cloud&size=200%2B'), 'cloud')
  assert.equal(servicePresetFromSearch('?service=cloud&intent=call'), 'cloud')
  assert.equal(servicePresetFromSearch('?size=11-25'), '')
  assert.equal(teamSizePresetFromSearch('?service=cloud&intent=call'), '')
})

test('ROI-to-Contact URL preselects both the call service and the team size', () => {
  // Mirrors the link Roi.tsx builds: /contact?intent=call&size=<value>#enquiry
  const search = `?intent=call&size=${encodeURIComponent('200+')}`
  assert.equal(servicePresetFromSearch(search), 'call')
  assert.equal(teamSizePresetFromSearch(search), '200+')
})

async function submittedBody(payload) {
  let body
  globalThis.fetch = async (url, init) => {
    body = JSON.parse(init.body)
    return new Response(JSON.stringify({ ok: true, reference: 'JWK-TEST-12345' }), { status: 200 })
  }
  await submitEnquiry(payload, '')
  return body
}

test('valid team size is carried into the submitted message', async () => {
  const body = await submittedBody({ ...input, teamSize: '11-25' })
  assert.ok(body.message.startsWith('Team size: 11–25. '))
  assert.ok(body.message.includes(input.message))
})

test('manually changed team size is what gets submitted', async () => {
  const body = await submittedBody({ ...input, teamSize: '51-200' })
  assert.ok(body.message.startsWith('Team size: 51–200. '))
})

test('missing or invalid team size leaves the message unchanged', async () => {
  const missing = await submittedBody({ ...input })
  assert.equal(missing.message, input.message)
  const invalid = await submittedBody({ ...input, teamSize: 'huge' })
  assert.equal(invalid.message, input.message)
})

test('team size prefix is not duplicated when the message already has one', async () => {
  const body = await submittedBody({ ...input, teamSize: '2-10', message: 'Team size: 2–10. We need email and backups set up.' })
  assert.equal(body.message.split('Team size:').length - 1, 1)
})
