import type { ThemeConfig, ThemeUserConfig } from '../types'
import { PURE_DEFAULT_DATE_FORMAT } from '../utils/dateFormat'
import { PURE_DEFAULT_HEADER_BACKGROUND_BLUR, PURE_DEFAULT_HEADER_BACKGROUND_OPACITY } from '../utils/header'
import { PURE_DEFAULT_SECTION_TITLE_WIDTH } from '../utils/section'

/**
 * Default Config
 */
export const defaultThemeConfig: ThemeConfig = {
  // 全站日期默认格式：yyyy年MM月dd日（可通过站点 theme.config.ts 的 dateFormat 覆盖）
  dateFormat: PURE_DEFAULT_DATE_FORMAT,

  valaxyDarkOptions: {
    circleTransition: true,
  },

  colors: {
    primary: '#9200D1',
  },

  header: {
    search: 'auto',
    backgroundOpacity: PURE_DEFAULT_HEADER_BACKGROUND_OPACITY,
    backgroundBlur: PURE_DEFAULT_HEADER_BACKGROUND_BLUR,
  },

  nav: [
    { text: '文章', link: '/posts' },
    { text: '归档', link: '/archives' },
    { text: '标签', link: '/tags' },
    { text: '关于', link: '/about' },
  ],

  home: {
    sectionTitleWidth: PURE_DEFAULT_SECTION_TITLE_WIDTH,
    quote: {
      enable: true,
      server: '/quotes.json',
      fallback: ['众星罗列夜明深，岩点孤灯月未沉'],
    },
    projects: {
      items: [],
    },
    sites: {
      items: [],
    },
    posts: {
      limit: 9,
      moreLink: '/posts',
    },
  },

  toc: {
    enable: true,
  },

  post: {
    backTo: '/posts',
    copyright: true,
    share: ['weibo', 'x', 'bluesky'],
    firstLineIndent: false,
  },

  comments: {
    // Waline 评论时间默认跟随全站 dateFormat（仅处理 8 天以上的绝对日期，近 8 天保持相对时间）
    walineDateFormat: 'theme',
  },

  features: {
    pageInfo: true,
    backToTop: true,
    highlightGradient: true,
  },

  ssg: {
    enable: true,
    extraRoutes: [],
  },

  footer: {
    since: 2020,
    powered: true,
    beian: {
      enable: false,
      icp: '',
      icpLink: 'https://beian.miit.gov.cn/',
    },
  },
}

/**
 * valaxy-theme-pure
 * 在站点根目录 `theme.config.ts` 中配合 `defineThemeConfig` 使用；
 * 也可以直接写在 `valaxy.config.ts` 的 `themeConfig` 中。
 * @see https://docs.byx2020.com/pure/guide/configuration
 */
export function defineThemeConfig(config: ThemeUserConfig) {
  return config
}
