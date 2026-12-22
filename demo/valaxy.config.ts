import type { ThemeConfig } from 'valaxy-theme-pure'
import { defineValaxyConfig } from 'valaxy'

/**
 * Demo 配置
 */
export default defineValaxyConfig<ThemeConfig>({
  theme: 'pure',

  markdown: {
    externalLinks: { class: 'pure-external-link' },
  },

  themeConfig: {
    // colors: {
    //   primary: 'red',
    // },

    nav: [
      { text: '文档', link: 'https://docs.byx2020.com/pure/' },
      {
        text: 'GitHub',
        link: 'https://github.com/byx2020/Valaxy-Theme-Pure',
      },
      {
        text: 'Valaxy',
        link: 'https://valaxy.site',
      },
    ],

    footer: {
      since: 2020,
    },
  },
})
