import { test } from 'node:test'
import assert from 'node:assert/strict'
import { LatestRequestGuard } from './latestRequest.ts'

test('beginning a newer request aborts and invalidates the previous request', () => {
  const guard = new LatestRequestGuard()
  const first = guard.begin()

  assert.equal(first.isCurrent(), true)
  assert.equal(first.signal.aborted, false)

  const second = guard.begin()

  assert.equal(first.signal.aborted, true)
  assert.equal(first.isCurrent(), false)
  assert.equal(second.signal.aborted, false)
  assert.equal(second.isCurrent(), true)
})

test('invalidating the guard aborts the current request', () => {
  const guard = new LatestRequestGuard()
  const current = guard.begin()

  guard.invalidate()

  assert.equal(current.signal.aborted, true)
  assert.equal(current.isCurrent(), false)
})
