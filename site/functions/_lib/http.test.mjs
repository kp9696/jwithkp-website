import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readJson } from './http.ts'

function jsonRequest(body) {
  return new Request('https://www.jwithkp.com/api/test', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body,
  })
}

function fakeStreamRequest({ chunks = [], contentLength = null, onPull } = {}) {
  let index = 0
  let cancelled = false
  const request = {
    headers: {
      get(name) {
        return name.toLowerCase() === 'content-length' ? contentLength : null
      },
    },
    body: new ReadableStream({
      pull(controller) {
        onPull?.()
        if (index < chunks.length) {
          controller.enqueue(new TextEncoder().encode(chunks[index++]))
        } else {
          controller.close()
        }
      },
      cancel() {
        cancelled = true
      },
    }, { highWaterMark: 0 }),
    text: async () => {
      throw new Error('text() should not be used when a body stream exists')
    },
  }
  return { request, wasCancelled: () => cancelled }
}

test('readJson parses a JSON object within the byte limit', async () => {
  const value = await readJson(jsonRequest(JSON.stringify({ ok: true, count: 2 })), 100)
  assert.deepEqual(value, { ok: true, count: 2 })
})

test('readJson rejects a declared oversized body without pulling the stream', async () => {
  let pulled = false
  const { request } = fakeStreamRequest({
    chunks: ['{}'],
    contentLength: '101',
    onPull: () => { pulled = true },
  })

  assert.equal(await readJson(request, 100), null)
  assert.equal(pulled, false)
})

test('readJson cancels a streamed body once it exceeds the byte limit', async () => {
  const { request, wasCancelled } = fakeStreamRequest({ chunks: ['123456', '7890'] })

  assert.equal(await readJson(request, 5), null)
  assert.equal(wasCancelled(), true)
})

test('readJson rejects invalid and non-object JSON', async () => {
  assert.equal(await readJson(jsonRequest('not json'), 100), null)
  assert.equal(await readJson(jsonRequest('"hello"'), 100), null)
  assert.equal(await readJson(jsonRequest(''), 100), null)
})
