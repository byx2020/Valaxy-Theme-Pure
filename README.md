# Valaxy Theme Pure

[![npm version](https://img.shields.io/npm/v/valaxy-theme-pure.svg)](https://www.npmjs.com/package/valaxy-theme-pure)
[![license](https://img.shields.io/npm/l/valaxy-theme-pure.svg)](./LICENSE)

面向 [Valaxy](https://valaxy.site) 的 Pure 风格博客主题：配置优先、SSG 就绪，将 [astro-theme-pure](https://github.com/cworld1/astro-theme-pure) 的视觉与阅读体验移植到 Valaxy 原生能力之上。

- 文档：<https://docs.byx2020.com/pure/>
- 线上示例：<https://www.byx2020.com/>
- 问题反馈：<https://github.com/byx2020/Valaxy-Theme-Pure/issues>

## 核心特性

- **配置优先**：站点设置写入 `site.config.ts`，主题设置写入 `theme.config.ts`（或 `valaxy.config.ts` 的 `themeConfig`），框架能力写入 `valaxy.config.ts`；主题提供完整 TypeScript 类型与默认值，无需修改组件源码。
- **Pure 视觉与阅读**：紫色主题色、系统字体优先栈、极简单栏与文章右侧粘性目录、移动端目录抽屉、Pure 风格 Markdown 排版及 KaTeX 数学公式。
- **页面齐全**：首页、文章列表与分页、按年归档、标签云与标签详情、Fuse 全文搜索、404，以及可复用主题外壳的自定义页面。
- **SSG 就绪**：默认注入 `/posts/<page>` 与编码后的 `/tags/<tag>` 静态路由，支持 `ssg.extraRoutes` 追加路由；站点自定义 `includedRoutes` 可覆盖默认值。
- **主题与界面可调**：主色支持 `#hex` / `rgb()` / `hsl()`，自动推导或显式指定暗色主色；支持全站字体 `font`、文章首行缩进 `post.firstLineIndent`、顶栏搜索入口、背景不透明度 `header.backgroundOpacity` 与背景模糊 `header.backgroundBlur`。
- **中文阅读细节**：默认日期格式 `yyyy年MM月dd日`，支持自定义 `dateFormat`；存在独立更新日期时，文章页日期可在更新日期与发布日期之间切换；文章列表卡片将日期、字数与阅读时长合并展示；文章语言标识在浏览器语言与文章语言不一致时显示，一致时自动隐藏。
- **Waline 评论与信息栏**：集成 Waline，评论时间可跟随全站日期格式或单独配置（`comments.walineDateFormat`）；浏览量、评论数及元信息使用统一图标。
- **首页与个性化**：头像与作者回退、可选动态头像（`home.avatarAnimated`，可按 DPR 配置小图 `home.avatarAnimatedSmall`）、品牌色社交图标、随机语录与重访刷新（`home.quote.refresh`）、关于区块、项目卡片、最新文章列表与子站卡片区（`home.sites`：紧凑整卡跳转、右侧背景图与标题简介，可选 `links` 圆形链接按钮）；首页区块标题列宽度可通过 `home.sectionTitleWidth` 调整（默认 `80px`），社交图标支持按项开启周期性镜像翻转动效（`home.socials[].flip`）。
- **内容组件**：`PureTimeline`、`PureCard`、`PureCollapse`、`PureTabs` / `PureTabItem`、`PureAside`、`PureSteps`、`PureCardList`、`PureLinkCard`、`PureButton`、`PureSpoiler`、`PureLabel`、`PureFormattedDate`、`PureQRCode`。
- **Markdown 增强**：Shiki 双主题代码高亮、代码复制、medium-zoom 灯箱、`demo` 交互演示容器、2px 网格表格、外链 `↗` 与长代码块折叠。
- **周边功能**：`zh-CN` / `en` 界面文案与 CSS i18n、页脚版权与备案信息、`theme-color` 与 `heroImage` 分享图映射、暗色模式。

## 相对上游的差异

- **框架迁移**：由 Astro 改为 Valaxy（Vue 3 单文件组件，使用 Valaxy 原生布局、路由、SSG、i18n、Waline 与 SEO）。
- **新增可配置项**：`font`、`dateFormat`、`comments.walineDateFormat`、`post.firstLineIndent`、`home.avatarAnimated`、`home.avatarAnimatedSmall`、`home.quote.refresh`、`home.sectionTitleWidth`、`home.socials[].flip`、`home.projects[].imageSrcset`、`footer.social[].scale`、`home.sites`、`header.backgroundOpacity`、`header.backgroundBlur` 等均带类型与默认值。
- **阅读体验**：更新/发布日期点击切换、列表元信息合并展示、字数与中文阅读时长、语言标识自动隐藏、浏览量/评论数图标。
- **静态路由**：分页与标签路由由主题默认注入，减少站点 `vite.config.ts` 中的模板代码。
- **搜索**：采用 Valaxy Fuse 本地搜索（在 `site.config.ts` 中启用 `search.enable`）。

## 快速开始

环境要求：Node.js `>= 22.12.0`、pnpm `10.x`；兼容 Valaxy `1.7.1`（peer `>=1.0.0-rc.11 <2`）、Vue `^3.5.41`、Vue Router `^5.0.3`。

在已有 Valaxy 站点中安装主题：

```bash
pnpm add valaxy-theme-pure valaxy
```

```ts
// valaxy.config.ts
import { defineValaxyConfig } from 'valaxy'

export default defineValaxyConfig({
  theme: 'pure',
})
```

可选：在站点根目录创建 `theme.config.ts` 定制主题，所有字段均可省略，未填写项使用主题默认值。

```ts
// theme.config.ts
import { defineThemeConfig } from 'valaxy-theme-pure'

export default defineThemeConfig({
  colors: { primary: '#9200D1' },
})
```

站点标题、作者、搜索等通用设置写入 `site.config.ts`。完整配置字段、页面布局、Markdown、评论与部署说明见[文档](https://docs.byx2020.com/pure/)。

### 构建与部署

执行 `pnpm build`（即 `valaxy build --ssg`）生成静态文件到 `dist/`，将产物部署到任意静态托管平台即可。

## 本地开发

```bash
pnpm install
pnpm dev      # 启动 demo 预览
pnpm lint     # ESLint
pnpm test     # 单元测试
pnpm typecheck
pnpm build    # 构建 demo（SSG）
```

`theme/` 为 npm 主题包，`demo/` 为本地预览站点。

## 许可

[Apache License 2.0](./LICENSE)（单一许可）

本项目移植自 [astro-theme-pure](https://github.com/cworld1/astro-theme-pure)（作者 CWorld，Apache-2.0）。

上游归属与修改声明见 [NOTICE](./NOTICE)，源自 Valaxy 主题模板的 MIT 声明见 [THIRD-PARTY-NOTICES.md](./THIRD-PARTY-NOTICES.md)。

中文参考译文：[LICENSE.zh-CN](./LICENSE.zh-CN)、[THIRD-PARTY-NOTICES.zh-CN.md](./THIRD-PARTY-NOTICES.zh-CN.md)。
