import type { PureFontOption } from '../types'

/**
 * 默认「系统字体优先」回退栈（唯一数据源，需与 `theme/styles/css-vars.scss` 的默认值保持一致）。
 *
 * - 前半段为各平台系统字体别名，保证未配置 `font`（或配置字体缺字/未安装）时仍使用用户设备当前系统字体；
 * - 后半段中文黑体仅作为缺字托底，浏览器会按字符逐字回退；
 * - 最后的 `sans-serif` 为通用族兜底。
 */
export const PURE_DEFAULT_FONT_STACK = [
  '-apple-system',
  'BlinkMacSystemFont',
  '"Segoe UI"',
  'Roboto',
  '"Helvetica Neue"',
  'Arial',
  '"PingFang SC"',
  '"Hiragino Sans GB"',
  '"Microsoft YaHei"',
  '"Noto Sans CJK SC"',
  '"Noto Sans SC"',
  '"Source Han Sans SC"',
  'sans-serif',
] as const

/** 默认系统字体栈的完整 CSS `font-family` 值 */
export const PURE_DEFAULT_FONT_FAMILY = PURE_DEFAULT_FONT_STACK.join(', ')

/** CSS 通用字体族（font-family 规范关键字）：显式写进配置时视为用户已自带完整回退，不再追加默认栈 */
const GENERIC_FONT_FAMILIES = new Set([
  'serif',
  'sans-serif',
  'monospace',
  'cursive',
  'fantasy',
  'system-ui',
  'ui-serif',
  'ui-sans-serif',
  'ui-monospace',
  'ui-rounded',
  'math',
  'emoji',
  'fangsong',
])

/** 系统字体别名：与通用族一样保持不加引号，避免改变平台对别名的识别 */
const SYSTEM_FONT_ALIASES = new Map([
  ['-apple-system', '-apple-system'],
  ['blinkmacsystemfont', 'BlinkMacSystemFont'],
])

/** CSS 全局关键字不能作为字体名，直接忽略 */
const CSS_WIDE_KEYWORDS = new Set([
  'inherit',
  'initial',
  'unset',
  'revert',
  'revert-layer',
])

// 拒绝会破坏 CSS 声明或 Sass 字符串的字符；引号与反斜杠由 normalizeFamily 单独转义
const UNSAFE_FONT_PATTERN = /[;{}<>\\]/

function hasControlChar(value: string) {
  for (let index = 0; index < value.length; index++) {
    const code = value.charCodeAt(index)
    if (code <= 0x1F || code === 0x7F)
      return true
  }
  return false
}

function stripOuterQuotes(value: string) {
  if (value.length >= 2) {
    const first = value[0]
    const last = value[value.length - 1]
    if ((first === '"' && last === '"') || (first === '\'' && last === '\''))
      return value.slice(1, -1).trim()
  }
  return value
}

/**
 * 将单个字体名规范化为 CSS `font-family` 片段：
 * - 通用族/系统别名：小写后原样输出（不加引号）；
 * - 普通字体名：统一使用双引号包裹，并转义内部双引号；
 * - 非法值（空白、CSS 全局关键字、含特殊字符）返回 `undefined` 并跳过。
 */
function normalizeFamily(raw: string): string | undefined {
  const value = stripOuterQuotes(raw.trim())
  if (!value)
    return undefined

  const lower = value.toLowerCase()
  if (UNSAFE_FONT_PATTERN.test(value) || hasControlChar(value) || CSS_WIDE_KEYWORDS.has(lower))
    return undefined
  if (GENERIC_FONT_FAMILIES.has(lower))
    return lower

  const alias = SYSTEM_FONT_ALIASES.get(lower)
  if (alias)
    return alias

  return `"${value.replace(/"/g, '\\"')}"`
}

/**
 * 将配置里的 `font` 解析为去重后的字体族列表。
 * 支持单个字体名、字体名数组，也支持在字符串中直接写逗号分隔的完整 CSS 栈（如 `'"Noto Serif SC", serif'`）。
 */
export function normalizePureFontFamilies(font?: PureFontOption | null): string[] {
  if (font == null)
    return []

  const items = Array.isArray(font) ? font : [font]
  const families: string[] = []

  for (const item of items) {
    if (typeof item !== 'string')
      continue
    for (const token of item.split(',')) {
      const family = normalizeFamily(token)
      if (family && !families.includes(family))
        families.push(family)
    }
  }

  return families
}

/**
 * 生成注入给 Vite/SCSS `additionalData` 的 Sass 变量声明（未配置或无效时返回空字符串）。
 * 字体栈通过 `JSON.stringify` 作为 Sass 字符串传入，再在样式中用 `string.unquote()` 原样输出，
 * 避免 Sass 列表插值丢失字体名引号（含空格的字体名必须保留引号）。
 */
export function createPureFontSassVariable(font?: PureFontOption | null): string {
  const fontFamily = resolvePureFontFamily(font)
  return fontFamily ? `$pure-font-family-base: ${JSON.stringify(fontFamily)} !default;` : ''
}

/**
 * 将配置里的 `font` 解析为最终写入 `--va-font-family-base` 的 CSS 字体栈。
 *
 * 优先级与兜底规则：
 * 1. 未配置 `font`、或配置为空/全部无效：返回 `undefined`，由样式表使用默认系统字体栈（兜底路径）；
 * 2. 配置了字体且未包含通用族：配置字体优先，随后追加默认系统字体栈（自动去重），
 *    用于配置字体未安装或缺少个别字形时的兜底；
 * 3. 配置中已显式包含通用族（如 `sans-serif` / `serif` / `monospace`）：视为用户自带完整回退，原样使用。
 */
export function resolvePureFontFamily(font?: PureFontOption | null): string | undefined {
  const families = normalizePureFontFamilies(font)
  if (!families.length)
    return undefined

  if (families.some(family => GENERIC_FONT_FAMILIES.has(family)))
    return families.join(', ')

  const fallback = PURE_DEFAULT_FONT_STACK.filter(family => !families.includes(family))
  return [...families, ...fallback].join(', ')
}
