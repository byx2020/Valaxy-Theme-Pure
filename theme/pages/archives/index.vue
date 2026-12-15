<script lang="ts" setup>
import type { PurePost } from '../../utils'
import { formatDate, usePostList, useSiteConfig } from 'valaxy'
import { computed } from 'vue'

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
  return [...map.entries()].map(([year, items]) => ({ year, items }))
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

    <div class="pure-archive">
      <section v-for="group in groups" :key="group.year" class="pure-archive-year">
        <div class="pure-archive-year-head">
          <span class="pure-archive-year-num" aria-hidden="true">{{ group.year }}</span>
          <h2 class="pure-archive-year-title">
            {{ group.year }}
            <span class="pure-archive-count">{{ group.items.length }} 篇</span>
          </h2>
        </div>

        <ul class="pure-archive-list">
          <li v-for="post in group.items" :key="post.path" class="pure-archive-item">
            <time class="pure-archive-date" :datetime="String(post.updated || post.date || '')">
              {{ formatPureDate(post.updated || post.date) }}
            </time>
            <RouterLink class="pure-archive-link" :to="post.path || '/'">
              {{ post.title }}
            </RouterLink>
          </li>
        </ul>
      </section>
    </div>
  </main>
</template>

<style scoped>
.pure-archive {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.pure-archive-year {
  position: relative;
  padding-top: 2rem;
}

.pure-archive-year-head {
  position: relative;
}

.pure-archive-year-num {
  position: absolute;
  top: -2rem;
  left: -0.5rem;
  z-index: 0;
  color: transparent;
  font-size: clamp(4rem, 10vw, 6rem);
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

.pure-archive-year-title {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: baseline;
  gap: 0.75rem;
  margin: 0 0 1rem;
  color: hsl(var(--pure-foreground));
  font-size: 1.5rem;
  font-weight: 500;
}

.pure-archive-count {
  color: hsl(var(--pure-muted-foreground));
  font-size: 0.875rem;
  font-weight: 400;
}

.pure-archive-list {
  position: relative;
  z-index: 1;
  margin: 0;
  padding: 0;
  list-style: none;
  border-left: 1px solid hsl(var(--pure-border));
}

.pure-archive-item {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  padding: 0.625rem 0 0.625rem 1rem;
  border-left: 2px solid transparent;
  margin-left: -1px;
  transition: border-color 0.2s ease;
}

.pure-archive-item:hover {
  border-left-color: hsl(var(--pure-primary));
}

.pure-archive-date {
  color: hsl(var(--pure-muted-foreground));
  font-size: 0.75rem;
  line-height: 1.2;
}

.pure-archive-link {
  color: hsl(var(--pure-foreground));
  font-size: 1rem;
  line-height: 1.5;
  text-decoration: none;
}

.pure-archive-link:hover {
  color: hsl(var(--pure-primary));
}

@media (min-width: 640px) {
  .pure-archive-item {
    flex-direction: row;
    align-items: baseline;
    gap: 1rem;
  }

  .pure-archive-date {
    min-width: 6.5rem;
  }
}
</style>
