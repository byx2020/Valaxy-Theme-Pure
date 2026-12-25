import type { ThemeConfig } from 'valaxy-theme-pure'
import { defineValaxyConfig } from 'valaxy'

/**
 * Demo 框架配置（主题专属配置见 `theme.config.ts`）
 */
export default defineValaxyConfig<ThemeConfig>({
  theme: 'pure',

  markdown: {
    externalLinks: { class: 'pure-external-link' },
  },
})
