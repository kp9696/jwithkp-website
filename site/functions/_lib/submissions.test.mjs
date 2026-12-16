import { afterEach, beforeEach, test } from 'node:test'
import assert from 'node:assert/strict'
import { onRequestPost as submitEnquiry } from '../api/enquiry.ts'
import { onRequestPost as submitNewsletter } from '../api/newsletter.ts'

let originalFetch

beforeEach(() => {
  originalFetch = globalThis.fetch
})

afterEach(() => {
  globalThis.fetch = originalFetch
})

class FakeDb {
  constructor({ rateCount = 1 } = {}) {
    this.rateCount = rateCount
    this.rateCalls = []
    this.enquiries = []
    this.newsletters = []
  }

  prepare(sql) {
    const db = this
    return {
      bind(...args) {
        return {
          async first() {
            if (sql.includes('jwithkp_website_rate_limits')) {
              db.rateCalls.push(args)
              return { count: db.rateCount }
            }
            throw new Error(`Unexpected D1 first() query: ${sql}`)
          },
          async run() {
            if (sql.includes('INSERT INTO enquiries')) {
              db.enquiries.push(args)
              return { success: true }
            }
            if (sql.includes('INSERT INTO newsletter_subscriptions')) {
              if (db.newsletters.some((r) => r[0] === args[0])) {
                throw new Error('UNIQUE constraint failed: newsletter_subscriptions.email')
              }
              db.newsletters.push(args)
              return { success: true }
            }
            throw new Error(`Unexpected D1 run() query: ${sql}`)
          },
        }
      },
    }
  }
}

function makeEnv(db, overrides = {}) {
  return {
    DB: db,
    IP_SALT: 'test-ip-salt',
    SITE_ORIGIN: 'https://www.jwithkp.com',
    NOTIFY_EMAIL: 'sales@example.com',
    FROM_EMAIL: 'JwithKP Technology <enquiries@example.com>',
    RESEND_API_KEY: 'test-resend-key',
    ...overrides,
  }
}

