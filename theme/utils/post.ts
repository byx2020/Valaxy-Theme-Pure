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
}

export type PurePost = Post & PurePostExtra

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

export function getTagUrl(tag: string) {
  return `/tags/${encodeURIComponent(tag)}`
}

export function readingMinutes(post: PurePost) {
  if (typeof post.readingTime === 'number' && post.readingTime > 0)
    return Math.max(1, Math.round(post.readingTime))
  return 0
}
