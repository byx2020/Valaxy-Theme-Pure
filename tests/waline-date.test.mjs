import assert from 'node:assert/strict'
import { it } from 'node:test'
import {
  formatPureWalineTimeText,
  resolvePureWalineDateFormat,
} from '../theme/utils/dateFormat.ts'

it('formats Waline absolute dates using the theme format by default', () => {
  assert.equal(formatPureWalineTimeText('2026-10-14', 'theme', 'yyyy年MM月dd日'), '2026年10月14日')
  assert.equal(formatPureWalineTimeText('2026-10-14', undefined, 'yyyy年MM月dd日'), '2026年10月14日')
  assert.equal(formatPureWalineTimeText('2026-10-14', 'theme', 'yyyy/MM/dd'), '2026/10/14')
  assert.equal(formatPureWalineTimeText('2026-10-14', 'theme', 'yyyy-MM-dd'), '2026-10-14')
})

it('supports a custom Waline date format or disabling formatting', () => {
  assert.equal(formatPureWalineTimeText('2026-10-14', 'yyyy.MM.dd', 'yyyy年MM月dd日'), '2026.10.14')
  assert.equal(formatPureWalineTimeText('2026-10-14', false, 'yyyy年MM月dd日'), '2026-10-14')
  assert.equal(resolvePureWalineDateFormat(false), false)
  assert.equal(resolvePureWalineDateFormat('theme', 'yyyy/MM/dd'), 'yyyy/MM/dd')
  assert.equal(resolvePureWalineDateFormat('', 'yyyy/MM/dd'), 'yyyy/MM/dd')
})

it('leaves relative Waline times and non-date text untouched', () => {
  assert.equal(formatPureWalineTimeText('3 天', 'theme', 'yyyy年MM月dd日'), '3 天')
  assert.equal(formatPureWalineTimeText('5 分钟', 'theme', 'yyyy年MM月dd日'), '5 分钟')
  assert.equal(formatPureWalineTimeText('', 'theme', 'yyyy年MM月dd日'), '')
  assert.equal(formatPureWalineTimeText('2026-10-14', false), '2026-10-14')
})
