<script lang="ts" setup>
import type { PureHomeSocial } from '../types'
import type { PurePost } from '../utils'

import { usePostList, useSiteConfig } from 'valaxy'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useThemeConfig } from '../composables'
import { isExternalLink, isPostHiddenOnPage, resolvePureSectionTitleWidth } from '../utils'
import PureHomeAvatar from './PureHomeAvatar.vue'
import PureSocialIcon from './PureSocialIcon.vue'

const siteConfig = useSiteConfig()
const themeConfig = useThemeConfig()
const posts = usePostList()
const { t } = useI18n()

const home = computed(() => themeConfig.value.home || {})
const avatar = computed(() => home.value.avatar || siteConfig.value.author?.avatar || '')
const authorName = computed(() => home.value.author || siteConfig.value.author?.name || siteConfig.value.title)
const socials = computed<PureHomeSocial[]>(() => {
  if (Array.isArray(home.value.socials))
    return home.value.socials
  return (siteConfig.value.social || []).map(item => ({
    name: item.name,
    link: item.link,
    icon: item.icon,
    color: item.color,
  }))
})
const visiblePosts = computed(() => {
  const limit = home.value.posts?.limit ?? 9
  return posts.value
    .filter((post: PurePost) => !isPostHiddenOnPage(post, 'home'))
    .slice(0, limit)
})
const projects = computed(() => home.value.projects?.items || [])
const sites = computed(() => home.value.sites?.items || [])
const sectionTitleWidth = computed(() => `${resolvePureSectionTitleWidth(home.value.sectionTitleWidth)}px`)
</script>

<template>
  <main class="pure-home" :style="{ '--pure-section-title-width': sectionTitleWidth }">
    <section class="pure-home-header">
      <PureHomeAvatar
        v-if="avatar"
        :src="avatar"
        :animated-src="home.avatarAnimated"
        :animated-src-small="home.avatarAnimatedSmall"
        :alt="authorName"
      />
      <div class="pure-home-intro">
        <h1 class="pure-home-name">
          {{ authorName }}
        </h1>

        <div v-if="socials.length" class="pure-home-socials" :aria-label="t('pure.home.socials')">
          <a
            v-for="item in socials"
            :key="item.link"
            :href="item.link"
            target="_blank"
            rel="noopener noreferrer"
            :title="item.name"
            :aria-label="item.name"
            class="pure-home-social"
            :class="{ 'pure-home-social-flip': item.flip }"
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
          :refresh="home.quote?.refresh"
        />
      </div>
    </section>

    <div class="pure-home-content">
      <PureSection
        v-if="home.about?.paragraphs?.length"
        :title="home.about.title || t('pure.home.about')"
      >
        <p
          v-for="(paragraph, index) in home.about.paragraphs"
          :key="index"
          class="pure-home-paragraph"
          v-html="paragraph"
        />
        <a
          v-if="home.about.moreLink && isExternalLink(home.about.moreLink)"
          class="pure-outline-btn pure-home-more"
          :href="home.about.moreLink"
          target="_blank"
          rel="noopener noreferrer"
        >
          {{ home.about.moreText || t('pure.common.more') }}
          <PureButtonIcon direction="ahead" />
        </a>
        <RouterLink
          v-else-if="home.about.moreLink"
          class="pure-outline-btn pure-home-more"
          :to="home.about.moreLink"
        >
          {{ home.about.moreText || t('pure.common.more') }}
          <PureButtonIcon direction="ahead" />
        </RouterLink>
      </PureSection>

      <PureSection
        v-if="projects.length"
        :title="home.projects?.title || t('pure.home.projects')"
      >
        <div class="pure-home-projects">
          <PureProjectCard
            v-for="(project, index) in projects"
            :key="project.link"
            :project="project"
            :priority="index === 0"
          />
        </div>
      </PureSection>

      <PureSection
        v-if="visiblePosts.length"
        :title="home.posts?.title || t('pure.home.posts')"
      >
        <PurePostList :posts="visiblePosts" />
        <a
          v-if="home.posts?.moreLink && isExternalLink(home.posts.moreLink)"
          class="pure-outline-btn pure-home-more"
          :href="home.posts.moreLink"
          target="_blank"
          rel="noopener noreferrer"
        >
          {{ home.posts?.moreText || t('pure.home.morePosts') }}
          <PureButtonIcon direction="ahead" />
        </a>
        <RouterLink
          v-else
          class="pure-outline-btn pure-home-more"
          :to="home.posts?.moreLink || '/posts'"
        >
          {{ home.posts?.moreText || t('pure.home.morePosts') }}
          <PureButtonIcon direction="ahead" />
        </RouterLink>
      </PureSection>

      <PureSection
        v-if="sites.length"
        :title="home.sites?.title || t('pure.home.sites')"
      >
        <div class="pure-home-sites">
          <PureSiteCard
            v-for="site in sites"
            :key="site.link"
            :site="site"
          />
        </div>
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

/* 按配置为单个社交图标启用周期性左右镜像翻转（8s 周期：翻转 0.8s、镜像停留 3.2s、翻回 0.8s、正常停留 3.2s） */
.pure-home-social-flip {
  transform-origin: center;
  animation: pure-home-social-flip 8s ease-in-out infinite;
}

@keyframes pure-home-social-flip {
  0%,
  60%,
  100% {
    transform: scaleX(1);
  }

  10%,
  50% {
    transform: scaleX(-1);
  }
}

@media (prefers-reduced-motion: reduce) {
  .pure-home-social-flip {
    animation: none;
  }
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

.pure-home-sites {
  display: grid;
  grid-template-columns: 1fr;
  gap: 0.75rem;
}

@media (min-width: 640px) {
  .pure-home-sites {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    column-gap: 1rem;
    row-gap: 1rem;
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
