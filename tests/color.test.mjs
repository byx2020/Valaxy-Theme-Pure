import assert from 'node:assert/strict'
import { it } from 'node:test'
import {
  colorToHslChannels,
  deriveDarkPrimaryChannels,
  formatHex,
  formatHslChannels,
  normalizeColorToHex,
  parseColorToHsl,
  resolvePureColors,
} from '../theme/utils/color.ts'

it('parses hex, rgb() and hsl() colors into HSL channels', () => {
  assert.equal(formatHslChannels(parseColorToHsl('#9200D1')), '282 100% 41%')
  assert.equal(formatHslChannels(parseColorToHsl('rgb(0 120 231)')), '209 100% 45%')
  assert.deepEqual(parseColorToHsl('hsl(209 100% 45%)'), { h: 209, s: 100, l: 45 })
  assert.equal(parseColorToHsl('not-a-color'), null)
})

it('normalizes colors to HEX for Sass and theme-color', () => {
  assert.equal(normalizeColorToHex('#0078e7'), '#0078E7')
  assert.equal(normalizeColorToHex('rgb(0 120 231)'), '#0078E7')
  assert.equal(normalizeColorToHex('hsl(209 100% 45%)'), '#0077E6')
  assert.equal(normalizeColorToHex('invalid', '#123456'), '#123456')
  assert.equal(normalizeColorToHex(undefined), '#9200D1')
  assert.equal(formatHex({ h: 0, s: 0, l: 100 }), '#FFFFFF')
  assert.equal(formatHex({ h: 0, s: 0, l: 0 }), '#000000')
})

it('derives dark primary and resolves CSS variable channels', () => {
  assert.equal(deriveDarkPrimaryChannels('#9200D1'), '260 60% 65%')
  assert.equal(deriveDarkPrimaryChannels('hsl(209 100% 45%)'), '209 100% 62%')
  assert.equal(colorToHslChannels('hsl(209 100% 45%)', 'fallback'), '209 100% 45%')
  assert.equal(colorToHslChannels('invalid', 'fallback'), 'fallback')

  assert.deepEqual(resolvePureColors({ primary: '#0078E7' }), {
    lightPrimary: '209 100% 45%',
    darkPrimary: '209 100% 62%',
    lightPrimaryForeground: '0 0% 92.5%',
    darkPrimaryForeground: '240 3.7% 15.9%',
  })
  assert.deepEqual(resolvePureColors({ darkPrimary: 'hsl(209 80% 70%)' }), {
    lightPrimary: '282 100% 41%',
    darkPrimary: '209 80% 70%',
    lightPrimaryForeground: '0 0% 92.5%',
    darkPrimaryForeground: '240 3.7% 15.9%',
  })
})
