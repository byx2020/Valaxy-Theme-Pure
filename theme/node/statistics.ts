import type { ValaxyHooks } from 'valaxy'
import { existsSync, readFileSync } from 'node:fs'

// 对齐旧站 Astro Pure 的阅读时长算法（remark-reading-time）：
// 去掉 Markdown 语法后，CJK 字符按字计数，其余按空白分词计数，按 200 词/分钟向上取整。
// Valaxy 默认按原始 Markdown 文件 + 300 汉字/100 英文词计算，会因语法符号与语速差异偏离旧站。
const CJK_RANGES: ReadonlyArray<readonly [number, number]> = [
  [0x4E00, 0x9FFF],
  [0x3400, 0x4DBF],
  [0x20000, 0x2A6DF],
  [0x2A700, 0x2B73F],
  [0x2B740, 0x2B81F],
  [0x2B820, 0x2CEAF],
  [0xF900, 0xFAFF],
  [0x2F800, 0x2FA1F],
]
const CJK_PUNCTUATION_RE = /[\u3000-\u303F\uFF00-\uFFEF]/
const WORDS_PER_MINUTE = 200

function isCJK(char: string) {
  const code = char.charCodeAt(0)
  return CJK_RANGES.some(([start, end]) => code >= start && code <= end)
}

function stripFrontmatter(source: string) {
  if (!source.startsWith('---'))
    return source
  const lines = source.split(/\r?\n/)
  if (lines[0] !== '---')
    return source
  const end = lines.indexOf('---', 1)
  if (end === -1)
    return source
  return lines.slice(end + 1).join('\n')
}

/** 将 Markdown 原文近似还原为旧站 mdast-to-string 的纯文本，用于阅读时长统计。 */
export function stripMarkdownForReading(source: string) {
  let text = stripFrontmatter(source)
  text = text.replace(/<!--[\s\S]*?-->/g, ' ')
  text = text.replace(/^(?:import|export)[ \t][^\n]*$/gm, ' ')
  text = text.replace(/^ {0,3}:::[^\n]*$/gm, ' ')
  text = text.replace(/^[ \t]*(?:```|~~~)[^\n]*$/gm, ' ')
  // 行内代码、图片 alt、链接与自动链接保留可见文本
  text = text.replace(/`([^`\n]+)`/g, '$1')
  text = text.replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
  text = text.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
  text = text.replace(/<((?:https?:\/\/|mailto:)[^>]+)>/g, '$1')
  text = text.replace(/<\/?[a-z][^>]*>/gi, ' ')
  // 标题、引用、列表、分割线、表格语法
  text = text.replace(/^[ \t]{0,3}#{1,6}[ \t]+/gm, '')
  text = text.replace(/^[ \t]{0,3}>[ \t]?/gm, '')
  text = text.replace(/^[ \t]*[-*+][ \t]+/gm, '')
  text = text.replace(/^[ \t]*\d+[.)][ \t]+/gm, '')
  text = text.replace(/^[ \t]*(?:-{3,}|\*{3,}|_{3,})[ \t]*$/gm, ' ')
  // 表格分隔行：仅由 |、-、: 与空白组成且含 | 与 -
  text = text.split('\n').map((line) => {
    return /^[ \t|:-]+$/.test(line) && line.includes('|') && line.includes('-') ? ' ' : line
  }).join('\n')
  text = text.replace(/\|/g, ' ')
  text = text.replace(/[*_~]{1,3}/g, '')
  text = text.replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
  return text
}

/** 旧站口径的字数与阅读分钟数。 */
export function calculatePureReadingTime(source: string) {
  const text = stripMarkdownForReading(source)
  let words = 0
  let inWord = false
  for (let i = 0; i < text.length; i++) {
    const char = text[i]
    if (isCJK(char)) {
      words++
      // 跳过紧随其后的 CJK 标点，与旧站算法一致
      while (i + 1 < text.length && CJK_PUNCTUATION_RE.test(text[i + 1]))
        i++
      inWord = false
    }
    else if (/\S/.test(char)) {
      if (!inWord) {
        words++
        inWord = true
      }
    }
    else {
      inWord = false
    }
  }
  const minutes = Math.max(1, Math.ceil(words / WORDS_PER_MINUTE))
  return { minutes, words }
}

function formatWordCount(words: number) {
  if (words < 1000)
    return String(words)
  return `${Math.round(words / 100) / 10}k`
}

/**
 * 主题 statistics 钩子：在保留显式 frontmatter.readingTime / wordCount 的前提下，
 * 用旧站 Astro Pure 口径覆盖 Valaxy 默认统计。
 */
export const pureStatistics: ValaxyHooks['statistics'] = ({ route }) => {
  try {
    const components = (route as unknown as { components?: Map<string, string> }).components
    const absolutePath = components?.get?.('default') || ''
    if (!absolutePath || !existsSync(absolutePath))
      return
    const frontmatter = (route.meta as unknown as { frontmatter?: Record<string, unknown> } | undefined)?.frontmatter
    if (!frontmatter || typeof frontmatter !== 'object' || Array.isArray(frontmatter))
      return

    const source = readFileSync(absolutePath, 'utf-8')
    const rawFrontmatter = source.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] || ''
    const explicitReadingTime = /^readingTime\s*:/m.test(rawFrontmatter)
    const explicitWordCount = /^wordCount\s*:/m.test(rawFrontmatter)
    const { minutes, words } = calculatePureReadingTime(source)

    if (!explicitReadingTime)
      frontmatter.readingTime = minutes
    if (!explicitWordCount)
      frontmatter.wordCount = formatWordCount(words)
  }
  catch {
    // 统计失败不阻塞构建，沿用 Valaxy 默认值
  }
}
