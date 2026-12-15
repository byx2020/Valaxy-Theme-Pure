<script lang="ts" setup>
import type { PageData, Post } from 'valaxy'
import type { PurePost } from '../utils'
import { useSiteConfig } from 'valaxy'
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const props = defineProps<{
  frontmatter: Post
  data?: PageData
}>()

const route = useRoute()
const siteConfig = useSiteConfig()

const path = computed(() => (route.path || '/').replace(/\/+$/, '') || '/')
const isArticle = computed(() => /^\/posts\/[^/]+$/.test(path.value) && !/^\/posts\/\d+$/.test(path.value))
const post = computed(() => props.frontmatter as PurePost)
const commentEnabled = computed(() => {
  return Boolean(siteConfig.value.comment?.enable) && props.frontmatter.comment !== false
})
const backTo = computed(() => path.value.startsWith('/terms') ? '/terms' : '/')
</script>

<template>
  <main v-if="isArticle" class="pure-view pure-article-page">
    <div class="pure-back-row">
      <RouterLink class="pure-back-btn" to="/posts">
        <span class="i-ri-arrow-left-line" aria-hidden="true" />
        返回
      </RouterLink>
    </div>

    <div class="pure-article-layout">
      <article class="pure-article">
        <PurePostHeader :frontmatter="post" />

        <details class="pure-toc-mobile">
          <summary>目录</summary>
          <PureTOC />
        </details>

        <div class="markdown-body pure-markdown">
          <ValaxyMd :frontmatter="frontmatter">
            <slot name="main-content-md" />
            <slot />
          </ValaxyMd>
        </div>

        <PureCopyright :frontmatter="post" />
        <PurePostNav />

        <section
          v-if="commentEnabled && frontmatter.comment !== false"
          class="pure-comment-section"
          aria-label="评论区"
        >
          <PureComment />
        </section>
      </article>

      <aside class="pure-article-aside" aria-label="文章目录">
        <div class="pure-aside-sticky">
          <PureTOC />
        </div>
      </aside>
    </div>
  </main>

  <main v-else class="pure-view">
    <div class="pure-back-row">
      <RouterLink class="pure-back-btn" :to="backTo">
        <span class="i-ri-arrow-left-line" aria-hidden="true" />
        返回
      </RouterLink>
    </div>

    <h1 class="pure-page-title">
      {{ frontmatter.title }}
    </h1>

    <div class="markdown-body pure-markdown">
      <ValaxyMd :frontmatter="frontmatter">
        <slot name="main-content-md" />
        <slot />
      </ValaxyMd>
    </div>

    <section
      v-if="commentEnabled && frontmatter.comment !== false"
      class="pure-comment-section"
      aria-label="评论区"
    >
      <PureComment />
    </section>
  </main>
</template>

<style scoped>
.pure-article-layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 2rem;
  margin-top: 1.5rem;
}

.pure-article {
  min-width: 0;
}

.pure-article :deep(.markdown-body) {
  margin-top: 1.5rem;
}

.pure-article-aside {
  display: none;
}

.pure-aside-sticky {
  position: sticky;
  top: 6rem;
  max-height: calc(100vh - 8rem);
  overflow-y: auto;
  padding-right: 0.25rem;
}

.pure-toc-mobile {
  margin-top: 1.25rem;
  padding: 0.5rem 0.75rem;
  border: 1px solid hsl(var(--pure-border));
  border-radius: 0.75rem;
  background-color: hsl(var(--pure-card));
}

.pure-toc-mobile summary {
  color: hsl(var(--pure-foreground));
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
}

.pure-toc-mobile :deep(.pure-toc) {
  margin-top: 0.75rem;
}

.pure-comment-section {
  margin-top: 2.5rem;
  padding-top: 1.5rem;
  border-top: 1px solid hsl(var(--pure-border));
}

@media (min-width: 640px) {
  .pure-article :deep(.markdown-body) {
    margin-top: 2rem;
  }
}

@media (min-width: 1024px) {
  .pure-article-layout {
    grid-template-columns: minmax(0, 1fr) 15rem;
    gap: 2.5rem;
  }

  .pure-article-aside {
    display: block;
  }

  .pure-toc-mobile {
    display: none;
  }
}
</style>
