import type { ThemeConfig } from './types'
import { defineTheme } from 'valaxy'
import { createPureIncludedRoutes, defaultThemeConfig, generateSafelist, setPureSsgIncludedRoutes, themePlugin } from './node'
import { pureFirstLineIndentPlugin } from './node/markdown'

export default defineTheme<ThemeConfig>((options) => {
  const themeConfig = (options.config.themeConfig || defaultThemeConfig) as ThemeConfig
  const siteConfig = options.config.siteConfig
  const ssgConfig = themeConfig.ssg || {}

  // 默认 SSG 路由由主题根 vite.config.ts 提供；先于站点 vite.config.ts 合并，
  // 因此站点自定义 ssgOptions.includedRoutes 会覆盖这里，而不会被主题静默替换。
  setPureSsgIncludedRoutes(
    ssgConfig.enable !== false
      ? createPureIncludedRoutes({
          pageSize: siteConfig?.pageSize || 7,
          extraRoutes: ssgConfig.extraRoutes || [],
        })
      : undefined,
  )

  return {
    themeConfig: defaultThemeConfig,
    markdown: {
      // 首行缩进在 Markdown 构建阶段按「全站默认 + 单篇 frontmatter」决定是否清理段首空白；
      // 视觉缩进由 ValaxyMain 添加 `pure-first-line-indent` 类后交给 `styles/markdown.scss`。
      markdownSetup(md) {
        pureFirstLineIndentPlugin(md, { enabled: themeConfig.post?.firstLineIndent === true })
      },
    },
    vite: {
      plugins: [themePlugin(options)],
    },
    unocss: {
      safelist: generateSafelist(themeConfig, (siteConfig?.social || []).map(item => item.icon)),
    },
  }
})
