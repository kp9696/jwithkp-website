import test from 'node:test'
import assert from 'node:assert/strict'
import { DATA, BANDS, inr, money, range, compute, verdict } from './estimatorEngine.ts'

test('inr converts USD using DATA.fx.usdInr and preserves INR', () => {
  assert.equal(inr({ cur: 'INR', amount: 170 }), 170)
  assert.equal(inr({ cur: 'USD', amount: 10 }), 10 * DATA.fx.usdInr)
})

test('money rounds to nearest 10 INR', () => {
  assert.equal(money(104), '₹100')
  assert.equal(money(106), '₹110')
})

test('range collapses equal endpoints and formats distinct ones', () => {
  assert.equal(range(500, 500), '₹500')
  assert.equal(range(500, 1000), '₹500 – ₹1,000')
})

test('compute essential security omits device security and SIEM rows', () => {
  const res = compute({ size: '2-10', apps: false, security: 'essential', work: 'remote' })
  assert.equal(res.band[0], BANDS['2-10'][0])
  assert.equal(res.rows.length, 2)
  assert.equal(res.entIncomplete, false)
  assert.ok(!res.unpriced.some((u) => u.includes('Office firewall')))
})

test('compute standard security with desktop apps uses Premium delta', () => {
  const res = compute({ size: '11-25', apps: true, copilot: false, security: 'standard', work: 'office' })
  assert.equal(res.rows.length, 3)
  assert.equal(res.rows[2].label, 'Device security')
  assert.ok(res.unpriced.some((u) => u.includes('Office firewall')))
})

test('compute strong security adds Wazuh cloud server cost and flags entIncomplete', () => {
  const res = compute({ size: '11-25', apps: true, security: 'strong', hosting: 'cloud' })
  assert.equal(res.rows.length, 4)
  assert.equal(res.entIncomplete, true)
  assert.ok(verdict(res).includes('SIEM licences'))
})

test('compute strong security above 100 endpoints marks Wazuh as unpriced', () => {
  const res = compute({ size: '200+', apps: false, security: 'strong', hosting: 'cloud' })
  assert.ok(res.unpriced.includes('Wazuh server sizing above 100 endpoints'))
})
