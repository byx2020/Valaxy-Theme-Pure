# Valaxy Theme Pure

面向 [Valaxy](https://valaxy.site) 的 Pure 风格主题，视觉与阅读体验参考上游模板 [astro-theme-pure](https://github.com/cworld1/astro-theme-pure)：紫色主题色、系统字体栈、极简单栏 + 文章右侧目录与移动端目录抽屉，并支持对齐上游 astro-theme-pure 的目录章节进度条与圆角高亮、页面浏览/评论信息栏、时间轴（`PureTimeline`）、内容组件（`PureCard`、`PureCollapse`、`PureTabs` / `PureTabItem`、`PureAside`、`PureSteps`、`PureCardList`、`PureButton`、`PureSpoiler`、`PureLabel`、`PureFormattedDate`、`PureQRCode`）、封面模糊背景滚动渐隐、返回顶部阅读百分比、文章过期提示（`PureMdTimeWarning`，支持可配置 `time_warning` 阈值），以及内置对齐上游的 Waline 评论区样式（紧凑点赞按钮、评论者 UA 标签）。

- **完整文档**：<https://docs.byx2020.com/pure/>
- **源码仓库**：<https://github.com/byx2020/Valaxy-Theme-Pure>
- **问题反馈**：<https://github.com/byx2020/Valaxy-Theme-Pure/issues>
- **线上示例**：<https://www.byx2020.com/>

## 安装

```bash
pnpm add valaxy-theme-pure valaxy
```

环境要求：Node.js `>= 22.12.0`、Valaxy `1.7.1` 为当前开发基线（peer 依赖 `valaxy >=1.0.0-rc.11 <2`、`vue ^3.5.41`、`vue-router ^5.0.3`）。

在站点 `valaxy.config.ts` 中启用：

```ts
import type { ThemeConfig } from 'valaxy-theme-pure'
import { defineValaxyConfig } from 'valaxy'

export default defineValaxyConfig<ThemeConfig>({
  theme: 'pure',
  themeConfig: {
    colors: { primary: '#9200D1' },
    nav: [
      { text: '文章', link: '/posts' },
      { text: '友链', link: '/links' },
      { text: '关于', link: '/about' },
    ],
    footer: {
      since: 2020,
      powered: true,
      social: [{ name: 'GitHub', link: 'https://github.com/byx2020', icon: 'i-ri-github-line' }],
    },
  },
})
```

站点身份、导航、首页内容（`themeConfig.home`）、文章与自定义页面放在使用方站点仓库；主题保持可复用。

## 文档

完整配置、frontmatter 扩展、搜索、评论、SEO 与发布说明统一维护在文档站：

- [文档首页](https://docs.byx2020.com/pure/)
- [快速开始](https://docs.byx2020.com/pure/guide/getting-started) · [主题配置](https://docs.byx2020.com/pure/guide/configuration) · [页面与布局](https://docs.byx2020.com/pure/guide/layouts)
- [文章 Frontmatter](https://docs.byx2020.com/pure/guide/frontmatter) · [Markdown 与阅读体验](https://docs.byx2020.com/pure/guide/markdown) · [国际化与本地化](https://docs.byx2020.com/pure/guide/i18n)
- [SEO 与分享](https://docs.byx2020.com/pure/guide/seo) · [搜索（Fuse）](https://docs.byx2020.com/pure/guide/search) · [评论（Waline）](https://docs.byx2020.com/pure/guide/comments)
- [开发与发布](https://docs.byx2020.com/pure/guide/development) · [兼容性与常见问题](https://docs.byx2020.com/pure/guide/faq)

主题文档由 [EdgeDocs](https://github.com/byx2020/EdgeDocs) 仓库维护，本仓库不再内置文档站。

## 开发与发布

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

[MIT](./LICENSE)
