import assert from 'node:assert/strict'
import { it } from 'node:test'
import { formatPureReadingTime, formatPureWordCount } from '../theme/utils/statistics.ts'

it('formats reading time with Chinese units', () => {
  assert.equal(formatPureReadingTime(1), '1 分钟')
  assert.equal(formatPureReadingTime(13), '13 分钟')
  assert.equal(formatPureReadingTime(59), '59 分钟')
  assert.equal(formatPureReadingTime(60), '1 小时')
  assert.equal(formatPureReadingTime(61), '1 小时 1 分钟')
  assert.equal(formatPureReadingTime(75), '1 小时 15 分钟')
  assert.equal(formatPureReadingTime(120), '2 小时')
  assert.equal(formatPureReadingTime(0.2), '1 分钟')
  assert.equal(formatPureReadingTime(0), '')
  assert.equal(formatPureReadingTime(undefined), '')
})

it('formats word count with the Chinese unit', () => {
  assert.equal(formatPureWordCount(1415), '1415 字')
  assert.equal(formatPureWordCount('1415'), '1415 字')
  assert.equal(formatPureWordCount('1.2k'), '1.2k 字')
  assert.equal(formatPureWordCount('1200 字'), '1200 字')
  assert.equal(formatPureWordCount(''), '')
  assert.equal(formatPureWordCount(0), '')
  assert.equal(formatPureWordCount(undefined), '')
})
