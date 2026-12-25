import { getPureSsgIncludedRoutes } from './node/ssg'

/**
 * 主题默认 Vite 配置（Valaxy 会按「主题 → 站点 → valaxy.config.ts 的 vite」顺序合并）。
 * `includedRoutes` 由主题 `valaxy.config.ts` 根据主题/站点配置生成并暂存在共享状态中；
 * 站点在 `vite.config.ts` 中声明 `ssgOptions.includedRoutes` 即可覆盖主题默认路由。
 */
const includedRoutes = getPureSsgIncludedRoutes()

export default includedRoutes
  ? {
      ssgOptions: {
        includedRoutes,
      },
    }
  : {}
