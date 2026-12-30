/** 首页区块标题列默认宽度（px），对应标题文案与右侧内容之间的留白 */
export const PURE_DEFAULT_SECTION_TITLE_WIDTH = 80

/** 首页区块标题列允许的最大宽度（px） */
export const PURE_MAX_SECTION_TITLE_WIDTH = 320

/** 桌面端需要拆为两行显示的标题后缀 */
export const PURE_SECTION_LIST_SUFFIX = '列表'

export interface PureSectionTitleParts {
  /** 标题主体（桌面端第一行） */
  base: string
  /** 可折行后缀（桌面端第二行，如「列表」） */
  suffix: string
}

/**
 * 解析首页区块标题列宽度。
 * 仅接受 0–320 之间的有限数值；未配置或无效时回退默认 80。
 */
export function resolvePureSectionTitleWidth(value: unknown): number {
  if (typeof value !== 'number' || !Number.isFinite(value))
    return PURE_DEFAULT_SECTION_TITLE_WIDTH
  if (value < 0 || value > PURE_MAX_SECTION_TITLE_WIDTH)
    return PURE_DEFAULT_SECTION_TITLE_WIDTH
  return value
}

/**
 * 拆分以「列表」结尾的标题，便于桌面端把「列表」折到第二行、
 * 移动端仍保持一行完整文案。
 */
export function splitPureSectionTitle(title: string): PureSectionTitleParts {
  if (title.length > PURE_SECTION_LIST_SUFFIX.length && title.endsWith(PURE_SECTION_LIST_SUFFIX)) {
    return {
      base: title.slice(0, -PURE_SECTION_LIST_SUFFIX.length),
      suffix: PURE_SECTION_LIST_SUFFIX,
    }
  }
  return { base: title, suffix: '' }
}
