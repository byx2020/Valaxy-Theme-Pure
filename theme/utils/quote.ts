import type { PureHomeQuoteRefreshConfig } from '../types'

/** 把外部传入的语录数据整理为去重、去空白的字符串数组 */
export function normalizeQuoteList(data: unknown): string[] {
  if (!Array.isArray(data))
    return []

  const seen = new Set<string>()
  const list: string[] = []
  for (const item of data) {
    if (typeof item !== 'string')
      continue
    const text = item.trim()
    if (!text || seen.has(text))
      continue
    seen.add(text)
    list.push(text)
  }
  return list
}

/**
 * 从语录列表中随机选一条；传入 exclude 且存在其他候选时，排除该句以避免连续重复。
 * 列表只有一条或排除后为空时退回原列表，保证始终有可显示的语录。
 */
export function pickQuote(list: string[], exclude?: string): string {
  if (!list.length)
    return ''
  const candidates = exclude && list.length > 1
    ? list.filter(item => item !== exclude)
    : list
  const pool = candidates.length ? candidates : list
  return pool[Math.floor(Math.random() * pool.length)] ?? ''
}

/** 解析首页语录的“重访刷新”开关：仅 refresh 为 true 或 { enable: true, onRevisit 不为 false } 时启用 */
export function shouldRotateOnRevisit(refresh: boolean | PureHomeQuoteRefreshConfig | undefined): boolean {
  if (refresh === true)
    return true
  if (!refresh || typeof refresh !== 'object')
    return false
  return refresh.enable === true && refresh.onRevisit !== false
}
