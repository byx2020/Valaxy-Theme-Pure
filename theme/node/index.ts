import type { ResolvedValaxyOptions } from 'valaxy'
import type { Plugin } from 'vite'
import type { ThemeConfig } from '../types'
import { normalizeColorToHex } from '../utils/color'

export * from './config'
export * from './ssg'

// write a vite plugin
// https://vitejs.dev/guide/api-plugin.html
export function themePlugin(options: ResolvedValaxyOptions<ThemeConfig>): Plugin {
  const themeConfig = options.config.themeConfig || {}

  return {
    name: 'valaxy-theme-pure',

    config() {
      return {
        css: {
          preprocessorOptions: {
            scss: {
              // 传给 Valaxy 核心 palette 的 `$c-primary` 必须是 Sass 可计算的十六进制颜色；
              // 主题自身的亮/暗主色与派生变量在运行时由 `.pure-app` 注入。
              additionalData: `$c-primary: ${normalizeColorToHex(themeConfig.colors?.primary)} !default;`,
            },
          },
        },

        valaxy: {},
      }
    },
  }
}

function addIcon(safelist: string[], icon?: string) {
  if (icon && icon.startsWith('i-') && !safelist.includes(icon))
    safelist.push(icon)
}

/**
 * generateSafelist by config
 * @param themeConfig
 * @param extraIcons 站点级图标（如 `siteConfig.social` 回退渲染）
 */
export function generateSafelist(themeConfig: ThemeConfig, extraIcons: Array<string | undefined> = []) {
  const safelist: string[] = []

  ;(themeConfig.nav || []).forEach(item => addIcon(safelist, item.icon))
  ;(themeConfig.footer?.social || []).forEach(item => addIcon(safelist, item.icon))
  ;(themeConfig.home?.socials || []).forEach(item => addIcon(safelist, item.icon))
  extraIcons.forEach(icon => addIcon(safelist, icon))

  return safelist
}
