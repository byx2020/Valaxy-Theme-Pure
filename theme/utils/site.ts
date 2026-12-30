import type { PureSiteLinkType } from '../types'

/** 子站卡片底部链接类型允许的取值 */
export const PURE_SITE_LINK_TYPES: readonly PureSiteLinkType[] = ['github', 'site', 'doc', 'release']

/** 子站卡片底部链接类型对应的 Iconify / UnoCSS 图标类 */
export const PURE_SITE_LINK_ICONS: Record<PureSiteLinkType, string> = {
  github: 'i-ri-github-fill',
  site: 'i-ri-earth-line',
  doc: 'i-ri-file-text-line',
  release: 'i-ri-archive-line',
}

/**
 * 解析子站链接类型。
 * 仅接受受支持的四种类型；未配置或未知类型回退为 `site`。
 */
export function resolvePureSiteLinkType(value: unknown): PureSiteLinkType {
  return typeof value === 'string' && PURE_SITE_LINK_TYPES.includes(value as PureSiteLinkType)
    ? value as PureSiteLinkType
    : 'site'
}

/** 解析子站链接对应的图标类；未知类型回退为 `site` 图标 */
export function resolvePureSiteLinkIcon(value: unknown): string {
  return PURE_SITE_LINK_ICONS[resolvePureSiteLinkType(value)]
}
