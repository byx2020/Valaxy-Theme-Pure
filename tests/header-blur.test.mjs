import assert from 'node:assert/strict'
import { it } from 'node:test'
import {
  PURE_DEFAULT_HEADER_BACKGROUND_BLUR,
  PURE_MAX_HEADER_BACKGROUND_BLUR,
  resolvePureHeaderBackgroundBlur,
} from '../theme/utils/header.ts'

it('defaults header background blur to 6', () => {
  assert.equal(PURE_DEFAULT_HEADER_BACKGROUND_BLUR, 6)
  assert.equal(PURE_MAX_HEADER_BACKGROUND_BLUR, 20)
  for (const value of [undefined, null, '6', Number.NaN, Number.POSITIVE_INFINITY, -0.1, 20.1]) {
    assert.equal(resolvePureHeaderBackgroundBlur(value), 6)
  }
})

it('accepts blur values within the 0-20 range', () => {
  for (const value of [0, 0.5, 3.5, 6, 12, 20]) {
    assert.equal(resolvePureHeaderBackgroundBlur(value), value)
  }
})
