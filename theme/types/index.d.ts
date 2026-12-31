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
  /**
   * 是否启用周期性左右镜像翻转动效（默认关闭）；
   * 仅在首页社交图标行生效，`prefers-reduced-motion: reduce` 时自动停用。
   */
  flip?: boolean
}

export interface PureProjectItem {
  title: string
  description: string
  link: string
  image?: string
  /**
   * 背景图响应式候选（原生 `srcset` 语法），如
   * `/images/projects/cover-400.<hash>.webp 400w, /images/projects/cover-800.<hash>.webp 800w`
   */
  imageSrcset?: string
  /**
   * 配合 `imageSrcset` 使用的 `sizes` 属性，描述卡片在不同视口的展示宽度；
   * 缺省时由浏览器按 `100vw` 估算
   */
  imageSizes?: string
}

/** 子站卡片底部圆形链接按钮的类型 */
export type PureSiteLinkType = 'github' | 'site' | 'doc' | 'release'

export interface PureSiteLink {
  /** 链接类型，决定按钮图标（未知类型回退为 site） */
  type: PureSiteLinkType
  /** 链接地址 */
  href: string
}

export interface PureSiteItem {
  /** 卡片标题（通常为域名） */
  title: string
  /** 卡片简介 */
  description: string
  /** 卡片主链接（标题与默认主站链接指向此地址） */
  link: string
  /** 卡片右侧背景图（public 路径），可选；留空时不显示 */
  background?: string
  /** 底部圆形图标链接按钮；留空时不显示按钮行 */
  links?: PureSiteLink[]
}

export interface PureHomeSitesConfig {
  /** 区块标题，缺省时使用主题语言包中的「子站 / Sites」 */
  title?: string
  /** 子站卡片列表；留空时不显示区块 */
  items?: PureSiteItem[]
}

export interface PureHomeQuoteRefreshConfig {
  /** 重访刷新总开关；默认 false，关闭时语录行为与旧版本完全一致 */
  enable?: boolean
  /** 重新进入/返回首页时换一条不同于上次的语录；仅在 enable 为 true 时生效，默认 true */
  onRevisit?: boolean
}

export interface PureHomeQuoteConfig {
  enable?: boolean
  /** 语录 JSON 地址，默认 `/quotes.json` */
  server?: string
  /** 接口不可用或返回为空时的兜底语录 */
  fallback?: string[]
  /**
   * 重新进入首页时的刷新策略（可选）。
   * 缺省或 false 时保持原有逻辑：每次挂载首页都请求语录并随机选一条；
   * 开启后会在会话内缓存已加载的语录列表（不再重复请求），并在返回首页时排除上次显示的句子，尽量保证换一条。
   * 仅实现“返回/重新进入首页刷新”，不监听滚动，也不监听浏览器标签页切换。
   */
  refresh?: boolean | PureHomeQuoteRefreshConfig
}

export interface PureHomeConfig {
  /** 首页头像（public 路径），缺省回退 `siteConfig.author.avatar` */
  avatar?: string
  /**
   * 首页动态头像地址（可选）。配置后 `avatar` 作为首帧海报立即显示，
   * 动画文件在页面加载完成后的空闲时段低优先级加载，解码完成后淡入并循环播放；
   * 弱网、减少动态效果、加载失败时保持静态首帧。缺省时不加载动画，保持单图行为。
   */
  avatarAnimated?: string
  /**
   * 低像素密度屏幕使用的动态头像小图地址（可选，如 180×180）。
   * 配置后当 `devicePixelRatio <= 1.5` 时优先加载该文件以减少流量，高像素密度屏幕仍使用 `avatarAnimated`；
   * 未配置时始终使用 `avatarAnimated`。
   */
  avatarAnimatedSmall?: string
  /** 首页展示的作者名，缺省回退 `siteConfig.author.name` 或站点标题 */
  author?: string
  /**
   * 首页品牌色社交图标栏；未配置时回退 `siteConfig.social`，显式设为 `[]` 则不显示。
   * （如需 `scale` 视觉归一、`custom:*` 自绘图标或 `darkColor`，请在此显式配置）
   */
  /**
   * 首页区块标题列宽度（px，0–320），控制标题文案与右侧内容之间的留白；默认 80。
   * 桌面端（≥768px）生效，移动端标题与内容上下排列。
   */
  sectionTitleWidth?: number
  socials?: PureHomeSocial[]
  quote?: PureHomeQuoteConfig
  about?: {
    title?: string
    /** 段落列表，支持简单 HTML（如 `<del>`、`<br>`、链接） */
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
    /** 首页展示文章数量，默认 `9` */
    limit?: number
    moreText?: string
    moreLink?: string
  }
  /** 首页子站卡片区（位于文章列表之后）；未配置或为空时不渲染 */
  sites?: PureHomeSitesConfig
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
  /**
   * 视觉缩放系数（仅缩放图标视觉，不改变布局盒尺寸），
   * 用于校准不同设计密度图标在页脚中的视觉高度
   */
  scale?: number
}