function makeRequest(path, payload) {
  return new Request(`https://www.jwithkp.com${path}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Origin: 'https://www.jwithkp.com',
      'CF-Connecting-IP': '203.0.113.10',
      'User-Agent': 'node-test',
    },
    body: JSON.stringify(payload),
  })
}

async function invoke(handler, path, payload, env) {
  const pending = []
  const ctx = {
    request: makeRequest(path, payload),
    env,
    waitUntil: (promise) => pending.push(promise),
    next: async () => new Response(null),
    params: {},
    data: {},
  }
  const response = await handler(ctx)
  await Promise.all(pending)
  return { response, body: await response.json(), pending }
}

function mockFetch({ turnstileSuccess = true } = {}) {
  const calls = []
  globalThis.fetch = async (input, init = {}) => {
    const url = typeof input === 'string' ? input : input.url
    calls.push({ url, init })
    if (url.includes('challenges.cloudflare.com/turnstile')) {
      return new Response(JSON.stringify({ success: turnstileSuccess }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      })
    }
    if (url.includes('api.resend.com/emails')) {
      return new Response(JSON.stringify({ id: 'mock-email' }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      })
    }
    throw new Error(`Unexpected fetch: ${url}`)
  }
  return calls
}

const validEnquiry = {
  name: 'Test User',
  company: 'Test Co',
  email: 'test@example.com',
  phone: '',
  service: 'call',
  budget: '',
  message: 'This is a long enough test enquiry message.',
  sourcePage: '/contact',
  website: '',
  turnstileToken: '',
  elapsedMs: 9000,
}

const validNewsletter = {
  email: 'Subscriber@Example.com',
  consent: 'yes',
  trap: '',
  elapsedMs: 9000,
}

test('fast legitimate enquiry is stored and queued for email', async () => {
  const db = new FakeDb()
  const fetchCalls = mockFetch()
  const { response, body, pending } = await invoke(
    submitEnquiry,
    '/api/enquiry',
    { ...validEnquiry, elapsedMs: 1 },
    makeEnv(db),
  )

  assert.equal(response.status, 200)
  assert.equal(body.ok, true)
  assert.match(body.reference, /^JWK-/)
  assert.equal(body.reference, db.enquiries[0][0])
  assert.equal(db.enquiries.length, 1)
  assert.equal(db.enquiries[0][1], 'Test User')
  assert.equal(db.rateCalls[0][0].startsWith('enq:'), true)
  assert.equal(pending.length, 1)
  assert.equal(fetchCalls.filter((call) => call.url.includes('api.resend.com')).length, 2)
})

test('normal valid enquiry is stored and queued for email', async () => {
  const db = new FakeDb()
  const fetchCalls = mockFetch()
  const { response, body } = await invoke(
    submitEnquiry,
    '/api/enquiry',
    validEnquiry,
    makeEnv(db),
  )

  assert.equal(response.status, 200)
  assert.equal(body.ok, true)
  assert.equal(db.enquiries.length, 1)
  assert.equal(fetchCalls.filter((call) => call.url.includes('api.resend.com')).length, 2)
})

test('enquiry honeypot is rejected without success or persistence', async () => {
  const db = new FakeDb()
  const fetchCalls = mockFetch()
  const { response, body, pending } = await invoke(
    submitEnquiry,
    '/api/enquiry',
    { ...validEnquiry, website: 'bot-filled' },
    makeEnv(db),
  )

  assert.equal(response.status, 400)
  assert.equal(body.ok, false)
  assert.equal('reference' in body, false)
  assert.equal(db.enquiries.length, 0)
  assert.equal(db.rateCalls.length, 0)
  assert.equal(pending.length, 0)
  assert.equal(fetchCalls.length, 0)
})

test('enquiry Turnstile failure is rejected without success or persistence', async () => {
  const db = new FakeDb()
  const fetchCalls = mockFetch({ turnstileSuccess: false })
  const { response, body, pending } = await invoke(
    submitEnquiry,
    '/api/enquiry',
    { ...validEnquiry, turnstileToken: 'bad-token' },
    makeEnv(db, { TURNSTILE_SECRET: 'test-turnstile-secret' }),
  )

  assert.equal(response.status, 400)
  assert.equal(body.ok, false)
  assert.equal('reference' in body, false)
  assert.equal(db.enquiries.length, 0)
  assert.equal(pending.length, 0)
  assert.equal(fetchCalls.filter((call) => call.url.includes('api.resend.com')).length, 0)
})

test('enquiry rate limit is rejected without success or persistence', async () => {
  const db = new FakeDb({ rateCount: 6 })
  const fetchCalls = mockFetch()
  const { response, body, pending } = await invoke(
    submitEnquiry,
    '/api/enquiry',
    validEnquiry,
    makeEnv(db),
  )

  assert.equal(response.status, 429)
  assert.equal(body.ok, false)
  assert.equal('reference' in body, false)
  assert.equal(db.enquiries.length, 0)
  assert.equal(pending.length, 0)
  assert.equal(fetchCalls.length, 0)
})

test('fast legitimate newsletter signup is stored and queued for email', async () => {
  const db = new FakeDb()
  const fetchCalls = mockFetch()
  const { response, body, pending } = await invoke(
    submitNewsletter,
    '/api/newsletter',
    { ...validNewsletter, elapsedMs: 1 },
    makeEnv(db),
  )

  assert.equal(response.status, 200)
  assert.equal(body.ok, true)
  assert.equal(db.newsletters.length, 1)
  assert.equal(db.newsletters[0][0], 'subscriber@example.com')
  assert.equal(db.rateCalls[0][0].startsWith('nl:'), true)
  assert.equal(pending.length, 1)
  assert.equal(fetchCalls.filter((call) => call.url.includes('api.resend.com')).length, 1)
})

test('normal valid newsletter signup is stored and queued for email', async () => {
  const db = new FakeDb()
  const fetchCalls = mockFetch()
  const { response, body } = await invoke(
    submitNewsletter,
    '/api/newsletter',
    validNewsletter,
    makeEnv(db),
  )

  assert.equal(response.status, 200)
  assert.equal(body.ok, true)
  assert.equal(db.newsletters.length, 1)
  assert.equal(fetchCalls.filter((call) => call.url.includes('api.resend.com')).length, 1)
})

test('newsletter honeypot is rejected without success or persistence', async () => {
  const db = new FakeDb()
  const fetchCalls = mockFetch()
  const { response, body, pending } = await invoke(
    submitNewsletter,
    '/api/newsletter',
    { ...validNewsletter, trap: 'bot-filled' },
    makeEnv(db),
  )

  assert.equal(response.status, 400)
  assert.equal(body.ok, false)
  assert.equal('reference' in body, false)
  assert.equal(db.newsletters.length, 0)
  assert.equal(db.rateCalls.length, 0)
  assert.equal(pending.length, 0)
  assert.equal(fetchCalls.length, 0)
})

test('newsletter rate limit is rejected without success or persistence', async () => {
  const db = new FakeDb({ rateCount: 4 })
  const fetchCalls = mockFetch()
  const { response, body, pending } = await invoke(
    submitNewsletter,
    '/api/newsletter',
    validNewsletter,
    makeEnv(db),
  )

  assert.equal(response.status, 429)
  assert.equal(body.ok, false)
  assert.equal(db.newsletters.length, 0)
  assert.equal(db.rateCalls.length, 1)
  assert.equal(pending.length, 0)
  assert.equal(fetchCalls.length, 0)
})

test('newsletter signup with missing email is rejected without persistence or email', async () => {
  const db = new FakeDb()
  const fetchCalls = mockFetch()
  const { response, body, pending } = await invoke(
    submitNewsletter,
    '/api/newsletter',
    { ...validNewsletter, email: '' },
    makeEnv(db),
  )

  assert.equal(response.status, 400)
  assert.equal(body.ok, false)
  assert.equal(db.newsletters.length, 0)
  assert.equal(pending.length, 0)
  assert.equal(fetchCalls.length, 0)
})

test('newsletter signup with invalid email is rejected without persistence or email', async () => {
  const db = new FakeDb()
  const fetchCalls = mockFetch()
  const { response, body, pending } = await invoke(
    submitNewsletter,
    '/api/newsletter',
    { ...validNewsletter, email: 'not-an-email' },
    makeEnv(db),
  )

  assert.equal(response.status, 400)
  assert.equal(body.ok, false)
  assert.equal(db.newsletters.length, 0)
  assert.equal(pending.length, 0)
  assert.equal(fetchCalls.length, 0)
})

test('newsletter signup without consent is rejected without persistence or email', async () => {
  for (const payload of [{ ...validNewsletter, consent: undefined }, { ...validNewsletter, consent: 'no' }, { ...validNewsletter, consent: false }]) {
    const db = new FakeDb()
    const fetchCalls = mockFetch()
    const { response, body, pending } = await invoke(submitNewsletter, '/api/newsletter', payload, makeEnv(db))

    assert.equal(response.status, 400)
    assert.equal(body.ok, false)
    assert.equal(db.newsletters.length, 0)
    assert.equal(pending.length, 0)
    assert.equal(fetchCalls.length, 0)
  }
})

test('duplicate newsletter signup returns ok silently and sends no second confirmation', async () => {
  const db = new FakeDb()
  const fetchCalls = mockFetch()
  const env = makeEnv(db)

  const first = await invoke(submitNewsletter, '/api/newsletter', validNewsletter, env)
  assert.equal(first.response.status, 200)
  assert.equal(first.body.ok, true)
  assert.equal(db.newsletters.length, 1)
  assert.equal(fetchCalls.filter((c) => c.url.includes('api.resend.com')).length, 1)

  const second = await invoke(submitNewsletter, '/api/newsletter', validNewsletter, env)
  assert.equal(second.response.status, 200)
  assert.equal(second.body.ok, true)
  assert.equal(db.newsletters.length, 1)
  assert.equal(second.pending.length, 0)
  assert.equal(fetchCalls.filter((c) => c.url.includes('api.resend.com')).length, 1)
})

test('newsletter signup fails closed when IP_SALT is not configured', async () => {
  const db = new FakeDb()
  const fetchCalls = mockFetch()
  const { response, body, pending } = await invoke(
    submitNewsletter,
    '/api/newsletter',
    validNewsletter,
    makeEnv(db, { IP_SALT: '' }),
  )

  assert.equal(response.status, 503)
  assert.equal(body.ok, false)
  assert.equal(db.newsletters.length, 0)
  assert.equal(pending.length, 0)
  assert.equal(fetchCalls.length, 0)
})
