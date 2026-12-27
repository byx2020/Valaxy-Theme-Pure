/**
 * 阅读时长与字数展示格式化：
 * - 阅读时长统一使用中文单位（分钟 / 小时），60 分钟进位为小时并保留剩余分钟
 * - 字数统一追加中文单位「字」，兼容 Valaxy statistics 输出的数字或 `1.2k` 形式
 */

/** 将阅读分钟数格式化为中文表述，如 `13 分钟`、`1 小时`、`1 小时 15 分钟`；无效值返回空字符串 */
export function formatPureReadingTime(minutes?: number | null): string {
  if (typeof minutes !== 'number' || !Number.isFinite(minutes) || minutes <= 0)
    return ''
  const total = Math.max(1, Math.round(minutes))
  const hours = Math.floor(total / 60)
  const rest = total % 60
  if (hours > 0)
    return rest > 0 ? `${hours} 小时 ${rest} 分钟` : `${hours} 小时`
  return `${total} 分钟`
}

/** 将字数格式化为带中文单位「字」的文案，如 `1200 字`、`1.2k 字`；无效值返回空字符串 */
export function formatPureWordCount(wordCount?: string | number | null): string {
  if (typeof wordCount === 'number') {
    if (!Number.isFinite(wordCount) || wordCount <= 0)
      return ''
    return `${Math.round(wordCount)} 字`
  }
  if (typeof wordCount !== 'string')
    return ''
  const value = wordCount.trim()
  if (!value)
    return ''
  return value.endsWith('字') ? value : `${value} 字`
}
