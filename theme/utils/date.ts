import { formatDate, useSiteConfig } from 'valaxy'
import { computed } from 'vue'

/**
 * 站点统一日期展示格式：YYYY/MM/DD（补零，按站点时区）
 * 首页、列表、归档、文章页与版权框共用
 */
export function formatPureDate(
  date?: Date | number | string,
  timezone = 'Asia/Shanghai',
) {
  if (!date)
    return ''
  return String(formatDate(date, { timezone })).replace(/-/g, '/')
}

export function usePureDate(date?: Date | number | string) {
  const siteConfig = useSiteConfig()
  return computed(() => formatPureDate(date, siteConfig.value.timezone || 'Asia/Shanghai'))
}
