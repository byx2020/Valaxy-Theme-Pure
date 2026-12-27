<script lang="ts" setup>
import type { PageData, Post } from 'valaxy'
import type { PurePost } from '../utils'
import { useSiteConfig } from 'valaxy'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute } from 'vue-router'
import { useThemeConfig } from '../composables'
import { resolveFirstLineIndent } from '../utils'

const props = defineProps<{
  frontmatter: Post
  data?: PageData
}>()

const route = useRoute()
const siteConfig = useSiteConfig()
const themeConfig = useThemeConfig()
const { t } = useI18n()

const path = computed(() => (route.path || '/').replace(/\/+$/, '') || '/')
const isArticle = computed(() => /^\/posts\/[^/]+$/.test(path.value) && !/^\/posts\/\d+$/.test(path.value))
const post = computed(() => props.frontmatter as PurePost)
const commentEnabled = computed(() => {
  return Boolean(siteConfig.value.comment?.enable) && props.frontmatter.comment !== false
})
const backTo = computed(() => {
  const custom = (props.frontmatter as PurePost).back
  if (typeof custom === 'string' && custom)
    return custom
  if (isArticle.value)
    return themeConfig.value.post?.backTo || '/posts'
  return path.value.startsWith('/terms') ? '/terms' : '/'
})
const showToc = computed(() => themeConfig.value.toc?.enable !== false && props.frontmatter.toc !== false)
// 单篇 frontmatter.firstLineIndent 优先于全站 themeConfig.post.firstLineIndent
const firstLineIndent = computed(() => resolveFirstLineIndent(themeConfig.value.post?.firstLineIndent, post.value.firstLineIndent))
</script>

<template>
  <main v-if="isArticle" class="pure-view pure-article-page">
    <div class="pure-back-row">
      <RouterLink class="pure-back-btn" :to="backTo">
        <PureButtonIcon direction="back" />
        {{ t('pure.common.back') }}
      </RouterLink>
    </div>

    <div class="pure-article-layout">
      <article class="pure-article">
        <PurePostHeader :frontmatter="post" />

        <ClientOnly>
          <PureMdTimeWarning />
        </ClientOnly>

        <div class="markdown-body pure-markdown">
          <ValaxyMd :frontmatter="frontmatter" :class="{ 'pure-first-line-indent': firstLineIndent }">
            <slot name="main-content-md" />
            <slot />
          </ValaxyMd>
        </div>

        <PureCopyright :frontmatter="post" />
        <PurePostNav />

        <section
          v-if="commentEnabled && frontmatter.comment !== false"
          class="pure-comment-section"
          :aria-label="t('pure.comments.region')"
        >
          <PureComment />
        </section>
      </article>

      <aside v-if="showToc" class="pure-article-aside" :aria-label="t('pure.toc.ariaLabel')">
        <div class="pure-aside-sticky">
          <PureTOC />
        </div>
      </aside>
    </div>
  </main>

  <main v-else class="pure-view">
    <div class="pure-back-row">
      <RouterLink class="pure-back-btn" :to="backTo">
        <PureButtonIcon direction="back" />
        {{ t('pure.common.back') }}
      </RouterLink>
    </div>

    <h1 class="pure-page-title">
      {{ frontmatter.title }}
    </h1>

    <div class="markdown-body pure-markdown">
      <ValaxyMd :frontmatter="frontmatter" :class="{ 'pure-first-line-indent': firstLineIndent }">
        <slot name="main-content-md" />
        <slot />
      </ValaxyMd>
    </div>

    <section
      v-if="commentEnabled && frontmatter.comment !== false"
      class="pure-comment-section"
      :aria-label="t('pure.comments.region')"
    >
      <PureComment />
    </section>
  </main>

  <PureTOCDrawer :enabled="isArticle && showToc">
    <template #default="{ close, headers }">
      <PureTOC :headers="headers" :show-title="false" @select="close" />
    </template>
  </PureTOCDrawer>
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
  top: 5rem;
  max-height: calc(100vh - 7rem);
  overflow-y: auto;
  padding-right: 0.25rem;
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

@media (min-width: 768px) {
  .pure-article-layout {
    grid-template-columns: minmax(0, 1fr) 15rem;
    gap: 2.5rem;
  }

  .pure-article-aside {
    display: block;
  }
}
</style>
