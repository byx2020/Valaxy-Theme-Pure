import type { ThemeConfig } from '../types'
import { formatDate, useConfig, useSiteConfig } from 'valaxy'
import { computed } from 'vue'
import { formatPureDateString } from './dateFormat'

export * from './dateFormat'

/**
 * 站点统一日期展示：
 * - 先由 Valaxy `formatDate` 按站点时区生成标准日期 `YYYY-MM-DD`
 * - 再按主题 `dateFormat` 配置（默认 `yyyy年MM月dd日`）拼接展示文案
 * 首页、列表、归档、文章页、版权框与时间线共用
 */
export function formatPureDate(
  date?: Date | number | string,
  timezone = 'Asia/Shanghai',
  format?: string,
) {
  if (!date)
    return ''
  return formatPureDateString(String(formatDate(date, { timezone })), format)
}

export function usePureDate(date?: Date | number | string, format?: string) {
  const siteConfig = useSiteConfig()
  const config = useConfig<ThemeConfig>()
  return computed(() => formatPureDate(
    date,
    siteConfig.value.timezone || 'Asia/Shanghai',
    format ?? config?.value?.themeConfig?.dateFormat,
  ))
}
