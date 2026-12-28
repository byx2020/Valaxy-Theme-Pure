# Valaxy Theme Pure

面向 [Valaxy](https://valaxy.site) 的 Pure 风格博客主题：轻量简洁、配置优先、SSG 就绪。视觉与阅读体验参考上游 [astro-theme-pure](https://github.com/cworld1/astro-theme-pure)：紫色主题色、系统字体栈、极简单栏 + 文章右侧目录、移动端目录抽屉，以及 Pure 风格的 Markdown 排版。

- **完整文档**：<https://docs.byx2020.com/pure/>
- **源码仓库**：<https://github.com/byx2020/Valaxy-Theme-Pure>
- **问题反馈**：<https://github.com/byx2020/Valaxy-Theme-Pure/issues>
- **线上示例**：<https://www.byx2020.com/>

## 特性

- **配置优先**：站点设置写在 `site.config.ts`，主题专用项写在 `theme.config.ts`（`defineThemeConfig`），框架能力写在 `valaxy.config.ts`，`vite.config.ts` 通常留空即可；主题提供完整 TypeScript 类型与默认值，无需修改组件源码
- **页面**：配置驱动的首页、文章列表与分页、按年归档、标签云与标签详情、Fuse 全文搜索、404；关于/友链等自定义页面可复用主题外壳、页面标题、目录与组件
- **SSG 就绪**：主题默认通过主题根 `vite.config.ts` 提供 `ssgOptions.includedRoutes`，注入 `/posts/<page>` 与编码后的 `/tags/<tag>` 路由，支持 `ssg.extraRoutes` 追加自定义路由；站点自定义 `includedRoutes` 会覆盖主题默认值
- **主题配色**：`colors.primary` 支持 `#hex` / `rgb()` / `hsl()`（可只配置部分字段），自动推导暗色主色（或指定 `darkPrimary`），主色前景色可配置；`--va-c-*`、`--pure-c-*` 与正文链接等派生变量随主色更新
- **首行缩进**：`post.firstLineIndent` 控制全站文章是否首行缩进（默认关闭），单篇可用 frontmatter `firstLineIndent` 覆盖；开启后正文与引用块段落统一缩进 `2em`，并清理段首原有空格/制表符/不换行空格，列表、提示容器、脚注与代码区域保持不变
- **全站字体**：在 `theme.config.ts` 设置一个 `font`（字体名、字体名数组或完整 CSS `font-family` 栈）即可全站统一标题、正文与界面文字；未配置或留空时自动回退内置「系统字体优先」栈，配置字体未指定通用族时默认栈作为缺字兜底追加在其后；代码块等宽字体不受影响
- **日期格式**：`theme.config.ts` 的 `dateFormat` 统一控制首页/列表、文章页、版权框与时间线日期格式，默认 `yyyy年MM月dd日`，支持 `yyyy/MM/dd`、`yyyy-MM-dd` 等；发布日期与更新日期为同一天时只显示发布日期；存在独立更新日期时默认以「2026年06月15日 更新」格式显示更新日期，点击日期可在更新日期与发布日期（「xxxx年xx月xx日 发布」）期间来回切换，版权框日期同样采用日期居前、发布在后的格式；文章列表的日期、字数与阅读时长统一显示在标题下方的元信息行
- **评论时间格式**：`theme.config.ts` 的 `comments.walineDateFormat` 控制 Waline 评论时间：默认 `'theme'` 跟随 `dateFormat`，也可单独指定格式或 `false` 关闭；仅处理 Waline 超过 8 天输出的绝对日期，近 8 天相对时间不变
- **语言标识**：文章 frontmatter 的 `language` 显示在文章页与文章列表；未设置时回退主题 / 站点语言（`site.config.ts` 的 `lang`，如 `zh-CN` → 中文）；客户端检测浏览器语言偏好，与文章语言一致时自动隐藏标识（不阻塞渲染、不请求额外资源）
- **首页**：头像与作者回退、品牌色社交图标（内置 `custom:*` 自绘图标与 `scale` 视觉归一）、随机语录、关于区块、项目卡片、最新文章数量与更多链接
- **文章**：`heroImage` 封面与模糊背景渐隐、日期（以「xxxx年xx月xx日 发布 / 更新」格式展示，更新日期/发布日期可点击切换，更新日期使用 Valaxy yun 主题同款日历 2 图标 `i-ri-calendar-2-line`，发布日期使用日历图标 `i-ri-calendar-line`）/字数统计（`X 字`）/阅读时长（`X 分钟`、`X 小时 Y 分钟`）/语言/标签元信息、文章列表卡片将日期、字数与阅读时长合并到标题下方同一元信息行（文章列表页标题为 18px 半粗体；桌面端带封面卡片的标题、摘要、元信息与标签统一限制在卡片左侧 60%，右侧留给封面与箭头，标题按正常规则自然换行）、文章页与自定义页面的浏览量/评论数分别使用眼睛图标（`i-ri-eye-line`）与对话框图标（`i-ri-chat-4-line`）、文章过期提示（`time_warning` 可配）、右侧粘性目录（章节进度条 + 圆角高亮）、移动端目录抽屉、版权与分享框（协议自动生成，分享平台可配）、上下篇、页面信息栏与 Waline 评论
- **国际化**：CSS i18n（`::: zh-CN` / `::: en`）、`useLocaleTitle` 本地化标题；内置 `zh-CN` / `en` 界面文案（`pure.*`），站点可在 `locales/` 中覆盖任意文案或补齐其他语言
- **内容组件**：`PureTimeline`、`PureCard`、`PureCollapse`、`PureTabs` / `PureTabItem`、`PureAside`、`PureSteps`、`PureCardList`、`PureButton`、`PureSpoiler`、`PureLabel`、`PureFormattedDate`、`PureQRCode`
- **Markdown**：Valaxy 原生 Shiki 双主题、KaTeX、代码复制、medium-zoom、`demo` 交互式 Vue 演示容器，叠加 Pure 风格引用块、2px 网格表格、行内代码换行、图片无阴影、外链 `↗` 与长代码块折叠
- **页脚与 SEO**：年份区间版权行、Valaxy / Pure 版本署名、页脚社交链接（未配置回退站点 `social`，显式 `[]` 关闭）、ICP 与公安备案信息；沿用 Valaxy 核心 SEO 并补充页面标题、`heroImage` 分享图与 `theme-color`
- **兼容基线**：Valaxy `1.7.1`（peer `>=1.0.0-rc.11 <2`）、Vue `^3.5.41`、Vue Router `^5.0.3`

## 安装

```bash
pnpm add valaxy-theme-pure valaxy
```

环境要求：Node.js `>= 22.12.0`、pnpm `10.x`。

在站点 `valaxy.config.ts` 中启用主题：

```ts
// valaxy.config.ts
import { defineValaxyConfig } from 'valaxy'

export default defineValaxyConfig({
  theme: 'pure',
})
```

在站点根目录添加 `theme.config.ts` 定制主题（所有字段均可选，未填写项使用主题默认值）：

```ts
// theme.config.ts
import { defineThemeConfig } from 'valaxy-theme-pure'

export default defineThemeConfig({
  // 全站统一字体（可选）：字体名、字体名数组或完整 CSS 字体栈；留空/删除时回退内置系统字体优先栈
  // font: 'PingFang SC',
  // 全站日期格式（默认 yyyy年MM月dd日；占位符：yyyy 年、MM 月、dd 日）
  // dateFormat: 'yyyy/MM/dd',
  // Waline 评论时间格式（'theme' 跟随 dateFormat，默认；可填 'yyyy/MM/dd'；false 关闭）
  // comments: { walineDateFormat: 'theme' },
  colors: { primary: '#9200D1' },
  nav: [
    { text: '文章', link: '/posts', icon: 'i-ri-article-line' },
    { text: '友链', link: '/links' },
    { text: '关于', link: '/about' },
  ],
  post: {
    backTo: '/posts',
    copyright: true,
    share: ['weibo', 'x', 'bluesky'],
    // 全站文章正文首行缩进（默认关闭；单篇可用 frontmatter.firstLineIndent 覆盖）
    // firstLineIndent: true,
  },
  footer: {
    since: 2020,
    powered: true,
    social: [
      { name: 'GitHub', link: 'https://github.com/byx2020', icon: 'i-ri-github-line' },
      { name: 'RSS', link: '/atom.xml', icon: 'i-ri-rss-line' },
    ],
  },
  home: {
    avatar: '/images/avatar.webp',
    // 可选：动态头像（Animated WebP，文件名建议带内容哈希），未配置时保持单图行为
    avatarAnimated: '/images/avatar-anim.<hash>.webp',
    author: '作者名',
    about: {
      title: '关于',
      paragraphs: ['个人简介'],
      moreText: '更多我的信息',
      moreLink: '/about',
    },
    posts: {
      title: '文章',
      limit: 9,
      moreText: '更多我的文章',
      moreLink: '/posts',
    },
  },
})
```

站点身份与通用设置写在 `site.config.ts`（Valaxy 原生 `defineSiteConfig`）：

```ts
// site.config.ts
import { defineSiteConfig } from 'valaxy'

export default defineSiteConfig({
  lang: 'zh-CN',
  title: '我的站点',
  url: 'https://example.com/',
  description: '站点描述',
  timezone: 'Asia/Shanghai',
  author: {
    name: '作者名',
    avatar: '/images/avatar.webp',
  },
  search: {
    enable: true,
    provider: 'fuse',
  },
})
```

站点 `vite.config.ts` 可选，主题默认注入分页与标签路由，通常保持 `defineConfig({})` 即可；如在此声明 `ssgOptions.includedRoutes`，会覆盖主题默认值。也兼容继续在 `valaxy.config.ts` 的 `themeConfig` 中编写主题配置（`defineValaxyConfig<ThemeConfig>`）；站点同时存在根目录 `theme.config.ts` 时以 `theme.config.ts` 为准。

## 配置入口

| 文件               | 负责内容                                                                                    |
| ------------------ | ------------------------------------------------------------------------------------------- |
| `site.config.ts`   | 站点标题、描述、URL、语言、时区、作者、社交、搜索、评论、统计、MediumZoom 等通用设置        |
| `theme.config.ts`  | `defineThemeConfig`：全站字体、主题色、导航、页脚、首页、目录、文章行为、界面开关、SSG 路由 |
| `valaxy.config.ts` | `theme: 'pure'` 与框架配置：`features`、`markdown`、`addons`（也可写 `themeConfig`）        |
| `vite.config.ts`   | 可选：额外的 Vite 插件或构建参数；自定义 `ssgOptions.includedRoutes` 会覆盖主题默认路由     |

## 文档

- [文档首页](https://docs.byx2020.com/pure/)
- [快速开始](https://docs.byx2020.com/pure/guide/getting-started) · [主题配置](https://docs.byx2020.com/pure/guide/configuration) · [页面与布局](https://docs.byx2020.com/pure/guide/layouts)
- [文章 Frontmatter](https://docs.byx2020.com/pure/guide/frontmatter) · [Markdown 与阅读体验](https://docs.byx2020.com/pure/guide/markdown) · [国际化与本地化](https://docs.byx2020.com/pure/guide/i18n)
- [SEO 与分享](https://docs.byx2020.com/pure/guide/seo) · [搜索（Fuse）](https://docs.byx2020.com/pure/guide/search) · [评论（Waline）](https://docs.byx2020.com/pure/guide/comments)
- [开发与发布](https://docs.byx2020.com/pure/guide/development) · [兼容性与常见问题](https://docs.byx2020.com/pure/guide/faq)

主题文档由 [EdgeDocs](https://github.com/byx2020/EdgeDocs) 仓库维护，主题仓库不再内置文档站。

## 从 0.1.x 升级

```bash
pnpm add valaxy-theme-pure@^0.3.10
```

0.2.0 保持对 `valaxy.config.ts` 中 `themeConfig` 的兼容，推荐把主题配置迁移到根目录的 `theme.config.ts` 并使用 `defineThemeConfig`。站点 `vite.config.ts` 中手写的分页与标签路由注入代码可以删除，由主题默认接管；保留的自定义 `includedRoutes` 会覆盖主题默认值，不会被静默替换。0.2.1 修正了自定义主色在 `--va-c-*` / `--pure-c-*` 与正文链接上的生效范围、SSG 路由优先级、标签编码、社交空数组语义与版权分享去重；0.2.2 为首页首个项目图与文章列表首张封面启用 `loading="eager"` 与 `fetchpriority="high"` 优先加载，其余图片保持懒加载；0.2.3 新增 `home.avatarAnimated` 可选动态头像：`avatar` 作为首帧海报随 HTML 立即显示，动态图在页面加载完成后的空闲时段低优先级加载，解码完成后淡入并循环播放，弱网、减少动态效果与加载失败时保持静态首帧；0.2.4 新增首页语录可选重访刷新（`home.quote.refresh`）：返回或重新进入首页时优先换一条不同于上次的语录，开启后会话内缓存语录列表不再重复请求，未开启时行为与之前一致；0.2.6 调整默认字体策略为系统字体优先：`--va-font-family-base` 将 `-apple-system`、`BlinkMacSystemFont`、`Segoe UI`、`Roboto`、`Helvetica Neue`、`Arial` 等系统字体置于中文黑体托底之前，不再默认强制黑体；系统字体（如手机楷体）能显示的字优先使用系统字体，仅缺字时逐字回退到 `PingFang SC` / `Microsoft YaHei` / `Noto Sans CJK SC` 等黑体类字体，检测由浏览器按字符完成（无 Web Font、无 JS 探测）；如需强制字体可覆盖 `--va-font-family-base`。0.2.5 统一全站字体栈：标题与正文均使用 `--va-font-family-base`（中文字体前置于 Roboto 等拉丁字体），并让 `--va-font-sans` 指向同一栈，修复手机端文章页与关于页标题显示楷体、正文黑体的不一致；`PurePostTitle`、页面标题与 Markdown 标题显式声明该字体，避免被移动浏览器默认标题字体覆盖。0.2.7 新增全站字体配置 `font`：在站点根目录 `theme.config.ts` 填写字体名（如 `'PingFang SC'`）、字体名数组或完整 CSS 栈（如 `'"Noto Serif SC", serif'`）即可让全站标题、正文与界面文字统一使用该字体，由主题构建时注入 `--va-font-family-base` / `--va-font-sans`，无需再手写 CSS 覆盖；不配置、留空或配置无效时继续使用默认系统字体优先栈，配置的字体未包含通用族时默认栈会自动追加为缺字兜底，显式包含通用族（如 `serif`、`sans-serif`）则按用户字体栈原样生效；代码块等宽字体不受影响。0.2.8 新增文章首行缩进：全站默认由 `theme.config.ts` 的 `post.firstLineIndent` 控制（默认 `false`），单篇可用 frontmatter `firstLineIndent: true/false` 覆盖且优先级更高；开启时对正文顶层段落与引用块内段落统一缩进两个字符（`2em`），并在 Markdown 解析阶段移除段首原有的全角/半角空格、制表符、不换行空格（含 `&nbsp;`）与零宽空格，列表项、提示/自定义容器、脚注、表格与代码区域保持原样；关闭时不做任何处理，也不清理段首空格。0.2.9 新增全站日期格式 `dateFormat`（默认 `yyyy年MM月dd日`，支持 `yyyy/MM/dd`、`yyyy-MM-dd` 等），统一首页/列表、文章页、版权框与时间线日期；发布日期与更新日期为同一天时文章页只显示发布日期。0.2.10 文章页日期文案「更新于」改为「编辑于」；存在独立编辑日期时默认只显示编辑日期，点击日期可切换为发布日期，再次点击切回编辑日期（键盘可操作，无编辑日期或与发布日期同一天时固定显示发布日期）。0.2.11 新增文章语言标识智能隐藏与语言兜底：文章未设置 `language` 时回退 `site.config.ts` 的 `lang`（如 `zh-CN` → 中文）；文章页与文章列表在用户浏览器语言与文章语言一致时隐藏语言标识（基于 `navigator.languages` / `navigator.language`，客户端挂载后判断，SSR 初始结构不变），支持中英文显示名与 BCP 47 代码归一化匹配。0.2.12 新增评论时间格式配置 `comments.walineDateFormat`（默认 `'theme'` 跟随 `dateFormat`，可自定义格式字符串或 `false` 关闭）：在评论区域监听 Waline 渲染结果，将超过 8 天的评论日期由 `YYYY-MM-DD` 重排为配置格式，近 8 天相对时间保持不变，不干预评论的其他功能。0.3.0 阅读时长单位统一为中文（`X 分钟`、`X 小时`、`X 小时 Y 分钟`）；文章页与文章列表新增字数统计（`X 字`，取自 Valaxy `statistics` 的 `wordCount`）。0.3.1 将文章日期文案从「编辑于」改回「更新于」，更新日期图标改用 Valaxy yun 主题同款 `i-ri-calendar-2-line`（发布日期仍为 `i-ri-calendar-line`，点击切换时同步切换图标）；文章列表卡片移除标题上方的独立日期，将日期（含发布于/更新于文案与图标）与字数、阅读时长合并为标题下方的同一元信息行，字号与图标样式对齐文章页。0.3.2 文章日期统一改为「xxxx年xx月xx日 发布 / 更新」格式（文章页、文章列表、版权框与中英文文案同步）；文章列表标题增大为 18px 半粗体，桌面端带封面卡片文字区域限制在卡片左侧 60%；浏览量改用 Valaxy yun 主题的眼睛图标 `i-ri-eye-line`、评论数改用对话框图标 `i-ri-chat-4-line`，文章页与关于/友链等使用 `PurePageInfo` 的页面统一生效。0.3.3 撤销 0.3.2 对列表标题换行的调整：移除全局 `text-wrap: balance`，撤回列表标题 18px 加粗与标题的 60% 宽度限制，恢复 16px 常规字重与整行标题，避免长标题被提前折成参差不齐的短行并影响首页/归档卡片；桌面端 60% 宽度限制仅保留于带封面卡片的摘要、元信息与标签。0.3.4 仅在文章列表页（`/posts` 分页与标签文章列表的详细卡片）将标题设为 18px 半粗体，并将桌面端带封面卡片的标题与摘要、元信息、标签统一限制在左侧 60%，标题按正常规则自然换行（不使用 `text-wrap: balance`）；首页、归档等精简卡片保持 16px 常规字重与整行宽度不变。0.3.5 修复移动端导航下拉面板固定撑满宽度的问题，面板改为随最宽菜单项文字自适应收缩并保持右对齐，桌面端导航不变。0.3.6 调整顶栏工具栏：搜索入口从导航区移入工具栏并采用与明暗模式按钮一致的细线边框，桌面端顺序为导航链接、明暗模式、搜索，移动端为明暗模式、搜索、更多；移动端展开菜单改为半透明磨砂背景（`82%` 不透明度 + 模糊）且仅保留导航链接。0.3.7 将移动端展开菜单背景不透明度降至 `65%` 使半透明效果更明显（保留模糊与文字可读性），并将移动端三个工具按钮间距缩短为 `0.5rem`，最右侧菜单按钮位置不变。0.3.8 将吸顶导航栏与移动端展开菜单的半透明磨砂背景统一为 `50%` 不透明度（均带 `blur(12px)`），移动端三个工具按钮间距统一调整为 `6px`。0.3.9 将吸顶导航栏背景与 `backdrop-filter` 移至 `::before` 伪元素，修复嵌套 Backdrop Root 导致展开菜单模糊失效、两者半透明观感不一致的问题；新增 `header.backgroundOpacity`（0–1，0.3.9 初始默认 `0.6`，0.3.10 起默认 `0.5`）同时控制吸顶导航栏与移动端展开菜单的背景不透明度，暗色模式取色与模糊同步统一。0.3.10 将 `header.backgroundOpacity` 默认值与回退值正式调整为 `0.5`（显式配置值不受影响）；按上游 Apache-2.0 要求补齐许可与归属声明，项目整体统一为 Apache License 2.0 单一许可分发（`NOTICE` 保留上游归属与修改声明，`THIRD-PARTY-NOTICES.md` 保留 Valaxy 主题模板的 MIT 声明），npm 包同步随附许可文件。新增配置字段、升级行为与回退规则见[常见问题](https://docs.byx2020.com/pure/guide/faq)。

## 开发与发布

源码仓库中的常用命令：

```bash
pnpm install
pnpm dev             # 启动 demo 开发服务器
pnpm lint            # ESLint
pnpm test            # 单元测试
pnpm typecheck       # vue-tsc --noEmit --skipLibCheck
pnpm build           # 构建 demo（SSG）
pnpm pack:theme      # 输出 artifacts/valaxy-theme-pure-<version>.tgz
```

发布流程：更新 `theme/package.json` 版本 → 运行 `pnpm lint && pnpm test && pnpm typecheck && pnpm build` → 以简体中文提交信息提交推送 → 推送 `v<version>` 标签或在 GitHub Actions 手动触发 Release 工作流（npm Trusted Publishing / OIDC 自动发布并生成 provenance，无需 token 或 2FA 动态码）→ 使用方站点升级验证。本地手工发布仅作兜底：执行 `pnpm pack:theme` 后使用 `npm publish ./artifacts/valaxy-theme-pure-<version>.tgz --registry=https://registry.npmjs.org --access public --otp=<6位动态码>`。

## 许可

[Apache License 2.0](./LICENSE)

本项目整体按 Apache License 2.0 单一许可分发（见 [LICENSE](./LICENSE)）。[NOTICE](./NOTICE) 保留上游 [astro-theme-pure](https://github.com/cworld1/astro-theme-pure)（作者 [CWorld](https://github.com/cworld1)，Apache-2.0）的归属与修改声明；[THIRD-PARTY-NOTICES.md](./THIRD-PARTY-NOTICES.md) 中的 MIT 声明仅适用于源自 Valaxy 主题模板（Copyright (c) 2022 云游君）的部分，属于第三方许可声明，不表示本项目提供 MIT 双许可选择。本主题随 [Valaxy](https://valaxy.site) 版本更新适配。
