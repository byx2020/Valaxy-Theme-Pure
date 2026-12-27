import assert from 'node:assert/strict'
import { it } from 'node:test'
import {
  resolveFirstLineIndent,
  stripLeadingParagraphIndent,
} from '../theme/utils/firstLineIndent.ts'

function open(type) {
  return { type, nesting: 1 }
}

function close(type) {
  return { type, nesting: -1 }
}

function text(content) {
  return { type: 'text', nesting: 0, content }
}

function paragraph(...children) {
  return [
    open('paragraph_open'),
    { type: 'inline', nesting: 0, children },
    close('paragraph_close'),
  ]
}

function inlineTexts(tokens) {
  return tokens.filter(token => token.type === 'inline').map(token => token.children.map(child => `${child.type}:${child.content ?? ''}`).join('|'))
}

it('lets frontmatter override the site default with strict boolean priority', () => {
  assert.equal(resolveFirstLineIndent(undefined, undefined), false)
  assert.equal(resolveFirstLineIndent(false, undefined), false)
  assert.equal(resolveFirstLineIndent(true, undefined), true)
  assert.equal(resolveFirstLineIndent(true, false), false)
  assert.equal(resolveFirstLineIndent(false, true), true)
  assert.equal(resolveFirstLineIndent(true, 'false'), true)
  assert.equal(resolveFirstLineIndent(false, 'true'), false)
})

it('strips leading spaces, ideographic spaces, nbsp and zero-width spaces from paragraphs', () => {
  const tokens = [
    ...paragraph(text('　　全角空格开头')),
    ...paragraph(text('\u00A0\u00A0nbsp 开头')),
    ...paragraph(text('  \t半角与制表符开头')),
    ...paragraph(text('\u200B零宽空格开头')),
    ...paragraph(text('　'), text('空白独立成 token')),
    ...paragraph(text('　　'), { type: 'strong_open', nesting: 1 }, text('加粗'), { type: 'strong_close', nesting: -1 }),
    ...paragraph(text('正文中间　保留空格')),
  ]
  stripLeadingParagraphIndent(tokens)
  assert.deepEqual(inlineTexts(tokens), [
    'text:全角空格开头',
    'text:nbsp 开头',
    'text:半角与制表符开头',
    'text:零宽空格开头',
    'text:空白独立成 token',
    'strong_open:|text:加粗|strong_close:',
    'text:正文中间　保留空格',
  ])
})

it('indents body and blockquote paragraphs but leaves list, container and footnote paragraphs untouched', () => {
  const tokens = [
    ...paragraph(text('　顶层段落')),
    open('blockquote_open'),
    ...paragraph(text('　引用段落')),
    open('blockquote_open'),
    ...paragraph(text('　嵌套引用段落')),
    close('blockquote_close'),
    open('bullet_list_open'),
    open('list_item_open'),
    ...paragraph(text('　列表项段落')),
    close('list_item_open'),
    close('bullet_list_open'),
    close('blockquote_close'),
    open('bullet_list_open'),
    open('list_item_open'),
    ...paragraph(text('　顶层列表段落')),
    close('list_item_open'),
    close('bullet_list_open'),
    open('container_tip_open'),
    ...paragraph(text('　容器段落')),
    close('container_tip_close'),
    open('footnote_block_open'),
    open('footnote_open'),
    ...paragraph(text('　脚注段落')),
    close('footnote_open'),
    close('footnote_block_close'),
  ]

  stripLeadingParagraphIndent(tokens)

  const expected = [
    'text:顶层段落',
    'text:引用段落',
    'text:嵌套引用段落',
    'text:　列表项段落',
    'text:　顶层列表段落',
    'text:　容器段落',
    'text:　脚注段落',
  ]
  assert.deepEqual(inlineTexts(tokens), expected)
})

it('keeps paragraphs without leading whitespace and non-inline tokens unchanged', () => {
  const tokens = [
    open('fence'),
    { type: 'fence', nesting: 0, content: '　　const code = 1' },
    close('fence'),
    ...paragraph({ type: 'code_inline', nesting: 0, content: 'const a = 1' }, text(' 尾随')),
  ]
  const snapshot = JSON.stringify(tokens)
  stripLeadingParagraphIndent(tokens)
  assert.equal(JSON.stringify(tokens), snapshot)
})
