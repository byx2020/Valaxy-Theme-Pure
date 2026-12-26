import assert from 'node:assert/strict'
import { it } from 'node:test'
import { normalizeQuoteList, pickQuote, shouldRotateOnRevisit } from '../theme/utils/quote.ts'

it('normalizes quote data: trims, ignores invalid items and de-duplicates', () => {
  assert.deepEqual(normalizeQuoteList(['  第一句  ', '', '第一句', 123, null, '第二句']), ['第一句', '第二句'])
  assert.deepEqual(normalizeQuoteList('not-array'), [])
  assert.deepEqual(normalizeQuoteList(null), [])
})

it('picks a quote and avoids repeating the excluded sentence when possible', () => {
  const list = ['甲', '乙', '丙']
  for (let i = 0; i < 50; i++)
    assert.notEqual(pickQuote(list, '乙'), '乙')

  // 只有一条时仍返回该条；空列表返回空字符串
  assert.equal(pickQuote(['唯一'], '唯一'), '唯一')
  assert.equal(pickQuote([], '任意'), '')

  // 排除值不在列表中时正常从列表中选择
  for (let i = 0; i < 20; i++)
    assert.ok(list.includes(pickQuote(list, '不存在')))
})

it('enables revisit rotation only when configured', () => {
  assert.equal(shouldRotateOnRevisit(undefined), false)
  assert.equal(shouldRotateOnRevisit(false), false)
  assert.equal(shouldRotateOnRevisit({}), false)
  assert.equal(shouldRotateOnRevisit({ enable: false }), false)
  assert.equal(shouldRotateOnRevisit({ enable: true, onRevisit: false }), false)
  assert.equal(shouldRotateOnRevisit({ enable: true }), true)
  assert.equal(shouldRotateOnRevisit({ enable: true, onRevisit: true }), true)
  assert.equal(shouldRotateOnRevisit(true), true)
})
