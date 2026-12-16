<script lang="ts" setup>
import type { PurePost } from '../../utils'
import { formatDate, usePostList, useSiteConfig } from 'valaxy'
import { computed } from 'vue'
import { usePageTitle } from '../../composables'

usePageTitle('归档')

const siteConfig = useSiteConfig()
const posts = usePostList()

function formatPureDate(date?: Date | number | string) {
  if (!date)
    return ''
  return String(formatDate(date, { timezone: siteConfig.value.timezone || 'Asia/Shanghai' })).replace(/-/g, '/')
}

const groups = computed(() => {
  const map = new Map<string, PurePost[]>()
  for (const post of posts.value as PurePost[]) {
    const text = formatPureDate(post.updated || post.date)
    const year = text.slice(0, 4)
    if (!year)
      continue
    if (!map.has(year))
      map.set(year, [])
    map.get(year)!.push(post)
  }
  return [...map.entries()]
    .map(([year, items]) => ({ year, items }))
    .sort((a, b) => Number(b.year) - Number(a.year))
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
      归档
    </h1>

    <section class="pure-archive" aria-label="文章列表">
      <div v-for="group in groups" :key="group.year" class="pure-archive-year">
        <h2 class="pure-archive-year-num" aria-hidden="true">
          {{ group.year }}
        </h2>
        <p class="pure-archive-count">
          {{ group.items.length }} 篇
        </p>
        <PurePostList :posts="group.items" />
      </div>
    </section>
  </main>
</template>

<style scoped>
/* 对齐旧站 archives：大号描边年份水印 + 「N 篇」+ 紧凑文章卡片 */
.pure-archive-year {
  position: relative;
  margin-top: 5rem;
}

.pure-archive-year-num {
  position: absolute;
  top: -4rem;
  left: -1.5rem;
  z-index: 0;
  margin: 0;
  color: transparent;
  font-size: 8rem;
  font-weight: 700;
  line-height: 1;
  opacity: 0.12;
  -webkit-text-stroke: 2px hsl(var(--pure-foreground));
  pointer-events: none;
  user-select: none;
}

:global(html.dark) .pure-archive-year-num {
  opacity: 0.25;
}

.pure-archive-count {
  margin: 0 0 0.25rem;
  padding-inline: 1.25rem;
  color: hsl(var(--pure-muted-foreground));
  font-size: 1rem;
  line-height: 1.5;
}

.pure-archive-year :deep(.pure-post-list) {
  position: relative;
  z-index: 1;
}
</style>
