import { defineConfig } from 'vite'

/**
 * Vite 配置（可选）。
 * 主题默认注入 SSG 分页路由与标签路由，通常无需在此手写 `ssgOptions`；
 * 在此声明的 `ssgOptions.includedRoutes` 会覆盖主题默认值（追加路由优先用 `theme.config.ts` 的 `ssg.extraRoutes`）。
 * 需要额外 Vite 插件或自定义构建行为时在此配置，详见主题文档「主题配置」。
 */
export default defineConfig({})
