# Valaxy Theme Pure

Valaxy 1.6.4 主题，复刻 [astro-theme-pure](https://github.com/cworld1/astro-theme-pure) / [www.byx2020.com](https://www.byx2020.com/) 的视觉风格（紫色主题色、系统字体栈、极简单栏 + 文章右侧目录）。

## 安装与消费

```bash
pnpm add valaxy-theme-pure valaxy
```

在站点 `valaxy.config.ts` 中：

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

站点身份、导航、首页内容（`themeConfig.home`）、文章与自定义页面均放在使用方站点仓库；主题保持可复用。

## 页面与布局

| 路由/布局                                                      | 说明                                                                                                                                        |
| -------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `pages/index.vue`（`home`）                                    | 首页：头像、作者、品牌色社交图标栏、随机语录、关于、主要项目卡片、最近 9 篇（仅首页按 `hideOnPageTypes: home` 与原生 `hide: 'index'` 过滤） |
| `pages/posts/index.vue`、`pages/posts/[page].vue`              | 文章列表与分页；支持 `/posts` 与 `/posts/2`（需站点在 `vite.config.ts` 的 `ssgOptions.includedRoutes` 注入分页路由）                        |
| `pages/archives/index.vue`                                     | 按年份分组的归档                                                                                                                            |
| `pages/tags/index.vue`、`pages/tags/[tag].vue`                 | 标签云与标签文章列表（SSG 需注入各标签路由）                                                                                                |
| `pages/search/index.vue`                                       | 基于 Valaxy `useFuseSearch` 的全文搜索（标题/摘要/标签/正文，需站点启用 `fuse` provider）                                                   |
| `pages/404.md` + `layouts/404.vue`                             | 404 页面                                                                                                                                    |
| `layouts/post.vue` + `ValaxyMain.vue`                          | 文章页：封面（`heroImage`）、元信息、标题、摘要、右侧/移动端目录、正文、版权框（复制链接/二维码/分享）、上下篇、评论区                      |
| `layouts/default.vue`、`layouts/posts.vue`、`layouts/home.vue` | 壳子布局                                                                                                                                    |

## 主题配置

类型见 `types/index.d.ts`：

- `colors.primary`：主题色（默认 `#9200D1`）
- `nav`：导航项 `{ text, link }[]`
- `footer`：`since`、`powered`、`social`、`beian`
- `home`：`avatar`、`author`、`socials`、`quote`、`about`、`projects`、`posts`
- `outline`：继承 Valaxy 默认主题配置

## 文章 frontmatter 扩展

沿用 Valaxy 原生字段（`date`、`updated`、`tags`、`hide: 'index' | true`、`draft`、`top` 等），并额外支持：

```yaml
language: 中文
heroImage: {src: image/xxx.webp, color: '#B4C6DA'}
# 页面级隐藏：当前仅 `home` 生效（不出现在首页文章列表，其余页面正常显示）
# 支持单个值或数组，后续可扩展 posts/archives/tags 等页面类型
hideOnPageTypes: home
```

`heroImage.src` 相对文章目录解析；构建时封面需同时存在于站点 `public/images/covers/<slug>.webp`（站点迁移脚本会自动复制），主题会优先匹配 glob，未命中时回退该公共路径。

`hideOnPageTypes` 为 pure 主题自定义 frontmatter 字段，只影响主题渲染的页面列表（当前仅 `home`），不会改变 Valaxy 核心生成的搜索索引、Feed、llms 与 sitemap；原生 `hide` 的既有语义保持不变。其他页面类型仅预留类型与过滤接口（`PurePageType`、`isPostHiddenOnPage`），尚未接入具体过滤逻辑。

## SEO 与元数据

标题、描述、canonical、Open Graph、Twitter Card 由 Valaxy 核心 `useValaxyApp` / `usePageSeo` / `useValaxyHead` 统一生成，主题不重复接管；主题仅补充页面级标题、封面分享图映射与主题色元数据。

- **页面标题**：主题页面已内置标题（主页、文章、归档、标签、搜索等）；站点自定义 `.vue` 页面可调用 `usePageTitle`：

```ts
import { usePageTitle } from 'valaxy-theme-pure/client'

usePageTitle('关于')
```

优先级：`frontmatter.title`（若存在）> 传入标题 > 站点 `title`。仅写入 `title`、`og:title`、`twitter:title`，不修改 description、canonical 与 robots。

- **文章分享图**：frontmatter 显式提供 `ogImage`、`image`、`cover`、`firstImage` 时完全交给核心；否则存在 `heroImage` 时自动以解析后的封面作为 `og:image` / `twitter:image`；两者均无时回退站点默认图。推荐站点配置：

```ts
import { defineSiteConfig } from 'valaxy'

export default defineSiteConfig({
  seo: {
    ogImage: '/images/social-card.png',
  },
})
```

```ts
import { defineValaxyConfig } from 'valaxy'

export default defineValaxyConfig({
  // 关闭自动从正文提取首图，避免正文配图或异常值覆盖分享图
  features: {
    extractFirstImage: false,
  },
})
```

- **主题色元数据**：`theme/App.vue` 输出 `theme-color` 与 `msapplication-TileColor`，取静态 `themeConfig.colors.primary`，避免暗色模式造成水合差异。

## 搜索（Fuse）

搜索页读取 Valaxy 原生 `fuse` provider 生成的索引，展示文章标题、摘要与标签，支持防抖检索、加载失败重试，以及 `↑`/`↓`/`Enter`/`Esc` 键盘操作。

站点 `site.config.ts` 需启用 `fuse` 并限定索引范围：

```ts
import { defineSiteConfig } from 'valaxy'

export default defineSiteConfig({
  search: {
    enable: true,
    provider: 'fuse',
  },
  fuse: {
    // 默认 pages/**/*.md 会把条款页等也收进来，仅索引文章
    pattern: 'pages/posts/**/*.md',
    options: {
      // 生成器以 includes('content') 判断是否写入正文，必须保留纯字符串 'content'
      keys: ['title', 'tags', 'excerpt', 'content'],
      threshold: 0.35,
      ignoreLocation: true,
    },
  },
})
```

- `pnpm build` 会自动执行 `valaxy fuse`，把 `valaxy-fuse-list.json` 写入 `public/` 与 `dist/`；静态托管直接可见。
- 本地 `pnpm dev` 不会触发 fuse 构建钩子，新增或修改文章后需先执行 `pnpm exec valaxy fuse` 更新索引。
- 沿用 Valaxy 语义：`hide` 为真的文章不会进入索引；`hideOnPageTypes` 不影响搜索。`search: false` 对 fuse 生成器不生效，需要排除时请调整 `fuse.pattern` 或使用 `hide`。

## 评论（Waline）

主题内置 `PureComment.vue`，懒加载 `valaxy-addon-waline` 的 `WalineClient`：

```bash
pnpm add valaxy-addon-waline
```

```ts
import { addonWaline } from 'valaxy-addon-waline'

export default defineValaxyConfig({
  addons: [
    addonWaline({
      serverURL: 'https://waline.example.com/',
      emoji: ['qq', 'tieba', 'bmoji', 'weibo'],
      reaction: ['/icons/heart-item.svg'],
    }),
  ],
})
```

站点 `siteConfig.comment.enable = true` 时开启，`comment.lazy` 控制进入视口后懒加载。评论 path 使用 addon 默认 `route.path.replace(/\/$/, '') || '/'`（与旧站无尾斜杠规则一致）。

## 开发与验证

```bash
pnpm install
pnpm dev                 # demo 开发服务器
pnpm lint
pnpm test
pnpm typecheck
pnpm --dir demo exec valaxy build --ssg --output dist-verify-<n>
pnpm pack:theme          # 输出 artifacts/valaxy-theme-pure-0.1.0.tgz
```

> Valaxy 1.6.4 自带的 `client/config.ts` 在 TS 下会报两条上游 `TS2578`（`@ts-expect-error` 未使用），`scripts/typecheck.mjs` 仅过滤这两条已知诊断，其余类型错误照常失败。

## 兼容性与限制

- Valaxy `1.6.4`（peer `>=1.0.0-rc.11 <2`）、Vue `^3.5.46`、Vue Router `^5.6.0`。
- 图片暂未做响应式尺寸/WebP 优化（沿用旧站源文件）；Valaxy 无 `astro:assets`。
- 目录高亮依赖 `useOutline()`，由客户端挂载后生成。
- `docs/` 为后续 `docs.byx2020.com` 的 press 文档素材，不随主题发布。

MIT. See LICENSE.
