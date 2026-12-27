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
