import type { DefaultTheme } from 'valaxy'

export namespace PureTheme {
  export type Config = ThemeConfig
  export type Sidebar = any
}

export interface PureHomeSocial {
  name: string
  link: string
  /**
   * Iconify 类名（如 `i-ri-mail-line`），或内置自绘图标 `custom:<name>`
   * （支持 `email`、`tieba`、`xiaohongshu`、`bilibili`、`netease`、`steam`、`qq-group`）
   */
  icon: string
  color?: string
  /** 暗色模式下的图标颜色，缺省沿用 `color` */
  darkColor?: string
  /**
   * 视觉缩放系数（仅缩放图标视觉，不改变布局盒尺寸），
   * 用于将不同设计密度的图标统一到相同的视觉高度
   */
  scale?: number
}

export interface PureProjectItem {
  title: string
  description: string
  link: string
  image?: string
}

export interface PureHomeConfig {
  /** 首页头像（public 路径） */
  avatar?: string
  /** 首页展示的作者名，缺省取 siteConfig.author.name */
  author?: string
  socials?: PureHomeSocial[]
  quote?: {
    enable?: boolean
    /** 语录 JSON 地址，默认 `/quotes.json` */
    server?: string
    fallback?: string[]
  }
  about?: {
    title?: string
    paragraphs?: string[]
    moreText?: string
    moreLink?: string
  }
  projects?: {
    title?: string
    items?: PureProjectItem[]
  }
  posts?: {
    title?: string
    limit?: number
    moreText?: string
    moreLink?: string
  }
}

export interface PureTimelineEvent {
  date: string
  /** 时间轴内容，支持 HTML（如链接） */
  content: string
}

export interface PureCardListItem {
  title: string
  link?: string
  children?: PureCardListItem[]
}

export interface PureTocHeader {
  title: string
  link: string
  level: number
  children?: PureTocHeader[]
}

export interface PureFooterSocial {
  name: string
  link: string
  icon: string
}

/**
 * Theme Config
 */
export interface ThemeConfig extends DefaultTheme.Config {
  colors: {
    /**
     * primary color
     * @default '#9200D1'
     */
    primary: string
  }

  /**
   * 首页内容（站点专属内容放在站点配置，保持主题可复用）
   */
  home?: PureHomeConfig

  /**
   * footer
   */
  footer: Partial<{
    /**
     * 建站于
     */
    since: number

    /**
     * 是否显示「由 Valaxy vX 驱动 | 主题 - Pure vY」版本署名
     */
    powered: boolean

    /**
     * 页脚社交链接
     */
    social: PureFooterSocial[]

    /**
     * 备案信息
     */
    beian: {
      enable: boolean
      icp: string
    }
  }>

  /**
   * navbar
   */
  nav: NavItem[]
}

export interface NavItem {
  text: string
  link: string
  icon?: string
}

export type ThemeUserConfig = Partial<ThemeConfig>