export interface PureColorConfig {
  /**
   * 主题主色（亮色模式），支持 `#hex`、`rgb()` 与 `hsl()` 颜色值
   * @default '#9200D1'
   */
  primary: string
  /**
   * 暗色模式主色；缺省时若 `primary` 使用默认紫色则沿用内置暗色主色 `#9470DB`，
   * 自定义其它主色时按该主色自动提亮生成暗色变体
   */
  darkPrimary?: string
  /**
   * 主色背景上的前景色（亮色模式，如时间轴/步骤圆点文字）
   * @default '#ECECEE'
   */
  primaryForeground?: string
  /**
   * 主色背景上的前景色（暗色模式）
   * @default '#27272A'
   */
  darkPrimaryForeground?: string
}

export interface PureHeaderConfig {
  /**
   * 是否显示顶栏搜索入口
   * - 缺省（`auto`）：跟随 `siteConfig.search.enable`
   * - `true` / `false`：强制显示 / 隐藏
   */
  search?: boolean | 'auto'

  /**
   * 顶栏吸顶背景与移动端展开菜单共用的半透明背景不透明度（0–1）。
   * 同时控制两者的磨砂背景透底程度；未配置或超出 0–1 范围时回退默认值 `0.5`。
   * @default 0.5
   */
  backgroundOpacity?: number

  /**
   * 顶栏吸顶背景与移动端展开菜单共用的背景模糊半径（px，0–20）。
   * 设为 `0` 时仅关闭模糊（输出 `none`），不改变背景不透明度，可读性由 `backgroundOpacity` 控制；
   * 未配置或超出 0–20 范围时回退默认值 `6`。
   * @default 6
   */
  backgroundBlur?: number
}

export interface PureTocConfig {
  /** 是否启用文章目录与移动端目录抽屉，默认 `true`（单页仍可用 frontmatter `toc: false` 关闭） */
  enable: boolean
  /** 目录标题，默认读取主题语言包 `pure.toc.title`（中文为「目录」） */
  title: string
}

export type PureSharePlatform = 'weibo' | 'x' | 'bluesky'

export interface PurePostConfig {
  /** 文章页顶部返回按钮指向，默认 `/posts` */
  backTo: string
  /** 是否显示文章底部版权框，默认 `true`；单篇仍可用 frontmatter `copyright: false` 关闭 */
  copyright: boolean
  /** 版权框分享平台列表，默认 `['weibo', 'x', 'bluesky']`；留空数组仅保留复制链接与二维码 */
  share: PureSharePlatform[]
  /**
   * 文章正文首行缩进总开关，默认 `false`（保持原有排版不变）。
   * 开启后对每段正文与引用块段落缩进两个字符（`2em`），并移除段首已有的空格/制表符等空白；
   * 单篇文章可用 frontmatter `firstLineIndent` 单独覆盖（`false` 关闭且不清理段首空格，`true` 在全站关闭时也强制开启）。
   * 列表项、提示/自定义容器、脚注、表格内的段落与等宽代码区域不受影响。
   */
  firstLineIndent: boolean
}

export interface PureCommentsConfig {
  /**
   * Waline 评论时间显示格式（仅处理 Waline 渲染出的 `YYYY-MM-DD` 绝对日期，8 天内的相对时间仍由 Waline 控制）：
   * - `'theme'`（默认）：跟随 `themeConfig.dateFormat`（如默认 `yyyy年MM月dd日`）
   * - 自定义格式字符串（如 `'yyyy/MM/dd'`、`'yyyy-MM-dd'`）：按该格式显示评论日期
   * - `false`：关闭处理，保持 Waline 原生 `YYYY-MM-DD`
   * 未配置或留空时回退 `'theme'`；不影响评论提交、回复、点赞等其他功能。
   */
  walineDateFormat: 'theme' | false | (string & {})
}

export interface PureFeaturesConfig {
  /** 是否在文章头部自动显示浏览/评论信息栏，默认 `true` */
  pageInfo: boolean
  /** 是否显示页面滚动后的返回顶部按钮，默认 `true` */
  backToTop: boolean
  /** 是否显示首页与文章页顶部的渐变光晕，默认 `true` */
  highlightGradient: boolean
}

