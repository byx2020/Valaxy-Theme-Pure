<script lang="ts" setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useThemeConfig } from '../composables'
import { resolvePureColors } from '../utils'

const route = useRoute()
const themeConfig = useThemeConfig()

/**
 * 主题色 CSS 变量：从 themeConfig.colors 解析为 HSL 通道值，注入到 `.pure-app`，
 * 由 layout.scss 按亮/暗模式映射到 `--pure-primary` / `--pure-primary-foreground`。
 */
const appStyle = computed(() => {
  const colors = resolvePureColors(themeConfig.value.colors)
  return {
    '--pure-primary-light': colors.lightPrimary,
    '--pure-primary-dark': colors.darkPrimary,
    '--pure-primary-foreground-light': colors.lightPrimaryForeground,
    '--pure-primary-foreground-dark': colors.darkPrimaryForeground,
  }
})

/**
 * 对齐旧站 BaseLayout 的 highlight-gradient：
 * - 首页：linear-gradient(#4B0082, transparent)
 * - 文章详情页：linear-gradient(hsl(var(--pure-primary)), transparent)
 * - 其余页面（/posts、/about、/links、/archives、/tags 等）无光晕
 */
const highlightColor = computed(() => {
  if (themeConfig.value.features?.highlightGradient === false)
    return ''
  const path = route.path.replace(/\/+$/, '') || '/'
  if (path === '/')
    return '#4B0082'
  if (path.startsWith('/posts/') && path !== '/posts/2')
    return 'hsl(var(--pure-primary))'
  return ''
})
</script>

<template>
  <div class="pure-app" :style="appStyle">
    <div
      v-if="highlightColor"
      class="pure-highlight-gradient"
      aria-hidden="true"
      :style="{ backgroundImage: `linear-gradient(${highlightColor}, transparent)` }"
    />
    <div class="pure-container">
      <PureHeader />
      <div class="pure-main">
        <slot>
          <RouterView />
        </slot>
      </div>
      <PureFooter />
    </div>
    <PureHelper />
  </div>
</template>
