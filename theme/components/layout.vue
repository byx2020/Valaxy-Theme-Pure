<script lang="ts" setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

/**
 * 对齐旧站 BaseLayout 的 highlight-gradient：
 * - 首页：linear-gradient(#4B0082, transparent)
 * - 文章详情页：linear-gradient(hsl(var(--primary)), transparent)
 * - 其余页面（/posts、/about、/links、/archives、/tags 等）无光晕
 */
const highlightColor = computed(() => {
  const path = route.path.replace(/\/+$/, '') || '/'
  if (path === '/')
    return '#4B0082'
  if (path.startsWith('/posts/') && path !== '/posts/2')
    return 'hsl(var(--pure-primary))'
  return ''
})
</script>

<template>
  <div class="pure-app">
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
