import type { PureMdToken } from '../utils/firstLineIndent'
import { resolveFirstLineIndent, stripLeadingParagraphIndent } from '../utils/firstLineIndent'

interface PureMdCoreState {
  tokens: PureMdToken[]
  env?: object
}

interface PureMdRenderer {
  core: {
    ruler: {
      push: (name: string, rule: (state: PureMdCoreState) => void) => void
    }
  }
}

/**
 * Markdown 构建期插件：按「全站默认 `themeConfig.post.firstLineIndent` + 单篇 frontmatter `firstLineIndent`」
 * 决定当前页面是否启用首行缩进。开启时清理正文顶层段落与引用块段落的段首空白，
 * 让样式表中的 `text-indent: 2em` 成为唯一缩进来源；关闭时不改动任何内容。
 */
export function pureFirstLineIndentPlugin(md: PureMdRenderer, options: { enabled?: boolean } = {}) {
  const globalDefault = options.enabled === true

  md.core.ruler.push('pure_first_line_indent', (state) => {
    const env = state.env as { frontmatter?: Record<string, unknown> } | undefined
    const articleValue = env?.frontmatter?.firstLineIndent
    if (!resolveFirstLineIndent(globalDefault, articleValue))
      return
    stripLeadingParagraphIndent(state.tokens)
  })
}
