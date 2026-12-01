import { part1 } from './solution.js'
import { describe, it } from 'node:test'
import assert from 'node:assert/strict'

describe('part1', () => {
  it('solves the example', () => {
    assert.equal(part1('a\nb'), 2)
  })
})
