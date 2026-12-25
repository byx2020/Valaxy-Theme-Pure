import assert from 'node:assert/strict'
import { it } from 'node:test'
import { createPureIncludedRoutes, getPureSsgIncludedRoutes, setPureSsgIncludedRoutes } from '../theme/node/ssg.ts'

function makeRouteRecords(postTags) {
  return [
    { path: '/', children: [{ path: '', meta: { layout: 'home' } }] },
    { path: '/tags', children: [{ path: '', meta: {} }] },
    { path: '/tags/:tag', children: [{ path: '', meta: {} }] },
    { path: '/posts', children: [{ path: '', meta: { layout: 'posts' } }] },
    { path: '/posts/:page', children: [{ path: '', meta: { layout: 'post' } }] },
    ...Object.entries(postTags).map(([slug, tags]) => ({
      path: `/posts/${slug}`,
      children: [{ path: '', meta: { layout: 'post', frontmatter: tags === undefined ? {} : { tags } } }],
    })),
  ]
}

it('injects pagination, encoded unique tags and extra routes lazily', () => {
  const routeRecords = makeRouteRecords({
    hello: ['valaxy', '笔记', 'a b', 'c#d', '100%', 'a/b'],
    second: ['valaxy', '笔记'],
    third: 'single', // string tags
    fourth: ['..'],
  })
  const paths = [
    '/',
    '/posts',
    '/posts/:page',
    '/posts/hello',
    '/posts/second',
    '/posts/third',
    '/posts/fourth',
    '/tags',
    '/tags/:tag',
  ]
  const includedRoutes = createPureIncludedRoutes({
    pageSize: 2,
    extraRoutes: ['/custom', '/posts/2'],
  })

  const result = includedRoutes(paths, routeRecords)
  assert.deepEqual(
    result.filter(route => route.startsWith('/tags/')).sort(),
    [
      '/tags/100%25',
      '/tags/a%20b',
      '/tags/c%23d',
      '/tags/single',
      '/tags/valaxy',
      '/tags/%E7%AC%94%E8%AE%B0',
    ].sort(),
  )
  // 4 篇文章、每页 2 篇 → 仅第 2 页；extraRoutes 去重
  assert.equal(result.filter(route => route === '/posts/2').length, 1)
  assert.equal(result.includes('/custom'), true)
  assert.equal(result.includes('/posts/:page'), false)
  assert.equal(result.includes('/tags/:tag'), false)
  // 路径分隔符与 `..` 标签不生成静态路由
  assert.equal(result.some(route => route.includes('a%2Fb')), false)
  assert.equal(result.some(route => route.endsWith('/..')), false)
})

it('falls back to static paths when route records are unavailable', () => {
  const result = createPureIncludedRoutes({ pageSize: 7 })([
    '/',
    '/posts',
    '/posts/:page',
    '/posts/one',
    '/posts/two',
  ])
  assert.deepEqual(result, ['/', '/posts', '/posts/one', '/posts/two'])
})

it('uses Valaxy default pageSize 7 when not configured', () => {
  const routeRecords = makeRouteRecords(Object.fromEntries(
    Array.from({ length: 8 }, (_, index) => [`post-${index}`, undefined]),
  ))
  const paths = ['/posts', ...Array.from({ length: 8 }, (_, index) => `/posts/post-${index}`)]
  const result = createPureIncludedRoutes()(paths, routeRecords)
  assert.equal(result.includes('/posts/2'), true)
  assert.equal(result.includes('/posts/3'), false)
})

it('stores the theme SSG hook for the root vite config and clears it when disabled', () => {
  const hook = () => []
  setPureSsgIncludedRoutes(hook)
  assert.equal(getPureSsgIncludedRoutes(), hook)
  setPureSsgIncludedRoutes(undefined)
  assert.equal(getPureSsgIncludedRoutes(), undefined)
})
