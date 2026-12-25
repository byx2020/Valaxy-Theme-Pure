export interface PureSsgRouteMeta {
  frontmatter?: {
    tags?: unknown
  }
  [key: string]: unknown
}

export interface PureSsgRouteRecord {
  path?: string
  meta?: PureSsgRouteMeta
  children?: PureSsgRouteRecord[]
}

export type PureIncludedRoutes = (routes: string[], routeRecords?: PureSsgRouteRecord[]) => string[]

export interface PureSsgRoutesOptions {
  /** 每页文章数，取 `siteConfig.pageSize`（Valaxy 默认 `7`） */
  pageSize?: number
  /** 额外注入的路由 */
  extraRoutes?: string[]
}

interface PureRouteEntry {
  path: string
  meta?: PureSsgRouteMeta
}

const DEFAULT_PAGE_SIZE = 7
const PURE_SSG_STATE_KEY = '__valaxyThemePureSsgIncludedRoutes__'

interface PureSsgRuntimeState {
  includedRoutes?: PureIncludedRoutes
}

function getPureSsgRuntimeState(): PureSsgRuntimeState {
  const holder = globalThis as Record<string, unknown>
  let state = holder[PURE_SSG_STATE_KEY] as PureSsgRuntimeState | undefined
  if (!state) {
    state = {}
    holder[PURE_SSG_STATE_KEY] = state
  }
  return state
}

/**
 * 记录当前主题解析出的默认 SSG 路由注入函数，供主题根 `vite.config.ts` 读取。
 * 主题根 Vite 配置先于站点 `vite.config.ts` 合并，因此站点的
 * `ssgOptions.includedRoutes`（`vite.config.ts` 或 `valaxy.config.ts` 的 `vite`）可以覆盖该默认值。
 */
export function setPureSsgIncludedRoutes(includedRoutes?: PureIncludedRoutes) {
  const state = getPureSsgRuntimeState()
  if (includedRoutes)
    state.includedRoutes = includedRoutes
  else
    delete state.includedRoutes
}

export function getPureSsgIncludedRoutes() {
  return getPureSsgRuntimeState().includedRoutes
}

function normalizeRoutePath(path: string) {
  return path.length > 1 ? path.replace(/\/+$/, '') : path
}

function isStaticRoute(path: string) {
  return !path.includes(':') && !path.includes('*')
}

function isPostDetailRoute(path: string) {
  return isStaticRoute(path) && /^\/posts\/[^/]+$/.test(path) && !/^\/posts\/\d+$/.test(path)
}

function normalizeTags(input: unknown): string[] {
  const values = Array.isArray(input) ? input : input == null ? [] : [input]
  return values
    .filter((tag): tag is string | number => typeof tag === 'string' || typeof tag === 'number')
    .map(tag => String(tag))
}

/**
 * 标签作为单个路由段写入静态文件；含路径分隔符或 `.` / `..` 的标签会破坏单段路由，
 * 甚至造成 SSG 输出路径穿越，因此不生成静态页面。
 */
function isSafeTagSegment(tag: string) {
  return Boolean(tag.trim())
    && !tag.includes('/')
    && !tag.includes('\\')
    && !tag.includes('\0')
    && tag !== '.'
    && tag !== '..'
}

function compareTags(a: string, b: string) {
  if (a < b)
    return -1
  if (a > b)
    return 1
  return 0
}

function getTagRoute(tag: string) {
  return `/tags/${encodeURIComponent(tag)}`
}

function collectRouteEntries(routeRecords: PureSsgRouteRecord[], prefix = '', entries: PureRouteEntry[] = []) {
  const base = prefix.replace(/\/+$/, '')
  for (const route of routeRecords) {
    let currentPath: string | undefined
    if (route.path != null) {
      currentPath = base && !route.path.startsWith('/')
        ? `${base}${route.path ? `/${route.path}` : ''}`
        : route.path
      entries.push({ path: currentPath, meta: route.meta })
    }
    if (Array.isArray(route.children))
      collectRouteEntries(route.children, currentPath ?? base, entries)
  }
  return entries
}

/**
 * 从 SSG 路由记录（Valaxy 已按发布策略过滤草稿、解析 frontmatter）中收集文章标签。
 * 无需同步扫描 Markdown 文件，也能与 Valaxy 的标签规范化结果保持一致。
 */
function collectPostRoutes(routeRecords?: PureSsgRouteRecord[]) {
  const postPaths = new Set<string>()
  const tags = new Set<string>()
  if (!routeRecords)
    return { postPaths, tags: [] as string[] }

  for (const entry of collectRouteEntries(routeRecords)) {
    const routePath = normalizeRoutePath(entry.path)
    if (!isPostDetailRoute(routePath))
      continue
    postPaths.add(routePath)
    for (const tag of normalizeTags(entry.meta?.frontmatter?.tags)) {
      if (isSafeTagSegment(tag))
        tags.add(tag)
    }
  }

  return { postPaths, tags: [...tags].sort(compareTags) }
}

/**
 * 生成 Pure 主题默认的 SSG 路由清单（延迟到 SSG 构建调用时计算）：
 * - 保留所有静态路由
 * - 按 `siteConfig.pageSize` 注入分页路由 `/posts/<page>`
 * - 按文章路由元数据中的 `tags` 注入编码后的标签路由 `/tags/<tag>`
 * - 追加 `extraRoutes` 并去重
 */
export function createPureIncludedRoutes(options: PureSsgRoutesOptions = {}): PureIncludedRoutes {
  const pageSize = Math.max(1, options.pageSize || DEFAULT_PAGE_SIZE)
  const extraRoutes = options.extraRoutes || []

  return (routes, routeRecords) => {
    const result = routes.filter(isStaticRoute)
    const { postPaths, tags } = collectPostRoutes(routeRecords)
    const postCount = routeRecords
      ? postPaths.size
      : result.filter(route => isPostDetailRoute(normalizeRoutePath(route))).length
    const totalPages = Math.max(1, Math.ceil(postCount / pageSize))
    for (let page = 2; page <= totalPages; page++)
      result.push(`/posts/${page}`)
    for (const tag of tags)
      result.push(getTagRoute(tag))
    for (const route of extraRoutes) {
      if (route)
        result.push(route)
    }
    return [...new Set(result)]
  }
}
