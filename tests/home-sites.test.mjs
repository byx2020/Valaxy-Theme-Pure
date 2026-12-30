import assert from 'node:assert/strict'
import { it } from 'node:test'
import {
  PURE_SITE_LINK_ICONS,
  PURE_SITE_LINK_TYPES,
  resolvePureSiteLinkIcon,
  resolvePureSiteLinkType,
} from '../theme/utils/site.ts'

it('maps each supported site link type to a distinct icon', () => {
  const icons = PURE_SITE_LINK_TYPES.map(type => PURE_SITE_LINK_ICONS[type])
  assert.equal(icons.length, 4)
  assert.equal(new Set(icons).size, 4)
  for (const icon of icons)
    assert.match(icon, /^i-ri-[a-z0-9-]+$/)
  assert.equal(resolvePureSiteLinkIcon('github'), 'i-ri-github-fill')
  assert.equal(resolvePureSiteLinkIcon('site'), 'i-ri-earth-line')
  assert.equal(resolvePureSiteLinkIcon('doc'), 'i-ri-file-text-line')
  assert.equal(resolvePureSiteLinkIcon('release'), 'i-ri-archive-line')
})

it('falls back to site for unknown or invalid link types', () => {
  for (const value of [undefined, null, '', 'unknown', 1, {}]) {
    assert.equal(resolvePureSiteLinkType(value), 'site')
    assert.equal(resolvePureSiteLinkIcon(value), 'i-ri-earth-line')
  }
})
