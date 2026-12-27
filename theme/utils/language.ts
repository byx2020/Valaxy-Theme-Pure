/**
 * 文章语言标识与用户浏览器语言的归一化、匹配工具。
 * 语言标识既支持常见显示名（中文 / English / 日本語 …），也支持 BCP 47 代码（zh-CN / en-US / ja …）；
 * 匹配时统一归一化为 ISO 639-1 基础语言代码（如 zh-CN、zh-TW、繁體中文均视为 zh）。
 */

/** 常见语言显示名 / 别名 → 基础语言代码（键均为小写） */
const PURE_LANGUAGE_ALIASES: Record<string, string> = {
  '中文': 'zh',
  '汉语': 'zh',
  '简体中文': 'zh',
  '繁體中文': 'zh',
  '繁体中文': 'zh',
  'chinese': 'zh',
  'english': 'en',
  '英文': 'en',
  '英语': 'en',
  '日本語': 'ja',
  '日文': 'ja',
  '日语': 'ja',
  'japanese': 'ja',
  '한국어': 'ko',
  '韩语': 'ko',
  'korean': 'ko',
  'français': 'fr',
  'french': 'fr',
  'deutsch': 'de',
  'german': 'de',
  'español': 'es',
  'spanish': 'es',
  'русский': 'ru',
  'russian': 'ru',
  'português': 'pt',
  'portuguese': 'pt',
  'italiano': 'it',
  'italian': 'it',
  'tiếng việt': 'vi',
  'vietnamese': 'vi',
  'العربية': 'ar',
  'arabic': 'ar',
  'ไทย': 'th',
  'thai': 'th',
  'bahasa indonesia': 'id',
  'indonesian': 'id',
  'türkçe': 'tr',
  'turkish': 'tr',
  'nederlands': 'nl',
  'dutch': 'nl',
  'polski': 'pl',
  'polish': 'pl',
  'svenska': 'sv',
  'swedish': 'sv',
  'українська': 'uk',
  'ukrainian': 'uk',
  'हिन्दी': 'hi',
  'hindi': 'hi',
}

/** 站点语言代码 → 对外展示的语言名（用于文章未设置 language 时的主题语言兜底） */
const PURE_LANGUAGE_LABELS: Record<string, string> = {
  'zh': '中文',
  'zh-cn': '中文',
  'zh-hans': '中文',
  'zh-sg': '中文',
  'zh-tw': '繁體中文',
  'zh-hk': '繁體中文',
  'zh-mo': '繁體中文',
  'zh-hant': '繁體中文',
  'en': 'English',
  'en-us': 'English',
  'en-gb': 'English',
  'ja': '日本語',
  'ko': '한국어',
  'fr': 'Français',
  'de': 'Deutsch',
  'es': 'Español',
  'ru': 'Русский',
  'pt': 'Português',
  'it': 'Italiano',
  'vi': 'Tiếng Việt',
  'ar': 'العربية',
  'th': 'ไทย',
  'id': 'Bahasa Indonesia',
  'tr': 'Türkçe',
  'nl': 'Nederlands',
  'pl': 'Polski',
  'sv': 'Svenska',
  'uk': 'Українська',
  'hi': 'हिन्दी',
}

/**
 * 将任意语言写法归一化为可比较的基础语言代码：
 * 先查显示名 / 别名表，再取 BCP 47 代码的基础语言子标签（zh-CN → zh，en_US → en）。
 */
export function normalizePureLanguageTag(value?: string): string {
  if (typeof value !== 'string')
    return ''
  const raw = value.trim().toLowerCase().replace(/_/g, '-')
  if (!raw)
    return ''
  if (PURE_LANGUAGE_ALIASES[raw])
    return PURE_LANGUAGE_ALIASES[raw]
  const base = raw.split('-')[0]
  return PURE_LANGUAGE_ALIASES[base] || base
}

/**
 * 将主题配置的语言代码（如 site.config.ts 的 `lang: 'zh-CN'`）转换为展示用语言名。
 * 未命中映射表时原样返回配置值，保证自定义语言标签也能展示。
 */
export function getPureLanguageLabel(language?: string): string {
  if (typeof language !== 'string')
    return ''
  const raw = language.trim()
  if (!raw)
    return ''
  const key = raw.toLowerCase().replace(/_/g, '-')
  return PURE_LANGUAGE_LABELS[key] || PURE_LANGUAGE_LABELS[key.split('-')[0]] || raw
}

/**
 * 文章最终展示的语言：
 * 文章 frontmatter 设置了 `language` 时优先使用；
 * 未设置（或为空）时回退到主题 / 站点配置的语言（`siteConfig.lang`）。
 */
export function resolvePurePostLanguage(articleLanguage?: unknown, siteLanguage?: string): string {
  if (typeof articleLanguage === 'string' && articleLanguage.trim())
    return articleLanguage.trim()
  return getPureLanguageLabel(siteLanguage)
}

/**
 * 收集浏览器语言偏好（按优先级）：
 * 优先 `navigator.languages`，再补充 `navigator.language`；
 * 该信息反映浏览器 / 系统当前使用的语言（浏览器语言通常跟随操作系统语言）。
 * 不使用 Intl 区域格式 locale，避免只影响数字/日期格式的区域设置误判为界面语言。
 */
export function detectPureUserLanguages(
  navigatorLike?: { languages?: readonly string[], language?: string },
): string[] {
  const list: string[] = []
  const push = (value?: string) => {
    const tag = typeof value === 'string' ? value.trim() : ''
    if (tag && !list.includes(tag))
      list.push(tag)
  }
  if (navigatorLike?.languages?.length) {
    for (const language of navigatorLike.languages)
      push(language)
  }
  push(navigatorLike?.language)
  return list
}

/** 运行时读取用户浏览器语言（SSR 环境返回空数组）；结果在模块级缓存，文章列表多卡片共享一次检测 */
let cachedPureUserLanguages: string[] | null = null
export function getPureUserLanguages(): string[] {
  if (cachedPureUserLanguages)
    return cachedPureUserLanguages
  if (typeof navigator === 'undefined')
    return []
  cachedPureUserLanguages = detectPureUserLanguages(navigator)
  return cachedPureUserLanguages
}

/**
 * 判断文章语言是否与用户浏览器语言一致。
 * 规范化后任一用户首选语言与文章语言基础代码相同即视为一致（如文章「中文」匹配 zh-CN / zh-TW）。
 */
export function isPureLanguageMatched(articleLanguage: string | undefined, userLanguages: readonly string[]): boolean {
  const target = normalizePureLanguageTag(articleLanguage)
  if (!target || !userLanguages.length)
    return false
  return userLanguages.some(language => normalizePureLanguageTag(language) === target)
}
