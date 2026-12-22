import type { MaybeRefOrGetter } from 'vue'
import type { PurePost } from '../utils'
import { useHead } from '@unhead/vue'
import { useFrontmatter, useLocaleTitle, useSiteConfig } from 'valaxy'
import { computed, toValue } from 'vue'
import { useRoute } from 'vue-router'
import { resolveHeroImage, toText } from '../utils'

type PageTitle = MaybeRefOrGetter<string | undefined>

/**
 * 补充 `.vue` 页面的页面级标题（Markdown 页面已有 frontmatter.title，无需调用）。
 *
 * 优先级：`frontmatter.title`（若存在）> 传入标题 > 站点标题（由 Valaxy 核心回退）。
 * 仅写入 `title`、`og:title`、`twitter:title`，不覆盖 description、canonical 与 robots。
 * 渲染时使用高优先级，确保覆盖核心以站点标题生成的同名标签。
 */
export function usePageTitle(title: PageTitle) {
  const fm = useFrontmatter()
  const fmTitle = useLocaleTitle(fm)
  const resolved = computed(() => fmTitle.value || toText(toValue(title)))

  useHead(computed(() => {
    if (!resolved.value)
      return {}
    return {
      title: resolved.value,
      meta: [
        { property: 'og:title', content: resolved.value },
        { name: 'twitter:title', content: resolved.value },
      ],
    }
  }), { tagPriority: 'high' })
}

/**
 * 将站内相对分享图路径解析成绝对地址，供 Open Graph / Twitter Card 使用。
 */
export function resolveAbsoluteShareImage(image: string, siteUrl: string) {
  const value = image.trim()
  if (!value)
    return ''
  if (/^https?:\/\//i.test(value))
    return value
  if (value.startsWith('//'))
    return `https:${value}`

  const base = /^https?:\/\//i.test(siteUrl) ? siteUrl : 'https://valaxy.local/'
  try {
    const origin = new URL(base).origin
    return new URL(value, `${origin}/`).toString()
  }
  catch {
    return value
  }
}

/**
 * 文章页分享图映射：
 * - 若 frontmatter 已提供原生分享图字段（ogImage / image / cover / firstImage），完全交由 Valaxy 核心处理；
 * - 否则在存在 `heroImage` 时，把解析后的封面地址作为 `og:image` / `twitter:image`；
 * - 两者都没有时返回空对象，回退站点 `siteConfig.seo.ogImage`。
 */
export function usePostShareImage() {
  const route = useRoute()
  const fm = useFrontmatter()
  const siteConfig = useSiteConfig()

  const title = useLocaleTitle(fm)
  const shareImage = computed(() => {
    const post = fm.value as PurePost
    if (post.ogImage || post.image || post.cover || post.firstImage)
      return ''
    const cover = resolveHeroImage({ ...post, path: route.path })
    if (!cover)
      return ''
    return resolveAbsoluteShareImage(cover, siteConfig.value.url)
  })

  useHead(computed(() => {
    if (!shareImage.value)
      return {}
    return {
      meta: [
        { property: 'og:image', content: shareImage.value },
        ...(title.value ? [{ property: 'og:image:alt', content: title.value }] : []),
        { name: 'twitter:image', content: shareImage.value },
        { name: 'twitter:card', content: 'summary_large_image' },
      ],
    }
  }), { tagPriority: 'high' })

  return { shareImage }
}
