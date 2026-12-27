/**
 * 文章首行缩进相关的纯函数，供构建期 Markdown 插件、主题组件与单元测试共用。
 */

export interface PureMdToken {
  type: string
  nesting?: number
  content?: string
  children?: PureMdToken[] | null
}

/** 段首需要清理的空白：半角/全角空格、制表符、不换行空格（含 `&nbsp;` 解码结果）与零宽空格 */
const LEADING_INDENT_WHITESPACE = /^[\s\u200B]+/

/**
 * 解析单篇文章最终是否启用首行缩进：单篇 frontmatter 显式布尔值优先于全站默认值。
 * - `firstLineIndent: false`：即使全站开启也关闭，且不清理段首空格；
 * - `firstLineIndent: true`：即使全站关闭也开启，并执行同样的段首空格清理；
 * - 未填写或非布尔值：使用全站默认值（布尔值）决定。
 */
export function resolveFirstLineIndent(globalDefault?: boolean, articleValue?: unknown): boolean {
  if (typeof articleValue === 'boolean')
    return articleValue
  return globalDefault === true
}

/**
 * 清理段落 inline token 开头的空白字符。
 * 只处理段首连续的 text token（如全角空格可能单独成 token 后紧跟 `**` 加粗），遇到首个非文本节点即停止。
 */
function stripInlineLeadingWhitespace(children: PureMdToken[]) {
  for (let index = 0; index < children.length; index++) {
    const child = children[index]!
    if (child.type !== 'text' || typeof child.content !== 'string')
      break

    const stripped = child.content.replace(LEADING_INDENT_WHITESPACE, '')
    if (!stripped) {
      // 整个 token 只有段首空白（例如全角空格后紧跟 `**加粗**` 时），移除后继续看下一个 token
      children.splice(index, 1)
      index--
      continue
    }

    child.content = stripped
    break
  }
}

/**
 * 清理正文顶层段落与引用块段落的段首空白。
 * 作用范围与 `theme/styles/markdown.scss` 的 CSS 缩进范围保持一致：
 * 仅当段落的祖先节点全部为 `blockquote`（即正文顶层或引用块内）时处理；
 * 列表项、提示/自定义容器、脚注、表格等内部的段落保持不变。
 */
export function stripLeadingParagraphIndent(tokens: PureMdToken[]) {
  const blockStack: string[] = []

  for (let index = 0; index < tokens.length; index++) {
    const token = tokens[index]!

    if (token.type === 'paragraph_open') {
      const eligible = blockStack.every(type => type === 'blockquote')
      if (eligible) {
        const inline = tokens[index + 1]
        if (inline?.type === 'inline' && inline.children?.length)
          stripInlineLeadingWhitespace(inline.children)
      }
    }

    if (token.nesting === 1)
      blockStack.push(token.type.replace(/_open$/, ''))
    else if (token.nesting === -1)
      blockStack.pop()
  }
}
