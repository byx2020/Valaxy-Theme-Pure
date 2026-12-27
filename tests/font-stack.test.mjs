import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { it } from 'node:test'
import {
  createPureFontSassVariable,
  normalizePureFontFamilies,
  PURE_DEFAULT_FONT_FAMILY,
  PURE_DEFAULT_FONT_STACK,
  resolvePureFontFamily,
} from '../theme/utils/font.ts'

async function readCss() {
  return readFile(new URL('../theme/styles/css-vars.scss', import.meta.url), 'utf8')
}

it('uses system fonts before any CJK fallback family', () => {
  const order = ['-apple-system', 'BlinkMacSystemFont', 'Roboto', 'Arial', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', 'Noto Sans CJK SC', 'sans-serif']
  const positions = order.map(name => PURE_DEFAULT_FONT_FAMILY.indexOf(name))
  for (const [index, position] of positions.entries())
    assert.ok(position >= 0, `stack should include ${order[index]}`)
  for (let index = 1; index < positions.length; index++)
    assert.ok(positions[index - 1] < positions[index], `${order[index - 1]} must come before ${order[index]}`)
})

it('keeps the SCSS fallback stack and default font variable aligned', async () => {
  const css = await readCss()
  const fallback = css.match(/\$pure-font-family-base:\s*'([^']+)'\s*!default;/)?.[1]
  assert.equal(fallback, PURE_DEFAULT_FONT_FAMILY, 'css-vars.scss fallback should match the TS default stack')
  assert.match(css, /--va-font-family-base:\s*#\{string\.unquote\(\$pure-font-family-base\)\}/)
  assert.match(css, /--va-font-sans:\s*var\(--va-font-family-base\)/)
  assert.doesNotMatch(css, /@font-face/, 'default theme should not ship or force web fonts')
})

it('falls back to the default stack when font is not configured or invalid', () => {
  assert.equal(PURE_DEFAULT_FONT_STACK.at(-1), 'sans-serif')
  assert.equal(resolvePureFontFamily(undefined), undefined)
  assert.equal(resolvePureFontFamily(null), undefined)
  assert.equal(resolvePureFontFamily(''), undefined)
  assert.equal(resolvePureFontFamily('   '), undefined)
  assert.equal(resolvePureFontFamily([]), undefined)
  assert.equal(resolvePureFontFamily(['', '  ']), undefined)
  assert.equal(resolvePureFontFamily('Roboto; color: red'), undefined)
  assert.equal(resolvePureFontFamily('inherit'), undefined)
})

it('puts the configured font first and appends the default stack as fallback', () => {
  assert.equal(
    resolvePureFontFamily('LXGW WenKai'),
    `"LXGW WenKai", ${PURE_DEFAULT_FONT_FAMILY}`,
  )
  assert.equal(
    resolvePureFontFamily(['PingFang SC', 'Microsoft YaHei']),
    `"PingFang SC", "Microsoft YaHei", ${PURE_DEFAULT_FONT_STACK.filter(family => family !== '"PingFang SC"' && family !== '"Microsoft YaHei"').join(', ')}`,
  )
  // 重复项、引号与系统别名都会归一化并去重
  assert.deepEqual(
    normalizePureFontFamilies(['"PingFang SC"', 'PingFang SC', '-apple-system', 'BlinkMacSystemFont']),
    ['"PingFang SC"', '-apple-system', 'BlinkMacSystemFont'],
  )
  assert.equal(resolvePureFontFamily('-apple-system'), PURE_DEFAULT_FONT_FAMILY)
})

it('keeps an explicit stack with a generic family as authored', () => {
  assert.equal(resolvePureFontFamily('"Noto Serif SC", serif'), '"Noto Serif SC", serif')
  assert.equal(resolvePureFontFamily(['LXGW WenKai', 'sans-serif']), '"LXGW WenKai", sans-serif')
  assert.equal(resolvePureFontFamily('monospace'), 'monospace')
})

it('generates the Sass variable only when a valid font is configured', () => {
  assert.equal(
    createPureFontSassVariable('LXGW WenKai'),
    `$pure-font-family-base: ${JSON.stringify(resolvePureFontFamily('LXGW WenKai'))} !default;`,
  )
  assert.equal(createPureFontSassVariable('"Noto Serif SC", serif'), '$pure-font-family-base: "\\"Noto Serif SC\\", serif" !default;')
  assert.equal(createPureFontSassVariable(undefined), '')
  assert.equal(createPureFontSassVariable(''), '')
  assert.equal(createPureFontSassVariable('Bad; value'), '')
})
