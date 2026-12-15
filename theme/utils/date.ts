import { formatDate, useSiteConfig } from 'valaxy'
import { computed } from 'vue'

/**
 * 旧站列表日期展示格式：YYYY/MM/DD
 */
export function usePureDate(date?: Date | number | string) {
  const siteConfig = useSiteConfig()
  return computed(() => {
    if (!date)
      return ''
    const text = formatDate(date, { timezone: siteConfig.value.timezone || 'Asia/Shanghai' })
    return String(text).replace(/-/g, '/')
  })
}

interface DateParts {
  year: string
  month: string
  day: string
}

function getZonedParts(date: Date | number | string, timezone: string): DateParts | null {
  const value = new Date(date)
  if (Number.isNaN(value.getTime()))
    return null
  try {
    const parts = new Intl.DateTimeFormat('zh-CN', {
      timeZone: timezone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).formatToParts(value)
    const pick = (type: string) => parts.find(part => part.type === type)?.value || ''
    return { year: pick('year'), month: pick('month'), day: pick('day') }
  }
  catch {
    return null
  }
}

/**
 * 旧站文章页日期：月不补零、日补零（2026年5月31日 / 2026年6月03日）
 */
export function formatPureDateCN(
  date: Date | number | string | undefined,
  timezone = 'Asia/Shanghai',
) {
  if (!date)
    return ''
  const parts = getZonedParts(date, timezone)
  if (!parts)
    return ''
  return `${parts.year}年${Number(parts.month)}月${parts.day}日`
}
