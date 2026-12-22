# valaxy-theme-pure

[Valaxy](https://valaxy.site) 1.7.1 主题，复刻 [astro-theme-pure](https://github.com/cworld1/astro-theme-pure) / [www.byx2020.com](https://www.byx2020.com/) 的视觉与阅读体验：紫色主题色、系统字体栈、极简单栏 + 文章右侧目录、移动端目录抽屉、旧站风格的 Markdown 排版与阅读时长。

完整配置、frontmatter 扩展、搜索、SEO、评论与验证说明见 [`theme/README.md`](./theme/README.md)。

## 安装与使用

```bash
pnpm add valaxy-theme-pure valaxy
```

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

## 主要特性

- **页面**：首页（`themeConfig.home` 配置驱动，支持自绘社交图标 `custom:*` 与视觉缩放 `scale`）、文章列表与分页、按年归档、标签云与标签文章、Fuse 全文搜索、404、关于/友链/条款页面模式
- **文章**：`heroImage` 封面、日期/更新日期/阅读时长/语言/标签元信息、右侧粘性目录、移动端目录抽屉、版权框（复制链接/二维码/微博/X/Bluesky）、上下篇、Waline 评论
- **Markdown**：Valaxy 原生 Shiki 双主题 / KaTeX / 代码复制 / medium-zoom / 交互式 Vue 演示容器（`demo` 代码块），叠加旧站风格引用块、2px 网格表格、行内代码换行、图片无阴影、外链 `↗`、长代码块折叠
- **国际化**：支持 CSS i18n（`::: zh-CN` / `::: en`），目录随当前语言过滤；文章标题、列表与分享文案使用 Valaxy `useLocaleTitle` 解析本地化标题
- **SEO 与分享**：沿用 Valaxy 核心 title / description / canonical / Open Graph / Twitter Card，主题补充 `.vue` 页面标题、`heroImage` 分享图映射、`theme-color` 元数据
- **平台特性**：`hideOnPageTypes` 仅首页隐藏文章；旧站 Astro Pure 口径阅读时长；亮/暗色与移动端适配

### 可选站点配置

在站点 `site.config.ts` / `valaxy.config.ts` 中按需启用：

```ts
// site.config.ts：默认分享图、长代码块折叠（约 15 行）
export default defineSiteConfig({
  seo: { ogImage: '/images/social-card.png' },
  codeHeightLimit: 384,
})

// valaxy.config.ts：正文外链追加主题样式箭头、关闭正文首图自动提取
export default defineValaxyConfig({
  markdown: { externalLinks: { class: 'pure-external-link' } },
  features: { extractFirstImage: false },
})
```

## 仓库结构

```text
theme/    可发布主题包（npm: valaxy-theme-pure）
demo/     本地开发预览站点（以 workspace 方式消费主题）
docs/     后续文档站占位素材（暂未迁移，不随主题发布）
scripts/  初始化与类型检查脚本
tests/    单元测试
```

## 开发与检查

```bash
pnpm install
pnpm dev            # 运行 demo 预览
pnpm lint           # ESLint（含 Vue / 格式）
pnpm test           # 单元测试
pnpm typecheck      # vue-tsc --noEmit --skipLibCheck（docs 占位站由独立构建验证）
pnpm pack:theme     # 打包到 artifacts/valaxy-theme-pure-<version>.tgz
```

发布流程：修改 `theme/package.json` 版本 → `pnpm lint && pnpm test && pnpm typecheck` → `pnpm pack:theme` → 提交并推送（提交信息使用简体中文）→ `npm publish ./artifacts/valaxy-theme-pure-<version>.tgz --registry=https://registry.npmjs.org` → 使用方站点升级依赖并验证。

## 许可与致谢

MIT。视觉与交互参考 [astro-theme-pure](https://github.com/cworld1/astro-theme-pure)；本仓库为独立维护的 Pure 主题，随 [Valaxy](https://valaxy.site) 版本更新适配，框架文档见 [Valaxy](https://valaxy.site)。
