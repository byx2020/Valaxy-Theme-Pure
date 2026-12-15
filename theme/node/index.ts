import type { ResolvedValaxyOptions } from 'valaxy'
import type { Plugin } from 'vite'
import type { ThemeConfig } from '../types'

/**
 * Default Config
 */
export const defaultThemeConfig: ThemeConfig = {
  valaxyDarkOptions: {
    circleTransition: true,
  },

  colors: {
    primary: '#9200D1',
  },

  home: {
    socials: [],
    quote: {
      enable: true,
      server: '/quotes.json',
      fallback: ['众星罗列夜明深，岩点孤灯月未沉'],
    },
    projects: {
      title: '主要',
      items: [],
    },
    posts: {
      title: '文章',
      limit: 9,
      moreText: '更多我的文章',
      moreLink: '/posts',
    },
  },

  footer: {
    since: 2020,
    powered: true,
    social: [],
    beian: {
      enable: false,
      icp: '',
    },
  },

  nav: [
    { text: '文章', link: '/posts' },
    { text: '归档', link: '/archives' },
    { text: '标签', link: '/tags' },
    { text: '关于', link: '/about' },
  ],
}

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
              additionalData: `$c-primary: ${themeConfig.colors?.primary || '#9200D1'} !default;`,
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
 */
export function generateSafelist(themeConfig: ThemeConfig) {
  const safelist: string[] = []

  ;(themeConfig.nav || []).forEach(item => addIcon(safelist, item.icon))
  ;(themeConfig.footer?.social || []).forEach(item => addIcon(safelist, item.icon))
  ;(themeConfig.home?.socials || []).forEach(item => addIcon(safelist, item.icon))

  return safelist
}
