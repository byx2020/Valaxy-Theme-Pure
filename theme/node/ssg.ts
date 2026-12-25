import fs from 'node:fs'
import path from 'node:path'

export interface PureSsgRoutesOptions {
  /** 站点根目录 */
  userRoot: string
  /** 每页文章数，取 `siteConfig.pageSize` */
  pageSize?: number
  /** 额外注入的路由 */
  extraRoutes?: string[]
}

function normalizeTag(raw: string) {
  return raw.trim().replace(/^['"]|['"]$/g, '')
}

/**
 * 读取文章 frontmatter 的 `tags`，用于生成 SSG 标签路由。
 * 支持行内数组（`tags: [a, b]`）、块列表（`tags:` + `- a`）与单值。
 */
export function collectPurePostTags(postsDir: string): string[] {
  const tags = new Set<string>()
  if (!fs.existsSync(postsDir))
    return []
  const walk = (dir: string) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name)
      if (entry.isDirectory()) {
        walk(full)
        continue
      }
      if (!entry.name.endsWith('.md'))
        continue
      const lines = fs.readFileSync(full, 'utf8').split(/\r?\n/)
      if (lines[0]?.trim() !== '---')
        continue
      const end = lines.findIndex((line, index) => index > 0 && line.trim() === '---')
      if (end < 0)
        continue
      const fmLines = lines.slice(1, end)
      if (fmLines.some(line => line.trim() === 'draft: true'))
        continue
      let inTags = false
      for (const line of fmLines) {
        const trimmed = line.trim()
        if (trimmed.startsWith('tags:')) {
          const rest = trimmed.slice(5).trim()
          if (rest.startsWith('[')) {
            inTags = false
            for (const item of rest.replace(/^\[|\]$/g, '').split(',')) {
              const tag = normalizeTag(item)
              if (tag)
                tags.add(tag)
            }
          }
          else if (rest) {
            inTags = false
            const tag = normalizeTag(rest)
            if (tag)
              tags.add(tag)
          }
          else {
            inTags = true
          }
          continue
        }
        if (inTags) {
          if (trimmed.startsWith('-')) {
            const tag = normalizeTag(trimmed.slice(1))
            if (tag)
              tags.add(tag)
          }
          else if (trimmed) {
            inTags = false
          }
        }
      }
    }
  }
  walk(postsDir)
  return [...tags]
}

/**
 * 生成 Pure 主题默认的 SSG 路由清单：
 * - 保留所有静态路由
 * - 按 `siteConfig.pageSize` 注入分页路由 `/posts/<page>`
 * - 按文章 `tags` 注入标签路由 `/tags/<tag>`
 * - 追加 `extraRoutes`
 */
export function createPureIncludedRoutes(options: PureSsgRoutesOptions) {
  const pageSize = Math.max(1, options.pageSize || 10)
  const extraRoutes = options.extraRoutes || []
  const tags = collectPurePostTags(path.join(options.userRoot, 'pages/posts'))

  return (routes: string[]) => {
    const result = routes.filter(route => !route.includes(':') && !route.includes('*'))
    const postCount = result.filter(route => /^\/posts\/[^/]+$/.test(route) && !/^\/posts\/\d+$/.test(route)).length
    const totalPages = Math.max(1, Math.ceil(postCount / pageSize))
    for (let page = 2; page <= totalPages; page++)
      result.push(`/posts/${page}`)
    for (const tag of tags)
      result.push(`/tags/${tag}`)
    for (const route of extraRoutes) {
      if (route && !result.includes(route))
        result.push(route)
    }
    return [...new Set(result)]
  }
}
