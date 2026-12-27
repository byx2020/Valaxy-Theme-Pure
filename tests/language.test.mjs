import assert from 'node:assert/strict'
import { it } from 'node:test'
import {
  detectPureUserLanguages,
  getPureLanguageLabel,
  isPureLanguageMatched,
  normalizePureLanguageTag,
  resolvePurePostLanguage,
} from '../theme/utils/language.ts'

it('normalizes display names and BCP 47 tags to a base language code', () => {
  assert.equal(normalizePureLanguageTag('中文'), 'zh')
  assert.equal(normalizePureLanguageTag('zh-CN'), 'zh')
  assert.equal(normalizePureLanguageTag('zh_TW'), 'zh')
  assert.equal(normalizePureLanguageTag('繁體中文'), 'zh')
  assert.equal(normalizePureLanguageTag('English'), 'en')
  assert.equal(normalizePureLanguageTag('en-US'), 'en')
  assert.equal(normalizePureLanguageTag('日本語'), 'ja')
  assert.equal(normalizePureLanguageTag('ja-JP'), 'ja')
  assert.equal(normalizePureLanguageTag(''), '')
  assert.equal(normalizePureLanguageTag(undefined), '')
})

it('falls back to the configured theme language when a post has no language', () => {
  assert.equal(resolvePurePostLanguage('日本語', 'zh-CN'), '日本語')
  assert.equal(resolvePurePostLanguage('', 'zh-CN'), '中文')
  assert.equal(resolvePurePostLanguage(undefined, 'zh-TW'), '繁體中文')
  assert.equal(resolvePurePostLanguage(undefined, 'en-US'), 'English')
  assert.equal(resolvePurePostLanguage(undefined, 'ja'), '日本語')
  assert.equal(resolvePurePostLanguage(undefined, 'eo'), 'eo')
  assert.equal(resolvePurePostLanguage(undefined, ''), '')
  assert.equal(getPureLanguageLabel('zh-CN'), '中文')
})

it('detects browser preferred languages in priority order', () => {
  assert.deepEqual(
    detectPureUserLanguages({ languages: ['zh-CN', 'en-US'], language: 'zh-CN' }),
    ['zh-CN', 'en-US'],
  )
  assert.deepEqual(detectPureUserLanguages({ language: 'ja-JP' }), ['ja-JP'])
  assert.deepEqual(detectPureUserLanguages({}), [])
})

it('matches post languages against any browser preferred language', () => {
  assert.equal(isPureLanguageMatched('中文', ['zh-CN', 'en-US']), true)
  assert.equal(isPureLanguageMatched('中文', ['en-US']), false)
  assert.equal(isPureLanguageMatched('English', ['zh-CN', 'en-US']), true)
  assert.equal(isPureLanguageMatched('日本語', ['ja']), true)
  assert.equal(isPureLanguageMatched('日本語', ['zh-CN']), false)
  assert.equal(isPureLanguageMatched('', ['zh-CN']), false)
  assert.equal(isPureLanguageMatched('中文', []), false)
})
