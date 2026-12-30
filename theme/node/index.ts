import type { ResolvedValaxyOptions } from 'valaxy'
import type { Plugin } from 'vite'
import type { ThemeConfig } from '../types'
import { normalizeColorToHex } from '../utils/color'
import { createPureFontSassVariable } from '../utils/font'
import { resolvePureSiteLinkIcon } from '../utils/site'

export * from './config'
export * from './ssg'

// write a vite plugin
// https://vitejs.dev/guide/api-plugin.html
export function themePlugin(options: ResolvedValaxyOptions<ThemeConfig>): Plugin {
  const themeConfig = options.config.themeConfig || {}
  // 站点在根目录 theme.config.ts 配置 `font` 时生成注入样式表的 Sass 变量声明；未配置返回空字符串，交由样式表默认栈兜底
  const fontVariable = createPureFontSassVariable(themeConfig.font)

  return {
    name: 'valaxy-theme-pure',

    config() {
      return {
        css: {
          preprocessorOptions: {
            scss: {
              // 传给 Valaxy 核心 palette 的 `$c-primary` 必须是 Sass 可计算的十六进制颜色；
              // 主题自身的亮/暗主色与派生变量在运行时由 `.pure-app` 注入。
              // `$pure-font-family-base` 以 Sass 字符串传入完整 CSS 字体栈（JSON.stringify 负责转义），
              // 由 `theme/styles/css-vars.scss` 通过 `string.unquote()` 原样输出到 `--va-font-family-base`；
              // 未配置 `font` 时不注入，使用样式表内置的默认系统字体栈。
              additionalData: [
                `$c-primary: ${normalizeColorToHex(themeConfig.colors?.primary)} !default;`,
                fontVariable,
              ].filter(Boolean).join('\n'),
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
  ;(themeConfig.home?.sites?.items || []).forEach(item =>
    (item.links || []).forEach(link => addIcon(safelist, resolvePureSiteLinkIcon(link.type))))
  extraIcons.forEach(icon => addIcon(safelist, icon))

  return safelist
}
