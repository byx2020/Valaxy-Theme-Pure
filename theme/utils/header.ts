/** 顶栏吸顶背景与移动端展开菜单的默认半透明背景不透明度 */
export const PURE_DEFAULT_HEADER_BACKGROUND_OPACITY = 0.5

/**
 * 解析顶栏与移动端展开菜单共用的背景不透明度。
 * 仅接受 0–1 之间的有限数值；未配置或数值无效时回退默认 0.5。
 */
export function resolvePureHeaderBackgroundOpacity(value: unknown): number {
  if (typeof value !== 'number' || !Number.isFinite(value))
    return PURE_DEFAULT_HEADER_BACKGROUND_OPACITY
  if (value < 0 || value > 1)
    return PURE_DEFAULT_HEADER_BACKGROUND_OPACITY
  return value
}
