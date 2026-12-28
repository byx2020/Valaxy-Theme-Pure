import assert from 'node:assert/strict'
import { it } from 'node:test'
import { PURE_DEFAULT_HEADER_BACKGROUND_OPACITY, resolvePureHeaderBackgroundOpacity } from '../theme/utils/header.ts'

it('defaults header background opacity to 0.5', () => {
  assert.equal(PURE_DEFAULT_HEADER_BACKGROUND_OPACITY, 0.5)
  for (const value of [undefined, null, '0.5', Number.NaN, Number.POSITIVE_INFINITY, -0.1, 1.1]) {
    assert.equal(resolvePureHeaderBackgroundOpacity(value), 0.5)
  }
})

it('accepts opacity values within the 0-1 range', () => {
  for (const value of [0, 0.35, 0.6, 1]) {
    assert.equal(resolvePureHeaderBackgroundOpacity(value), value)
  }
})
