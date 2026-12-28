# Theme workspace

本仓库是 `valaxy-theme-pure` 主题的工作区：`theme/` 为可发布 npm 包，`demo/` 为本地预览站点。主题文档已迁移至 [docs.byx2020.com/pure/](https://docs.byx2020.com/pure/)（由 [EdgeDocs](https://github.com/byx2020/EdgeDocs) 仓库维护），本仓库不再内置文档站。

## 约定

- 使用 pnpm 10.34.4（与 `packageManager` 一致）与 Vue 3 `<script setup lang="ts">`。
- 许可：项目整体对外按 Apache License 2.0 单一许可分发，交付物须随附 `LICENSE`、`NOTICE` 与 `THIRD-PARTY-NOTICES.md`；新增贡献按 Apache-2.0 约定，引用第三方代码或素材须登记到 `THIRD-PARTY-NOTICES.md`，不得删除上游及主题模板归属声明。
- 所有仓库的 commit message 统一使用简体中文（不使用英文 conventional commit 前缀）。
- 不修改 Valaxy 核心；需要扩展时使用主题组件、composables、styles、node 钩子或站点配置。
- 当前开发基线为 Valaxy 1.7.1：目录使用核心 `useOutline`（自动按 CSS i18n 语言过滤标题），本地化标题使用 `useLocaleTitle`，组件自动导入由内置 `valaxy:components` 插件处理；阅读时长与字数直接使用 Valaxy 原生 `statistics` 能力，不再维护自定义统计钩子。
- 保持 `ValaxyMain` → `ValaxyMd` 渲染契约与 RouterView / slot 布局流；SSR 阶段不要直接引用 `window` / `document`（事件监听放在 `onMounted` 中，或使用 VueUse）。
- 主题保持可复用：站点身份、导航、首页内容与自定义页面放在使用方站点仓库。
- 图片暂不做响应式优化；视觉风格移植自上游模板 `astro-theme-pure`（https://github.com/cworld1/astro-theme-pure），线上示例为 `www.byx2020.com`。

## 结构

- `theme/components/`：`Pure*` 组件（Header / Footer / Home / PostHeader / PostPreview / TOC / TOCDrawer / ValaxyMain 等）
- `theme/composables/`：`useThemeConfig`、`usePageMeta`（`usePageTitle` / `usePostShareImage`）
- `theme/node/`：默认主题配置与 Vite 插件
- `theme/styles/`：设计变量、布局与 Markdown 覆盖（Pure 风格）
- `theme/layouts/` 与 `theme/pages/`：布局与页面路由
- `theme/types/index.d.ts`：主题配置类型；`theme/README.md`：npm 包使用说明
- `demo/`：本地开发预览站点（配置中的文档与友链均指向正式站点）

## 检查与发布

```bash
pnpm lint
pnpm test
pnpm typecheck
pnpm --dir demo exec valaxy check --changed --vue --json
pnpm --dir demo exec valaxy build --ssg --output dist-verify-<n>
pnpm pack:theme   # artifacts/valaxy-theme-pure-<version>.tgz
```

发布前先更新 `theme/package.json` 版本、README 与类型说明；发布通过 GitHub Actions 的 Release 工作流完成（npm Trusted Publishing / OIDC：`release.yml` 需要 `id-token: write`，工作流内将 npm CLI 升级到满足 ≥11.5.1 的版本，发布无需 `NPM_TOKEN` 或 2FA 动态码），推送 `v*` 标签或手动触发 `workflow_dispatch` 均可；`changelogithub` 仅在推送标签时执行。本地 tarball 仅用于发版前验证，发布后站点升级依赖并推送触发部署。文档更新请提交到 [EdgeDocs](https://github.com/byx2020/EdgeDocs) 仓库并在 `docs.byx2020.com/pure/` 发布。
