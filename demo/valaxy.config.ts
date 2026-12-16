import type { ThemeConfig } from 'valaxy-theme-pure'
import { defineValaxyConfig } from 'valaxy'

/**
 * User Config
 * do not use export const config to avoid defu conflict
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
      { text: 'Documentation', link: 'https://example.com/docs/' },
      {
        text: 'GitHub',
        link: 'https://github.com/byx2020/valaxy-theme-pure',
      },
      {
        text: 'RSS',
        link: 'https://example.com/atom.xml',
      },
      {
        text: 'Discord',
        link: 'https://discord.gg/sGe4U4p4CK',
      },
      {
        text: 'Valaxy →',
        link: 'https://github.com/YunYouJun/valaxy',
      },
    ],

    footer: {
      since: 2016,
    },
  },
})
