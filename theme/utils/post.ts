/// <reference types="vite/client" />
import type { Post } from 'valaxy'

export interface PurePostExtra {
  language?: string
  heroImage?: {
    src: string
    alt?: string
    color?: string
  }
  updated?: string | number | Date
  readingTime?: number
  wordCount?: string | number
  hide?: 'index' | boolean
  hideOnPageTypes?: PureHideOnPageTypes
  /** 非文章页顶部返回按钮指向；文章页返回目标由 `themeConfig.post.backTo` 控制 */
  back?: string
  /**
   * 单篇文章首行缩进开关，优先级高于 `themeConfig.post.firstLineIndent`。
   * 显式 false 时不做缩进也不清理段首空格；显式 true 时即使全站关闭也会启用。
   */
  firstLineIndent?: boolean
}

/**
 * 主题页面类型：目前仅实现 `home`（首页文章列表）。
 * 预留扩展位：后续如需支持文章列表、归档、标签等页面，
 * 在此追加对应字面量并在该页面调用 `isPostHiddenOnPage` 即可。
 */
export type PurePageType = 'home'
/**
 * 文章在哪些页面类型中隐藏；支持单个值或数组，省略/空值表示不隐藏。
 * 当前仅 `home` 生效，数组形式为后续多页面扩展预留。
 */
export type PureHideOnPageTypes = PurePageType | PurePageType[]

export type PurePost = Post & PurePostExtra

/**
 * 判断文章是否应在指定页面类型中隐藏，供各页面列表过滤复用。
 * 当前仅首页生效：支持 `hideOnPageTypes`，并兼容 Valaxy 原生 `hide: 'index' | true`。
 * 注意：该字段只影响主题渲染的页面，不影响 Valaxy 核心生成的搜索索引、Feed 与 sitemap。
 */
export function isPostHiddenOnPage(
  post: Pick<PurePostExtra, 'hide' | 'hideOnPageTypes'>,
  page: PurePageType,
): boolean {
  const scopes = Array.isArray(post.hideOnPageTypes)
    ? post.hideOnPageTypes
    : post.hideOnPageTypes
      ? [post.hideOnPageTypes]
      : []
  if (scopes.includes(page))
    return true
  // 兼容原生 hide：在首页隐藏 hide: 'index' 与 hide: true，维持现有行为
  return page === 'home' && Boolean(post.hide)
}

const coverModules = import.meta.glob('/pages/posts/**/*.{webp,jpg,jpeg,png,avif,gif}', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>

function normalizeSlug(path?: string) {
  if (!path)
    return ''
  return path.replace(/^\/posts\//, '').replace(/^\/+|\/+$/g, '')
}

/**
 * 解析文章 frontmatter 中 heroImage.src 的相对路径。
 * 图片留在文章目录（pages/posts/<slug>/），通过 Vite glob 转成产物 URL。
 */
export function resolveHeroImage(post: Pick<Post, 'path'> & PurePostExtra): string {
  const hero = post.heroImage
  if (!hero?.src)
    return ''
  if (/^(?:https?:)?\/\//.test(hero.src) || hero.src.startsWith('/'))
    return hero.src

  const slug = normalizeSlug(post.path)
  const clean = hero.src.replace(/^\.\//, '')
  const key = `/pages/posts/${slug}/${clean}`
  // Valaxy 的 Vite root 为 clientRoot，绝对路径 glob 取不到用户 pages；
  // 因此构建时同时把封面复制到 public/images/covers/<slug>.webp 作为稳定回退。
  return coverModules[key] || (slug ? `/images/covers/${slug}.webp` : hero.src)
}

export function resolvePostUrl(post: Pick<Post, 'path'>) {
  const path = post.path || '/'
  return path.replace(/(?<!^)\/$/, '') || '/'
}

/**
 * Valaxy 的 title/description 支持 i18n 对象，这里统一转成展示文本。
 */
export function toText(value: unknown): string {
  if (typeof value === 'string')
    return value
  if (typeof value === 'number')
    return String(value)
  if (value && typeof value === 'object') {
    const values = Object.values(value as Record<string, unknown>)
    if (values.length)
      return toText(values[0])
  }
  return ''
}

export function isExternalLink(link: string) {
  return /^(?:[a-z][a-z\d+.-]*:)?\/\//i.test(link) || link.startsWith('mailto:') || link.startsWith('tel:')
}

export function getTagUrl(tag: string) {
  return `/tags/${encodeURIComponent(tag)}`
}

export function readingMinutes(post: PurePost) {
  if (typeof post.readingTime === 'number' && post.readingTime > 0)
    return Math.max(1, Math.round(post.readingTime))
  return 0
}
