<script lang="ts" setup>
import type { PurePost } from '../utils'

import { usePostList, useSiteConfig, useTags } from 'valaxy'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { getTagUrl } from '../utils'

const props = withDefaults(defineProps<{
  page?: number
}>(), {
  page: 1,
})

const siteConfig = useSiteConfig()
const routes = usePostList()
const tags = useTags()
const { t } = useI18n()

const allPosts = computed(() => routes.value as PurePost[])
const pageSize = computed(() => siteConfig.value.pageSize || 10)
const currentPage = computed(() => Math.max(1, props.page))

const displayed = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value
  return allPosts.value.slice(start, start + pageSize.value)
})

// 旧站 /posts 侧栏：按文章数取前 50 个标签
const sidebarTags = computed(() => {
  return [...tags.value.entries()]
    .map(([name, info]) => ({ name, count: info.count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, 'zh-CN'))
    .slice(0, 50)
})
</script>

<template>
  <main class="pure-view">
    <div class="pure-back-row">
      <RouterLink class="pure-back-btn" to="/">
        <PureButtonIcon direction="back" />
        {{ t('pure.common.back') }}
      </RouterLink>
    </div>

    <h1 class="pure-page-title">
      {{ t('pure.pages.posts') }}
    </h1>

    <div class="pure-list-layout">
      <section class="pure-list-main" :aria-label="t('pure.posts.listAria')">
        <div class="pure-list-toolbar">
          <span>{{ t('pure.posts.pageSummary', { page: currentPage, shown: displayed.length, total: allPosts.length }) }}</span>
          <RouterLink class="pure-link-text" to="/archives">
            {{ t('pure.posts.viewByYear') }}
          </RouterLink>
        </div>

        <PurePostList :posts="displayed" detailed />

        <PurePagination
          :page="currentPage"
          :total="allPosts.length"
          :page-size="pageSize"
        />
      </section>

      <aside v-if="sidebarTags.length" class="pure-list-aside" :aria-label="t('pure.posts.tags')">
        <h2 class="pure-aside-title">
          <span class="i-ri-price-tag-3-line" aria-hidden="true" />
          {{ t('pure.posts.tags') }}
        </h2>
        <ul class="pure-aside-tags">
          <li v-for="item in sidebarTags" :key="item.name">
            <RouterLink class="pure-aside-tag" :to="getTagUrl(item.name)">
              {{ item.name }}
            </RouterLink>
          </li>
        </ul>
        <div class="pure-aside-more">
          <RouterLink class="pure-link-text" to="/tags">
            {{ t('pure.posts.viewAllTags') }}
          </RouterLink>
        </div>
      </aside>
    </div>
  </main>
</template>

<style scoped>
.pure-list-layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  row-gap: 4rem;
}

.pure-list-main {
  min-width: 0;
}

.pure-list-toolbar {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 0.5rem;
  margin-bottom: 0.75rem;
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

.pure-aside-title {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin: 0 0 1rem;
  color: hsl(var(--pure-foreground));
  font-size: 1.125rem;
  font-weight: 500;
  line-height: 1.75rem;
}

.pure-aside-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.pure-aside-tag {
  display: inline-flex;
  align-items: center;
  padding: 0.125rem 0.625rem;
  border: 1px solid hsl(var(--pure-border));
  border-radius: 9999px;
  background-color: hsl(var(--pure-card));
  color: hsl(var(--pure-foreground));
  font-size: 0.875rem;
  line-height: 1.5;
  text-decoration: none;
  transition:
    color 0.2s ease,
    background-color 0.2s ease,
    border-color 0.2s ease;
}

.pure-aside-tag:hover {
  border-color: hsl(var(--pure-primary));
  color: hsl(var(--pure-primary));
  background-color: hsl(var(--pure-muted));
}

.pure-aside-more {
  display: block;
  margin-top: 1rem;
}

@media (min-width: 640px) {
  .pure-list-layout {
    grid-template-columns: 3fr 1fr;
    column-gap: 2rem;
  }

  .pure-list-toolbar {
    flex-direction: row;
    align-items: center;
    margin-bottom: 1.25rem;
  }

  .pure-aside-more {
    text-align: end;
  }
}
</style>
