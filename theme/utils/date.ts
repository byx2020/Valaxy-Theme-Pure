import { formatDate, useSiteConfig } from 'valaxy'
import { computed } from 'vue'

/**
 * 旧站日期展示格式：YYYY/MM/DD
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
