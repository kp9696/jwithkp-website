import test from 'node:test'
import assert from 'node:assert/strict'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { DATA } from './estimatorEngine.ts'
import { currentYear, pricingAgeDays, pricingAgeWarning } from './pricingFreshness.ts'
import { useClientPricingAge, useClientYear } from './useHydrationSafeTime.ts'

const now = new Date(2026, 11, 16, 12, 0, 0)

test('pricingAgeDays counts whole calendar days from the pricing date', () => {
  assert.equal(pricingAgeDays('2026-12-16', now), 0)
  assert.equal(pricingAgeDays('2026-10-15', now), 62)
  assert.equal(pricingAgeDays('2026-12-31', new Date(2027, 0, 1, 0, 0, 0)), 1)
})

test('pricingAgeDays clamps future dates to zero', () => {
  assert.equal(pricingAgeDays('2026-12-17', now), 0)
})

test('pricingAgeDays rejects missing and invalid dates', () => {
  assert.equal(pricingAgeDays(undefined, now), null)
  assert.equal(pricingAgeDays('', now), null)
  assert.equal(pricingAgeDays('not-a-date', now), null)
  assert.equal(pricingAgeDays('2026-02-30', now), null)
})

test('pricingAgeWarning appears only after thirty days', () => {
  assert.equal(pricingAgeWarning(30), null)
  assert.match(pricingAgeWarning(31) ?? '', /last updated 31 days ago/)
  assert.match(pricingAgeWarning(62) ?? '', /last updated 62 days ago/)
})

test('pricingAgeWarning stays hidden for fresh, future, missing and invalid dates', () => {
  assert.equal(pricingAgeWarning(pricingAgeDays('2026-12-16', now)), null)
  assert.equal(pricingAgeWarning(pricingAgeDays('2026-12-17', now)), null)
  assert.equal(pricingAgeWarning(pricingAgeDays(undefined, now)), null)
  assert.equal(pricingAgeWarning(pricingAgeDays('not-a-date', now)), null)
})

test('currentYear follows the local calendar across a year boundary', () => {
  assert.equal(currentYear(new Date(2026, 11, 31, 23, 59, 59)), 2026)
  assert.equal(currentYear(new Date(2027, 0, 1, 0, 0, 0)), 2027)
})

test('pricing warning has a time-independent first render', () => {
  function Probe() {
    const age = useClientPricingAge(DATA.asOf)
    return createElement('p', null, pricingAgeWarning(age) ?? 'no-warning')
  }

  assert.equal(renderToStaticMarkup(createElement(Probe)), '<p>no-warning</p>')
})

test('footer year has a time-independent first render', () => {
  function Probe() {
    const year = useClientYear()
    return createElement('p', null, year === null ? 'year-pending' : String(year))
  }

  assert.equal(renderToStaticMarkup(createElement(Probe)), '<p>year-pending</p>')
})
