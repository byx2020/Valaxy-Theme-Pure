import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { it } from 'node:test'

async function readCss() {
  return readFile(new URL('../theme/styles/css-vars.scss', import.meta.url), 'utf8')
}

function extractStack(css) {
  const start = css.indexOf('--va-font-family-base:')
  if (start === -1)
    return ''
  const end = css.indexOf(';', start)
  return css.slice(start + '--va-font-family-base:'.length, end).replace(/\s+/g, ' ').trim()
}

it('uses system fonts before any CJK fallback family', async () => {
  const stack = extractStack(await readCss())
  assert.ok(stack, '--va-font-family-base should be declared')
  const order = ['-apple-system', 'BlinkMacSystemFont', 'Roboto', 'Arial', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', 'Noto Sans CJK SC', 'sans-serif']
  const positions = order.map(name => stack.indexOf(name))
  for (const [index, position] of positions.entries())
    assert.ok(position >= 0, `stack should include ${order[index]}`)
  for (let index = 1; index < positions.length; index++)
    assert.ok(positions[index - 1] < positions[index], `${order[index - 1]} must come before ${order[index]}`)
})

it('keeps Valaxy default sans variable aligned with the theme stack', async () => {
  const css = await readCss()
  assert.match(css, /--va-font-sans:\s*var\(--va-font-family-base\)/)
  assert.doesNotMatch(css, /@font-face/, 'default theme should not ship or force web fonts')
})
