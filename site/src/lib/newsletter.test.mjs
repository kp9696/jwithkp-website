import { afterEach, beforeEach, test } from 'node:test'
import assert from 'node:assert/strict'
import { submitNewsletter } from './newsletter.ts'

let originalFetch

beforeEach(() => {
  originalFetch = globalThis.fetch
})

afterEach(() => {
  globalThis.fetch = originalFetch
})

const input = {
  email: 'subscriber@example.com',
  consent: true,
  trap: '',
  elapsedMs: 1,
}

test('fast successful newsletter signup returns ok', async () => {
  const calls = []
  globalThis.fetch = async (url, init) => {
    calls.push({ url, init })
    return new Response(JSON.stringify({ ok: true }), { status: 200 })
  }

  const result = await submitNewsletter(input)

  assert.deepEqual(result, { status: 'ok' })
  assert.equal(calls.length, 1)
  assert.equal(calls[0].url, '/api/newsletter')
  assert.equal(calls[0].init.method, 'POST')
  const body = JSON.parse(calls[0].init.body)
  assert.equal(body.email, 'subscriber@example.com')
  assert.equal(body.consent, 'yes')
  assert.equal(body.elapsedMs, 1)
})

test('newsletter validation rejection is surfaced as an error', async () => {
  globalThis.fetch = async () => new Response(JSON.stringify({
    ok: false,
    error: 'Please check the form and try again.',
  }), { status: 400 })

  assert.deepEqual(await submitNewsletter(input), { status: 'failed' })
})

test('newsletter rate-limit rejection is surfaced as an error', async () => {
  globalThis.fetch = async () => new Response(JSON.stringify({ ok: false }), { status: 429 })

  assert.deepEqual(await submitNewsletter(input), { status: 'failed' })
})

test('newsletter ok:false response is not treated as success', async () => {
  globalThis.fetch = async () => new Response(JSON.stringify({ ok: false }), { status: 200 })

  assert.deepEqual(await submitNewsletter(input), { status: 'failed' })
})

test('newsletter network failure is not treated as success', async () => {
  globalThis.fetch = async () => { throw new Error('network down') }

  assert.deepEqual(await submitNewsletter(input), { status: 'failed' })
})

test('consent is sent from the submitted value, not assumed', async () => {
  const calls = []
  globalThis.fetch = async (url, init) => {
    calls.push({ url, init })
    return new Response(JSON.stringify({ ok: true }), { status: 200 })
  }

  await submitNewsletter({ ...input, consent: true })
  assert.equal(JSON.parse(calls[0].init.body).consent, 'yes')

  await submitNewsletter({ ...input, consent: false })
  assert.equal(JSON.parse(calls[1].init.body).consent, 'no')
  assert.notEqual(JSON.parse(calls[1].init.body).consent, 'yes')
})
