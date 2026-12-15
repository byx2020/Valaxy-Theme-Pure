<script lang="ts" setup>
import { commentCount } from '@waline/client/comment'
import { pageviewCount } from '@waline/client/pageview'
import { useRuntimeConfig, useSiteConfig } from 'valaxy'
import { computed, onBeforeUnmount, onMounted } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const siteConfig = useSiteConfig()
const runtimeConfig = useRuntimeConfig()

const serverURL = computed(() => {
  const addon = (runtimeConfig.value.addons as Record<string, any>)?.['valaxy-addon-waline']
  if (!addon || typeof addon !== 'object')
    return undefined
  return addon.options?.serverURL || addon.serverURL
})

// Waline 的浏览与评论均按无尾斜杠 path 存储，与旧站 PageInfo / 评论组件保持一致
const path = computed(() => (route.path || '/').replace(/\/+$/, '') || '/')

let abortPageview: (() => void) | undefined
let abortComment: (() => void) | undefined

onMounted(() => {
  if (!serverURL.value)
    return
  const update = !['localhost', '127.0.0.1'].includes(window.location.hostname)
  abortPageview = pageviewCount({
    serverURL: serverURL.value,
    path: path.value,
    update,
    selector: '#pure-pageinfo .pure-pageview-count',
  })
  abortComment = commentCount({
    serverURL: serverURL.value,
    path: path.value,
    selector: '#pure-pageinfo .pure-comment-count',
  })
})

onBeforeUnmount(() => {
  abortPageview?.()
  abortComment?.()
})
</script>

<template>
  <div
    v-if="siteConfig.comment?.enable !== false && serverURL"
    id="pure-pageinfo"
    class="pure-post-info"
  >
    <span class="pure-pageview-count" /> 浏览
    <span aria-hidden="true"> | </span>
    <a href="#waline"><span class="pure-comment-count" /> 评论</a>
  </div>
</template>

<style scoped>
.pure-post-info {
  margin-top: 0.25rem;
  color: hsl(var(--pure-muted-foreground));
  font-size: 0.875rem;
  line-height: 1.5rem;
}

.pure-post-info a {
  color: inherit;
  text-decoration: none;
}

.pure-post-info a:hover {
  color: hsl(var(--pure-primary));
}
</style>