export interface PureSsgConfig {
  /**
   * 是否由主题自动向 SSG 注入分页路由 `/posts/<page>` 与标签路由 `/tags/<tag>`
   * @default true
   */
  enable: boolean
  /** 额外注入 SSG 渲染的页面路由（如自定义动态路由） */
  extraRoutes: string[]
}

export interface PureFooterBeian {
  enable: boolean
  icp: string
  /** ICP 备案链接，默认 `https://beian.miit.gov.cn/` */
  icpLink?: string
  /** 公安备案号（可选） */
  police?: string
  /** 公安备案链接（可选） */
  policeLink?: string
}

/**
 * 全站统一字体配置（主题配置 `font`）。
 * - 字符串：单个字体名（`'PingFang SC'`）或完整 CSS 栈（`'"Noto Serif SC", serif'`）；
 * - 字符串数组：按优先级排列的字体名列表（`['LXGW WenKai', 'PingFang SC']`）。
 */
export type PureFontOption = string | string[]

/**
 * Theme Config
 */
export interface ThemeConfig extends DefaultTheme.Config {
  /**
   * 全站统一字体（可选，在站点根目录 `theme.config.ts` 中配置）。
   * 配置后全站标题、正文与界面文字（`--va-font-family-base` / `--va-font-sans`）统一优先使用该字体；
   * 未配置、留空或值全部无效时自动回退主题内置的「系统字体优先」默认栈。
   * 配置的字体未指定通用族时，默认系统字体栈会追加在其后作为缺字/缺字体兜底；
   * 代码块、行内代码等等宽区域仍使用等宽字体，不受此项影响。
   * @example 'PingFang SC'
   * @example ['LXGW WenKai', 'PingFang SC']
   * @example '"Noto Serif SC", serif'
   */
  font?: PureFontOption

  /**
   * 全站日期展示格式，支持以下占位符（区分大小写）：
   * - `yyyy`：四位年份，如 `2026`
   * - `MM`：两位月份，如 `05`
   * - `dd`：两位日期，如 `03`
   * 其余字符按原样保留；默认 `yyyy年MM月dd日`，可改为 `yyyy/MM/dd`、`yyyy-MM-dd` 等。
   * 未配置、留空或格式中不含任何占位符时自动回退默认格式。
   * 作用于文章列表、文章页发布/更新日期、版权框日期与时间线日期；
   * 评论系统（Waline）的绝对日期格式另由 `comments.walineDateFormat` 控制，可设为 `'theme'` 跟随本项；
   * 不影响正文里手写的日期、评论系统的相对时间以及过期提示的相对时间。
   * @example 'yyyy年MM月dd日'
   * @example 'yyyy/MM/dd'
   * @example 'yyyy-MM-dd'
   */
  dateFormat?: string

  /** 主题配色（亮/暗主色与主色前景色）；字段均可省略，未配置项使用默认值 */
  colors: Partial<PureColorConfig>

  /**
   * 首页内容（站点专属内容放在站点配置，保持主题可复用）
   */
  home?: PureHomeConfig

  /**
   * 页脚配置
   */
  footer: Partial<{
    /**
     * 建站年份（版权行起始年）
     */
    since: number

    /**
     * 是否显示「由 Valaxy vX 驱动 | 主题 - Pure vY」版本署名
     */
    powered: boolean

    /**
     * 页脚社交链接；未配置时回退 `siteConfig.social`，显式设为 `[]` 则不显示
     */
    social: PureFooterSocial[]

    /**
     * 备案信息
     */
    beian: Partial<PureFooterBeian>
  }>

  /**
   * 顶栏与导航
   */
  nav: NavItem[]
  header?: Partial<PureHeaderConfig>

  /** 文章目录与移动端目录抽屉 */
  toc?: Partial<PureTocConfig>
  /** 文章页行为：返回按钮、版权框与分享平台 */
  post?: Partial<PurePostConfig>
  /** 评论相关配置（Waline 评论时间格式等） */
  comments?: Partial<PureCommentsConfig>
  /** 界面模块开关：页面信息栏、返回顶部、渐变光晕 */
  features?: Partial<PureFeaturesConfig>
  /** SSG 动态路由自动注入 */
  ssg?: Partial<PureSsgConfig>
}

export interface NavItem {
  text: string
  link: string
  icon?: string
  /** 外链打开方式；缺省时站外链接默认新标签页打开，站内路由走 RouterLink */
  target?: '_self' | '_blank'
}

export type ThemeUserConfig = Partial<ThemeConfig>
