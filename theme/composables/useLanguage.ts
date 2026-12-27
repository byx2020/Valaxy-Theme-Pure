import type { MaybeRefOrGetter } from 'vue'
import { useSiteConfig } from 'valaxy'
import { computed, onMounted, ref, toValue } from 'vue'
import { getPureUserLanguages, isPureLanguageMatched, resolvePurePostLanguage } from '../utils/language'

/**
 * 文章语言展示状态：
 * - languageText：文章语言；未设置时回退主题配置的语言（siteConfig.lang）
 * - showLanguage：SSR 阶段先输出标识，客户端挂载后读取浏览器语言，
 *   当用户语言与文章语言一致时隐藏该标识（不改变水合初始结构，避免水合不一致）
 */
export function usePurePostLanguage(language: MaybeRefOrGetter<string | undefined>) {
  const siteConfig = useSiteConfig()
  const userLanguages = ref<string[]>([])

  onMounted(() => {
    userLanguages.value = getPureUserLanguages()
  })

  const languageText = computed(() => resolvePurePostLanguage(toValue(language), siteConfig.value.lang))
  const showLanguage = computed(() => {
    if (!languageText.value)
      return false
    if (!userLanguages.value.length)
      return true
    return !isPureLanguageMatched(languageText.value, userLanguages.value)
  })

  return { languageText, showLanguage }
}
