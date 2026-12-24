<script lang="ts" setup>
import type { PurePost } from '../utils'

import { usePostList, useSiteConfig } from 'valaxy'
import { computed } from 'vue'
import { useThemeConfig } from '../composables'
import { isPostHiddenOnPage } from '../utils'
import PureSocialIcon from './PureSocialIcon.vue'

const siteConfig = useSiteConfig()
const themeConfig = useThemeConfig()
const posts = usePostList()

const home = computed(() => themeConfig.value.home || {})
const avatar = computed(() => home.value.avatar || siteConfig.value.author?.avatar || '')
const authorName = computed(() => home.value.author || siteConfig.value.author?.name || siteConfig.value.title)
const socials = computed(() => home.value.socials || [])
const visiblePosts = computed(() => {
  const limit = home.value.posts?.limit ?? 9
  return posts.value
    .filter((post: PurePost) => !isPostHiddenOnPage(post, 'home'))
    .slice(0, limit)
})
const projects = computed(() => home.value.projects?.items || [])
</script>

<template>
  <main class="pure-home">
    <section class="pure-home-header">
      <img
        v-if="avatar"
        class="pure-home-avatar"
        :src="avatar"
        :alt="authorName"
        width="112"
        height="112"
        loading="eager"
        fetchpriority="high"
      >
      <div class="pure-home-intro">
        <h1 class="pure-home-name">
          {{ authorName }}
        </h1>

        <div v-if="socials.length" class="pure-home-socials" aria-label="社交平台">
          <a
            v-for="item in socials"
            :key="item.link"
            :href="item.link"
            target="_blank"
            rel="noopener noreferrer"
            :title="item.name"
            :aria-label="item.name"
            class="pure-home-social"
            :style="{
              '--pure-social-color': item.color || 'inherit',
              '--pure-social-dark-color': item.darkColor || item.color || 'inherit',
            }"
          >
            <PureSocialIcon :icon="item.icon" :scale="item.scale" />
          </a>
        </div>

        <PureQuote
          v-if="home.quote?.enable !== false"
          :server="home.quote?.server || '/quotes.json'"
          :fallback="home.quote?.fallback"
        />
      </div>
    </section>

    <div class="pure-home-content">
      <PureSection
        v-if="home.about?.paragraphs?.length"
        :title="home.about.title || '关于'"
      >
        <p
          v-for="(paragraph, index) in home.about.paragraphs"
          :key="index"
          class="pure-home-paragraph"
          v-html="paragraph"
        />
        <RouterLink
          v-if="home.about.moreLink"
          class="pure-outline-btn pure-home-more"
          :to="home.about.moreLink"
        >
          {{ home.about.moreText || '更多' }}
          <PureButtonIcon direction="ahead" />
        </RouterLink>
      </PureSection>

      <PureSection
        v-if="projects.length"
        :title="home.projects?.title || '主要'"
      >
        <div class="pure-home-projects">
          <PureProjectCard
            v-for="project in projects"
            :key="project.link"
            :project="project"
          />
        </div>
      </PureSection>

      <PureSection
        v-if="visiblePosts.length"
        :title="home.posts?.title || '文章'"
      >
        <PurePostList :posts="visiblePosts" />
        <RouterLink
          class="pure-outline-btn pure-home-more"
          :to="home.posts?.moreLink || '/posts'"
        >
          {{ home.posts?.moreText || '更多我的文章' }}
          <PureButtonIcon direction="ahead" />
        </RouterLink>
      </PureSection>
    </div>
  </main>
</template>

<style scoped>
.pure-home {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  padding-top: 0;
  padding-bottom: 2rem;
}

.pure-home-header {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.75rem;
  width: 100%;
  margin-bottom: 2.5rem;
}

.pure-home-avatar {
  width: 7rem;
  height: 7rem;
  padding: 0.25rem;
  border: 1px solid hsl(var(--pure-border));
  border-radius: 9999px;
  object-fit: cover;
  background-color: transparent;
}

.pure-home-intro {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
}

.pure-home-name {
  margin: 0;
  color: hsl(var(--pure-foreground));
  font-size: 1.875rem;
  font-weight: 700;
  line-height: 2.25rem;
}

.pure-home-socials {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 0.75rem 1.25rem;
}

.pure-home-social {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 1.5rem;
  height: 1.5rem;
  color: var(--pure-social-color);
  line-height: 1;
  transition: opacity 0.2s ease;
}

html.dark .pure-home-social {
  color: var(--pure-social-dark-color);
}

.pure-home-social:hover {
  opacity: 0.7;
}

.pure-home-content {
  display: flex;
  flex-direction: column;
  row-gap: 2.5rem;
  width: 100%;
}

.pure-home-paragraph {
  margin: 0;
  color: hsl(var(--pure-muted-foreground));
  font-size: 1rem;
  line-height: 1.5;
}

.pure-home-more {
  align-self: flex-end;
}

/* 首页文章列表沿用旧站更紧凑的间距（mobile 6px / sm 8px），与 /posts 的 16px 区分 */
.pure-home :deep(.pure-post-list) {
  gap: 0.375rem;
}

@media (min-width: 640px) {
  .pure-home :deep(.pure-post-list) {
    gap: 0.5rem;
  }
}

.pure-home-projects {
  display: grid;
  grid-template-columns: 1fr;
  gap: 0.75rem;
}

@media (min-width: 640px) {
  .pure-home-projects {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (min-width: 768px) {
  .pure-home-content {
    width: 80%;
  }
}

@media (min-width: 1024px) {
  .pure-home-content {
    width: 83.3333%;
  }
}
</style>
