import assert from 'node:assert/strict'
import { it } from 'node:test'
import {
  formatPureDateString,
  PURE_DEFAULT_DATE_FORMAT,
  resolvePureDateFormat,
  resolvePurePostDateMeta,
  resolvePureUpdatedDateText,
} from '../theme/utils/dateFormat.ts'

it('defaults to the Chinese date format and supports common templates', () => {
  assert.equal(PURE_DEFAULT_DATE_FORMAT, 'yyyy年MM月dd日')
  assert.equal(resolvePureDateFormat(undefined), 'yyyy年MM月dd日')
  assert.equal(formatPureDateString('2026-05-31'), '2026年05月31日')
  assert.equal(formatPureDateString('2026-05-31', 'yyyy/MM/dd'), '2026/05/31')
  assert.equal(formatPureDateString('2026-05-31', 'yyyy-MM-dd'), '2026-05-31')
  assert.equal(formatPureDateString('2026-05-31', 'MM-dd-yyyy'), '05-31-2026')
  assert.equal(formatPureDateString('2026-05-31', 'yyyy.MM.dd'), '2026.05.31')
})

it('falls back to the default format for invalid or unsupported configurations', () => {
  assert.equal(resolvePureDateFormat(''), 'yyyy年MM月dd日')
  assert.equal(resolvePureDateFormat('   '), 'yyyy年MM月dd日')
  assert.equal(resolvePureDateFormat('YYYY-MM-DD'), 'yyyy-MM-dd')
  assert.equal(resolvePureDateFormat('not a date format'), 'yyyy年MM月dd日')
  assert.equal(resolvePureDateFormat('  yyyy/MM/dd  '), 'yyyy/MM/dd')
  assert.equal(formatPureDateString('2026-05-31', ''), '2026年05月31日')
  assert.equal(formatPureDateString('2026-05-31', 'YYYY-MM-DD'), '2026-05-31')
})

it('keeps the raw value when it is not a normalized YYYY-MM-DD date', () => {
  assert.equal(formatPureDateString('', 'yyyy/MM/dd'), '')
  assert.equal(formatPureDateString('Unknown', 'yyyy/MM/dd'), 'Unknown')
})

it('hides the updated date when it is the same day as the published date', () => {
  assert.equal(resolvePureUpdatedDateText('2026年05月01日', '2026年05月01日'), '')
  assert.equal(resolvePureUpdatedDateText('2026年05月01日', '2026年05月02日'), '2026年05月02日')
  assert.equal(resolvePureUpdatedDateText('2026年05月01日', ''), '')
  assert.equal(resolvePureUpdatedDateText('', '2026年05月02日'), '2026年05月02日')
})

it('shows the edited date first and toggles back to the published date', () => {
  assert.deepEqual(
    resolvePurePostDateMeta('2026年05月31日', ''),
    { kind: 'published', text: '2026年05月31日', togglable: false },
  )
  assert.deepEqual(
    resolvePurePostDateMeta('2026年05月31日', '2026年06月03日'),
    { kind: 'edited', text: '2026年06月03日', togglable: true },
  )
  assert.deepEqual(
    resolvePurePostDateMeta('2026年05月31日', '2026年06月03日', true),
    { kind: 'published', text: '2026年05月31日', togglable: true },
  )
  assert.deepEqual(
    resolvePurePostDateMeta('', '2026年06月03日', true),
    { kind: 'edited', text: '2026年06月03日', togglable: true },
  )
})
