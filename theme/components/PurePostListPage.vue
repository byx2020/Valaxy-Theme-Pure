<script lang="ts" setup>
import type { PurePost } from '../utils'

import { usePostList, useSiteConfig } from 'valaxy'
import { computed } from 'vue'

const props = withDefaults(defineProps<{
  page?: number
}>(), {
  page: 1,
})

const siteConfig = useSiteConfig()
const routes = usePostList()

const allPosts = computed(() => routes.value as PurePost[])
const pageSize = computed(() => siteConfig.value.pageSize || 10)
const currentPage = computed(() => Math.max(1, props.page))

const displayed = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value
  return allPosts.value.slice(start, start + pageSize.value)
})
</script>

<template>
  <main class="pure-view">
    <div class="pure-back-row">
      <RouterLink class="pure-back-btn" to="/">
        <span class="i-ri-arrow-left-line" aria-hidden="true" />
        返回
      </RouterLink>
    </div>

    <h1 class="pure-page-title">
      文章
    </h1>

    <div class="pure-list-toolbar">
      <span>第 {{ currentPage }} 页 · 显示 {{ displayed.length }} / {{ allPosts.length }} 篇</span>
      <RouterLink class="pure-link-text" to="/archives">
        按年份查看全部文章 →
      </RouterLink>
    </div>

    <PurePostList :posts="displayed" detailed />

    <PurePagination
      :page="currentPage"
      :total="allPosts.length"
      :page-size="pageSize"
    />
  </main>
</template>

<style scoped>
.pure-list-toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  margin-bottom: 1.5rem;
  color: hsl(var(--pure-muted-foreground));
  font-size: 0.875rem;
}

.pure-link-text {
  color: hsl(var(--pure-primary));
  text-decoration: none;
}

.pure-link-text:hover {
  text-decoration: underline;
  text-underline-offset: 3px;
}
</style>
