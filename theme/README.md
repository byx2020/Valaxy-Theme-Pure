# Valaxy Theme Pure

Valaxy 1.7.1 主题，复刻 [astro-theme-pure](https://github.com/cworld1/astro-theme-pure) / [www.byx2020.com](https://www.byx2020.com/) 的视觉风格（紫色主题色、系统字体栈、极简单栏 + 文章右侧目录）。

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
| `layouts/post.vue` + `ValaxyMain.vue`                          | 文章页：封面（`heroImage`）、元信息、标题、摘要、右侧目录、移动端目录抽屉、正文、版权框（复制链接/二维码/分享）、上下篇、评论区             |
| `layouts/default.vue`、`layouts/posts.vue`、`layouts/home.vue` | 壳子布局                                                                                                                                    |

## 主题配置

类型见 `types/index.d.ts`：

- `colors.primary`：主题色（默认 `#9200D1`）
- `nav`：导航项 `{ text, link }[]`
- `footer`：`since`、`powered`、`social`、`beian`（`powered` 文案为「基于 Valaxy & Pure 构建」）
- `home`：`avatar`、`author`、`socials`、`quote`、`about`、`projects`、`posts`
- `outline`：继承 Valaxy 默认主题配置

### 首页社交图标

`home.socials` 的每项支持 `{ name, link, icon, color?, darkColor?, scale? }`。`icon` 既可以是 Iconify 类名（如 `i-ri-github-line`），也可以使用主题内置自绘图标 `custom:<name>`：`email`、`tieba`、`xiaohongshu`、`bilibili`、`netease`、`steam`、`qq-group`。`darkColor` 可在暗色模式下覆盖图标颜色（例如深色 Steam 图标在暗色背景改用浅色）。

不同来源图标的画布留白与墨迹高度不同，可用 `scale`（基于 `1` 的等比视觉缩放，不改变布局盒尺寸）统一视觉高度：

```ts
const home = {
  socials: [
    { name: '邮箱', link: 'mailto:hi@example.com', icon: 'custom:email', color: '#0078D4', scale: 1.0125 },
    { name: '百度贴吧', link: 'https://tieba.baidu.com/', icon: 'custom:tieba', color: '#306EFF', scale: 0.8416 },
    { name: '小红书', link: 'https://www.xiaohongshu.com/', icon: 'custom:xiaohongshu', color: '#FF2442', scale: 0.9474 },
    { name: 'GitHub', link: 'https://github.com/byx2020', icon: 'i-ri-github-line', color: '#181717' },
  ],
}
```

`custom:xiaohongshu` 使用裁切后的宽字标 `viewBox`（`1.68 6.88 20.64 10.24`），会按原比例自动撑宽；其余图标按方形画布显示。以上缩放系数源自旧站 `www.byx2020.com` 的视觉基准。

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

## Markdown 与阅读体验

### 阅读时长

主题通过 Valaxy `statistics` 钩子（`theme/node/statistics.ts`）按旧站 Astro Pure 口径计算阅读时长：去除 Markdown 语法后，CJK 字符按字计数、其余按空白分词计数，按 200 词/分钟向上取整。显式写在 frontmatter 的 `readingTime` / `wordCount` 仍优先保留；站点 `statistics.readTime.speed` 对主题页面不再生效。`statistics.enable` 需为 `true`。

### 移动端目录抽屉

- 文章页与自定义页面（如关于、友链）在窄屏（`<768px`）滚动超过 300px 后显示右下角目录按钮，打开右侧抽屉展示目录。
- 支持遮罩点击、Esc、关闭按钮、点击目录项后关闭与平滑滚动、打开时锁定页面滚动、路由切换与窗口放大到桌面断点时自动关闭。
- 文章页由 `ValaxyMain.vue` 自动接入；`.vue` 页面可复用 `PureTOCDrawer`：

```vue
<PureTOCDrawer :enabled="headings.length > 0">
  <template #default="{ close }">
    <ul class="doc-toc-list">
      <li v-for="item in headings" :key="item.id">
        <a :href="`#${item.id}`" @click="close">{{ item.text }}</a>
      </li>
    </ul>
  </template>
</PureTOCDrawer>
```

### 外链箭头

站点 `valaxy.config.ts` 为正文外链追加类名，主题 `styles/markdown.scss` 输出 ` ↗`（不可选中）：

```ts
export default defineValaxyConfig({
  markdown: {
    externalLinks: { class: 'pure-external-link' },
  },
})
```

### 长代码块折叠

站点 `site.config.ts` 设置 `codeHeightLimit`（px）启用 Valaxy 内置 `useCollapseCode`；主题将折叠阈值按约 15 行设置、折叠高度对齐旧站 `15rem`：

```ts
export default defineSiteConfig({
  codeHeightLimit: 384,
})
```

超过阈值的长代码块会添加 `.folded` 并显示展开按钮，点击后完整展开；短代码块不受影响。

### 旧站风格排版细节

`theme/styles/markdown.scss` 在 Valaxy 原生基础上对齐旧站：

- 图片无阴影；引用块 2px 边框 + 圆角 + 底部投影 + 大引号装饰
- 表格 2px 网格边框、无表头底色与行 hover；行内代码 `pre-wrap` 换行与旧站内边距/圆角
- 列表标记淡化、标题 `scroll-margin-top: 6rem`、标题无下边框
- 外链 `↗`、长代码块折叠样式

### 交互式 Vue 演示（Valaxy 1.7.0）

站点在 `components/` 中放置 Vue 组件（如 `DemoCounter.vue`）后，可在 Markdown 中用 `demo` 代码块嵌入完整源码预览、重置与源码折叠：

````md
```demo
DemoCounter
```
````

Valaxy 会生成 `ValaxyDemo` 容器（`.va-demo`）；主题按 Pure 的卡片、边框与主题色变量补充了容器外观，亮/暗色自动适配。`demo` 代码块内容不会进入摘要、Feed 与搜索索引；组件名需为已注册的 PascalCase 名称。

### 国际化与本地化（Valaxy 1.7.0）

- **CSS i18n**：Valaxy 1.x 默认启用 `features.cssI18n`（`::: zh-CN` / `::: en` 容器块）。文章目录通过核心 `useOutline()` 获取标题，1.7.0 起会自动按当前语言过滤其他语言容器内的标题。单语站点可在 `valaxy.config.ts` 设置 `features: { cssI18n: false }` 跳过单页 CSS 国际化。
- **本地化标题**：frontmatter 的 `title` 支持对象形式（如 `title: { zh-CN: '标题', en: 'Title' }`），文章标题、列表卡片、版权分享文案以及页面标题/分享图 alt 均通过 Valaxy `useLocaleTitle` 按当前 locale 解析。
- **语言校验**：`?lang=` 查询参数由核心校验是否属于 `siteConfig.lang`、`siteConfig.languages`、`cssI18n.languages` 或主题 locales；文件夹/标签等文案仍沿用 Valaxy 的 `locales` 约定。

## 开发与验证

```bash
pnpm install
pnpm dev                 # demo 开发服务器
pnpm lint
pnpm test
pnpm typecheck           # vue-tsc --noEmit --skipLibCheck（docs 占位站由独立构建验证）
pnpm --dir demo exec valaxy check --changed --vue --json
pnpm --dir demo exec valaxy build --ssg --output dist-verify-<n>
pnpm --dir docs exec valaxy build --ssg --output dist-verify-<n>
pnpm pack:theme          # 输出 artifacts/valaxy-theme-pure-<version>.tgz
```

> Valaxy 1.7.0 已消除 1.6.x 的两条上游 `TS2578` 类型噪声，仓库不再维护自定义类型检查过滤脚本；`docs/` 占位站使用 Press 1.7.0，其可选评论组件/深层类型导入会在根 `vue-tsc` 中产生上游 `TS2307`，因此在根 `tsconfig.json` 中排除 `docs/**`，由 `docs` 的独立 SSG 构建验证。

## 兼容性与限制

- Valaxy `1.7.1` 为开发基线（peer `>=1.0.0-rc.11 <2`）、Vue `^3.5.46`、Vue Router `^5.6.0`、`@waline/client` `^3.18.0`。
- 1.7.1 起 Feeds 与 LLMS 对无时区日期按站点 `timezone` 解析并按站点日历日输出；Pure 主题的日期展示沿用站点 `timezone`（未配置时回退 `Asia/Shanghai`）。
- 图片暂未做响应式尺寸/WebP 优化（沿用旧站源文件）；Valaxy 无 `astro:assets`。
- 目录高亮与移动端抽屉依赖 `useOutline()` 与客户端挂载后生成；SSR HTML 先输出正文与标题。
- `docs/` 为后续 `docs.byx2020.com` 的 press 文档素材，不随主题发布。

MIT. See LICENSE.
