# Valaxy Theme Pure

[![npm version](https://img.shields.io/npm/v/valaxy-theme-pure.svg)](https://www.npmjs.com/package/valaxy-theme-pure)
[![license](https://img.shields.io/npm/l/valaxy-theme-pure.svg)](./LICENSE)

面向 [Valaxy](https://valaxy.site) 的 Pure 风格主题，视觉与阅读体验参考 [astro-theme-pure](https://github.com/cworld1/astro-theme-pure) 与旧站 [astro.byx2020.com](https://astro.byx2020.com/)：紫色主题色、系统字体栈、极简单栏 + 文章右侧目录、移动端目录抽屉，以及旧站风格的文章排版与阅读时长计算。

当前线上示例：[www.byx2020.com](https://www.byx2020.com/)（基于本主题构建）。

- **完整文档**：<https://docs.byx2020.com/pure/>
- **主题仓库**：<https://github.com/byx2020/Valaxy-Theme-Pure>
- **npm 包**：<https://www.npmjs.com/package/valaxy-theme-pure>
- **问题反馈**：<https://github.com/byx2020/Valaxy-Theme-Pure/issues>

## 文档

主题的安装、配置、frontmatter、Markdown、搜索、评论、SEO 与发布说明统一维护在文档站：

| 文档                | 链接                                                  |
| ------------------- | ----------------------------------------------------- |
| 文档首页            | <https://docs.byx2020.com/pure/>                      |
| 快速开始            | <https://docs.byx2020.com/pure/guide/getting-started> |
| 主题配置            | <https://docs.byx2020.com/pure/guide/configuration>   |
| 页面与布局          | <https://docs.byx2020.com/pure/guide/layouts>         |
| 文章 Frontmatter    | <https://docs.byx2020.com/pure/guide/frontmatter>     |
| Markdown 与阅读体验 | <https://docs.byx2020.com/pure/guide/markdown>        |
| 国际化与本地化      | <https://docs.byx2020.com/pure/guide/i18n>            |
| SEO 与分享          | <https://docs.byx2020.com/pure/guide/seo>             |
| 搜索（Fuse）        | <https://docs.byx2020.com/pure/guide/search>          |
| 评论（Waline）      | <https://docs.byx2020.com/pure/guide/comments>        |
| 开发与发布          | <https://docs.byx2020.com/pure/guide/development>     |
| 兼容性与常见问题    | <https://docs.byx2020.com/pure/guide/faq>             |

## 安装与启用

```bash
pnpm add valaxy-theme-pure valaxy
```

在站点 `valaxy.config.ts` 中启用 `pure` 主题：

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

更多配置（首页社交图标与 `scale`、`heroImage`、`hideOnPageTypes`、Fuse 搜索、Waline 评论、`demo` 代码块等）见[文档站](https://docs.byx2020.com/pure/)。

## 主要特性

- **页面**：首页（`themeConfig.home` 配置驱动，支持自绘社交图标 `custom:*` 与视觉缩放 `scale`）、文章列表与分页、按年归档、标签云与标签文章、Fuse 全文搜索、404、关于/友链/条款页面模式
- **文章**：`heroImage` 封面、日期与更新日期、阅读时长、语言与标签元信息、右侧粘性目录、移动端目录抽屉、版权框（复制链接/二维码/微博/X/Bluesky）、上下篇、Waline 评论
- **Markdown**：Valaxy 原生 Shiki 双主题 / KaTeX / 代码复制 / medium-zoom / 交互式 Vue 演示容器（`demo` 代码块），叠加旧站风格引用块、2px 网格表格、行内代码换行、图片无阴影、外链 `↗`、长代码块折叠
- **视觉与交互**：首页与文章页按钮统一为可见边框与悬停反馈、首页社交图标视觉高度归一、日期统一为 `YYYY/MM/DD` 与「发布于 / 更新于」文案、亮/暗色与移动端适配
- **国际化**：支持 CSS i18n（`::: zh-CN` / `::: en`），目录随当前语言过滤；文章标题、列表与分享文案使用 Valaxy `useLocaleTitle` 解析本地化标题
- **SEO 与分享**：沿用 Valaxy 核心 title / description / canonical / Open Graph / Twitter Card，主题补充 `.vue` 页面标题、`heroImage` 分享图映射、`theme-color` 元数据
- **兼容基线**：Valaxy `1.7.1`（peer `>=1.0.0-rc.11 <2`）、Vue `^3.5.41`、Vue Router `^5.0.3`

## 仓库结构

```text
theme/     可发布的主题包（npm: valaxy-theme-pure）
demo/      本地开发预览站点（以 workspace 方式消费主题）
scripts/   主题初始化脚本
tests/     单元测试
artifacts/ 历史版本打包产物（不随仓库发布）
```

主题文档已迁移至独立文档站 [docs.byx2020.com/pure/](https://docs.byx2020.com/pure/)，由 [EdgeDocs](https://github.com/byx2020/EdgeDocs) 仓库维护；本仓库不再内置文档站。

## 本地开发

```bash
pnpm install
pnpm dev             # 启动 demo 预览（http://localhost:4859）
pnpm lint            # ESLint（含 Vue 与文档格式）
pnpm test            # 单元测试
pnpm typecheck       # vue-tsc --noEmit --skipLibCheck
pnpm build           # 构建 demo（SSG）
pnpm pack:theme      # 打包到 artifacts/valaxy-theme-pure-<version>.tgz
```

带独立输出目录的构建验证：

```bash
pnpm --dir demo exec valaxy build --ssg --output dist-verify-<n>
```

完整的开发规范、目录说明与检查流程见[开发与发布](https://docs.byx2020.com/pure/guide/development)。

## 发布流程

1. 更新 `theme/package.json` 的版本号。
2. 运行 `pnpm lint && pnpm test && pnpm typecheck && pnpm build`。
3. 执行 `pnpm pack:theme` 生成 `artifacts/valaxy-theme-pure-<version>.tgz`。
4. 使用简体中文提交信息提交并推送仓库。
5. 发布到 npm：

   ```bash
   npm publish ./artifacts/valaxy-theme-pure-<version>.tgz \
     --registry=https://registry.npmjs.org \
     --access public
   ```

6. 使用方站点升级 `valaxy-theme-pure` 依赖并重新构建验证。

## 许可与致谢

[MIT](./LICENSE)。视觉与交互参考 [astro-theme-pure](https://github.com/cworld1/astro-theme-pure)；本仓库为独立维护的 Pure 主题，随 [Valaxy](https://valaxy.site) 版本更新适配，框架文档见 [Valaxy 文档](https://valaxy.site)。
