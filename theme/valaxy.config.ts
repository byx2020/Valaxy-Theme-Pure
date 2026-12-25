import type { ThemeConfig } from './types'
import { defineTheme } from 'valaxy'
import { createPureIncludedRoutes, defaultThemeConfig, generateSafelist, themePlugin } from './node'

export default defineTheme<ThemeConfig>((options) => {
  const themeConfig = (options.config.themeConfig || defaultThemeConfig) as ThemeConfig
  const siteConfig = options.config.siteConfig
  const ssgConfig = themeConfig.ssg || {}
  const autoRoutes = ssgConfig.enable !== false
    ? createPureIncludedRoutes({
        userRoot: options.userRoot,
        pageSize: siteConfig?.pageSize || 10,
        extraRoutes: ssgConfig.extraRoutes || [],
      })
    : undefined

  return {
    themeConfig: defaultThemeConfig,
    vite: {
      plugins: [themePlugin(options)],
      ...(autoRoutes
        ? {
            ssgOptions: {
              includedRoutes: autoRoutes,
            },
          }
        : {}),
    },
    unocss: {
      safelist: generateSafelist(themeConfig, (siteConfig?.social || []).map(item => item.icon)),
    },
  }
})
