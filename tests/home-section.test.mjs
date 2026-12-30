import assert from 'node:assert/strict'
import { it } from 'node:test'
import {
  PURE_DEFAULT_SECTION_TITLE_WIDTH,
  resolvePureSectionTitleWidth,
  splitPureSectionTitle,
} from '../theme/utils/section.ts'

it('resolves section title width within range and falls back on invalid values', () => {
  assert.equal(PURE_DEFAULT_SECTION_TITLE_WIDTH, 80)
  assert.equal(resolvePureSectionTitleWidth(80), 80)
  assert.equal(resolvePureSectionTitleWidth(0), 0)
  assert.equal(resolvePureSectionTitleWidth(320), 320)
  for (const value of [undefined, null, '', '80', -1, 321, Number.NaN, Number.POSITIVE_INFINITY]) {
    assert.equal(resolvePureSectionTitleWidth(value), PURE_DEFAULT_SECTION_TITLE_WIDTH)
  }
})

it('splits titles ending with 列表 for the responsive two-line heading', () => {
  assert.deepEqual(splitPureSectionTitle('文章列表'), { base: '文章', suffix: '列表' })
  assert.deepEqual(splitPureSectionTitle('子站列表'), { base: '子站', suffix: '列表' })
  assert.deepEqual(splitPureSectionTitle('最新文章列表'), { base: '最新文章', suffix: '列表' })
  assert.deepEqual(splitPureSectionTitle('列表'), { base: '列表', suffix: '' })
  assert.deepEqual(splitPureSectionTitle('关于'), { base: '关于', suffix: '' })
  assert.deepEqual(splitPureSectionTitle('Posts'), { base: 'Posts', suffix: '' })
})
