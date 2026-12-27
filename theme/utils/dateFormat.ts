/**
 * 主题默认日期格式：yyyy年MM月dd日
 * 使用说明：
 * - yyyy：四位年份，如 2026
 * - MM：两位月份，如 05
 * - dd：两位日期，如 03
 * 其余字符原样保留，例如 yyyy/MM/dd、yyyy-MM-dd、yyyy.MM.dd
 */
export const PURE_DEFAULT_DATE_FORMAT = 'yyyy年MM月dd日'

const PURE_DATE_TOKEN_PATTERN = /yyyy|MM|dd/g

/**
 * 规范化主题日期格式配置。
 * 未配置、空字符串、非字符串，或格式中不包含任何日期占位符时回退默认格式，
 * 避免错误配置导致页面上出现无意义的字面量或空白日期。
 */
export function resolvePureDateFormat(format?: unknown): string {
  if (typeof format !== 'string')
    return PURE_DEFAULT_DATE_FORMAT
  const value = format.trim()
    // 兼容常见的 dayjs / moment 大写写法，避免 YYYY-MM-DD 只替换 MM 后留下字面量
    .replace(/YYYY/g, 'yyyy')
    .replace(/DD/g, 'dd')
  if (!value || !/yyyy|MM|dd/.test(value))
    return PURE_DEFAULT_DATE_FORMAT
  return value
}

/**
 * 将标准化日期（YYYY-MM-DD）按主题配置的格式输出。
 * 日期本身仍由 Valaxy `formatDate` 按站点时区生成，这里只负责拼接展示文案。
 */
export function formatPureDateString(isoDate: string, format?: unknown): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate)
  if (!match)
    return isoDate
  const template = resolvePureDateFormat(format)
  const [, year, month, day] = match
  return template.replace(PURE_DATE_TOKEN_PATTERN, token => token === 'yyyy' ? year : token === 'MM' ? month : day)
}

/**
 * 文章页副标题中的更新日期处理：
 * 发布日期与更新日期格式化后相同（同一天）时只显示发布日期，不展示更新日期。
 */
export function resolvePureUpdatedDateText(dateText: string, updatedText: string): string {
  return updatedText && updatedText !== dateText ? updatedText : ''
}

/**
 * 文章页日期展示状态：
 * - 文章没有独立的更新日期（未设置 updated 或与发布日期同一天）时，固定展示发布日期且不可切换；
 * - 存在更新日期时默认展示更新日期，点击后切换为发布日期（`showPublished = true`），再次点击切回。
 */
export interface PurePostDateMeta {
  /** 当前展示的是发布日期还是更新日期 */
  kind: 'published' | 'edited'
  /** 当前应展示的日期文案 */
  text: string
  /** 是否允许点击切换（存在有效更新日期时为 true） */
  togglable: boolean
}

export function resolvePurePostDateMeta(
  dateText: string,
  updatedText: string,
  showPublished = false,
): PurePostDateMeta {
  if (!updatedText)
    return { kind: 'published', text: dateText, togglable: false }
  if (showPublished && dateText)
    return { kind: 'published', text: dateText, togglable: true }
  return { kind: 'edited', text: updatedText, togglable: true }
}

/** Waline 在评论超过 8 天后输出的绝对日期格式：YYYY-MM-DD */
const PURE_WALINE_DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/

/**
 * 解析 Waline 评论时间格式配置：
 * - `false`：关闭格式化，保持 Waline 原生 `YYYY-MM-DD`
 * - `'theme'` / 未配置 / 留空：跟随主题 `dateFormat`
 * - 其他字符串：使用该自定义格式（非法格式回退主题默认日期格式）
 */
export function resolvePureWalineDateFormat(option: unknown, themeDateFormat?: unknown): string | false {
  if (option === false)
    return false
  const value = typeof option === 'string' ? option.trim() : ''
  if (!value || value === 'theme')
    return resolvePureDateFormat(themeDateFormat)
  return resolvePureDateFormat(value)
}

/**
 * 将 Waline 评论时间文本转换为配置的日期格式。
 * 仅处理 8 天以上的绝对日期（如 `2026-10-14`）；近 8 天的相对时间（如 `3 天`）与空值原样返回，
 * 避免误改 Waline 自身动态更新的相对时间文案。
 */
export function formatPureWalineTimeText(text: string, option: unknown, themeDateFormat?: unknown): string {
  const value = text.trim()
  if (!PURE_WALINE_DATE_PATTERN.test(value))
    return text
  const format = resolvePureWalineDateFormat(option, themeDateFormat)
  if (!format)
    return text
  return formatPureDateString(value, format)
}
