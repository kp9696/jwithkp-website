import test from 'node:test'
import assert from 'node:assert/strict'
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { BANNED_PHRASES, BANNED_LABELS } from '../content/conventions.ts'

const root = fileURLToPath(new URL('..', import.meta.url))

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name)
    if (statSync(p).isDirectory()) { if (name !== 'illustrations') walk(p, out) }
    else if (/\.(ts|tsx|json)$/.test(name) && !/\.test\./.test(name) && name !== 'conventions.ts') out.push(p)
  }
  return out
}

const files = walk(root).map((p) => [p, readFileSync(p, 'utf8')])

test('site copy has no banned phrases', () => {
  const hits = []
  for (const [p, s] of files) {
    const low = s.toLowerCase()
    for (const phrase of BANNED_PHRASES) if (low.includes(phrase)) hits.push(`${p}: "${phrase}"`)
  }
  assert.deepEqual(hits, [], `Banned phrases found (see Voice rules in CLAUDE.md):\n${hits.join('\n')}`)
})

test('site copy has no banned button or link labels', () => {
  const hits = []
  for (const [p, s] of files) {
    for (const label of BANNED_LABELS) {
      const re = new RegExp(`(>|['"\`])\\s*${label}\\s*(<|['"\`])`)
      if (re.test(s)) hits.push(`${p}: "${label}"`)
    }
  }
  assert.deepEqual(hits, [], `Banned labels found (use CTA_LABELS in conventions.ts):\n${hits.join('\n')}`)
})
