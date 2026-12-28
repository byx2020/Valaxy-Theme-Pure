<script lang="ts" setup>
import type { PurePost } from '../utils'

import { useLocaleTitle, useSiteConfig } from 'valaxy'
import { computed, onBeforeUnmount, onMounted, ref, toRef } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute } from 'vue-router'
import { usePurePostLanguage, useThemeConfig } from '../composables'
import { formatPureReadingTime, formatPureWordCount, getTagUrl, readingMinutes, resolveHeroImage, toText } from '../utils'
import { formatPureDate, resolvePurePostDateMeta, resolvePureUpdatedDateText } from '../utils/date'

const props = defineProps<{
  frontmatter: PurePost
}>()

const route = useRoute()
const siteConfig = useSiteConfig()
const { t } = useI18n()
const title = useLocaleTitle(toRef(props, 'frontmatter'))
const cover = computed(() => resolveHeroImage({ ...props.frontmatter, path: route.path }))
const timezone = computed(() => siteConfig.value.timezone || 'Asia/Shanghai')
const themeConfig = useThemeConfig()
const dateText = computed(() => formatPureDate(props.frontmatter.date, timezone.value, themeConfig.value.dateFormat))
const updatedText = computed(() => resolvePureUpdatedDateText(
  dateText.value,
  formatPureDate(props.frontmatter.updated, timezone.value, themeConfig.value.dateFormat),
))
// 存在独立的更新日期时默认展示更新日期；点击日期可在更新日期与发布日期之间来回切换
const showPublishedDate = ref(false)
const dateMeta = computed(() => resolvePurePostDateMeta(dateText.value, updatedText.value, showPublishedDate.value))
const dateLabel = computed(() => dateMeta.value.kind === 'edited' ? t('pure.posts.updated') : t('pure.posts.published'))
const dateToggleHint = computed(() => dateMeta.value.kind === 'edited' ? t('pure.posts.showPublishedDate') : t('pure.posts.showEditedDate'))
const dateDatetime = computed(() => {
  const raw = dateMeta.value.kind === 'edited' ? props.frontmatter.updated : props.frontmatter.date
  return String(raw || '')
})
function toggleDate() {
  if (dateMeta.value.togglable)
    showPublishedDate.value = !showPublishedDate.value
}
const showPageInfo = computed(() => {
  const draft = (props.frontmatter as { draft?: boolean }).draft
  return Boolean(siteConfig.value.comment?.enable) && props.frontmatter.comment !== false && !draft
})
const minutes = computed(() => readingMinutes(props.frontmatter))
const readingTimeText = computed(() => formatPureReadingTime(minutes.value))
const wordCountText = computed(() => formatPureWordCount(props.frontmatter.wordCount))
const { languageText, showLanguage } = usePurePostLanguage(computed(() => props.frontmatter.language))
const tags = computed(() => {
  const value = props.frontmatter.tags
  return Array.isArray(value) ? value : value ? [value] : []
})

// 封面模糊背景随滚动渐隐：对齐旧站 Hero 的三段式透明度
const blurOpacity = ref(0.6)

function updateBlurOpacity() {
  const viewportHeight = window.innerHeight
  const scrollY = window.scrollY
  if (scrollY >= (viewportHeight * 3) / 9)
    blurOpacity.value = 0.15
  else if (scrollY >= (viewportHeight * 2) / 9)
    blurOpacity.value = 0.3
  else if (scrollY >= viewportHeight / 9)
    blurOpacity.value = 0.45
  else
    blurOpacity.value = 0.6
}

onMounted(() => {
  updateBlurOpacity()
  window.addEventListener('scroll', updateBlurOpacity, { passive: true })
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', updateBlurOpacity)
})
</script>

<template>
  <header class="pure-post-header">
    <div v-if="cover" class="pure-hero">
      <img
        class="pure-hero-img"
        :src="cover"
        :alt="toText(frontmatter.heroImage?.alt || title)"
        fetchpriority="high"
        loading="eager"
        decoding="async"
      >
      <img
        class="pure-hero-blur"
        :src="cover"
        alt=""
        aria-hidden="true"
        fetchpriority="high"
        loading="eager"
        :style="{ opacity: blurOpacity }"
      >
    </div>

    <div class="pure-post-meta">
      <span class="pure-post-meta-item">
        <span :class="dateMeta.kind === 'edited' ? 'i-ri-calendar-2-line' : 'i-ri-calendar-line'" aria-hidden="true" />
        <button
          v-if="dateMeta.togglable"
          type="button"
          class="pure-post-date-toggle"
          :title="dateToggleHint"
          :aria-label="`${dateMeta.text} ${dateLabel}，${dateToggleHint}`"
          @click="toggleDate"
        >
          <time :datetime="dateDatetime">{{ dateMeta.text }}</time>
          <span>{{ dateLabel }}</span>
        </button>
        <template v-else>
          <time :datetime="dateDatetime">{{ dateMeta.text }}</time>
          <span>{{ dateLabel }}</span>
        </template>
      </span>
      <span v-if="wordCountText" class="pure-post-meta-item">
        <span class="i-ri-file-word-line" aria-hidden="true" />
        {{ wordCountText }}
      </span>
      <span v-if="readingTimeText" class="pure-post-meta-item">
        <span class="i-ri-time-line" aria-hidden="true" />
        {{ readingTimeText }}
      </span>
      <span v-if="showLanguage" class="pure-post-meta-item">
        <span class="i-ri-earth-line" aria-hidden="true" />
        {{ languageText }}
      </span>
      <span v-if="tags.length" class="pure-post-meta-item pure-post-tags">
        <span class="i-ri-hashtag" aria-hidden="true" />
        <template v-for="(tag, index) in tags" :key="tag">
          <RouterLink class="pure-post-tag" :to="getTagUrl(tag)">
            {{ tag }}
          </RouterLink>
          <span v-if="index < tags.length - 1" aria-hidden="true">/</span>
        </template>
      </span>
    </div>

    <h1 class="pure-post-title">
      {{ title }}
    </h1>

    <div class="pure-post-desc">
      <blockquote v-if="frontmatter.description">
        <q>{{ frontmatter.description }}</q>
      </blockquote>
      <PurePageInfo v-if="showPageInfo" />
      <slot name="description" />
    </div>

    <div class="pure-post-divider" aria-hidden="true" />
  </header>
</template>

<style scoped>
.pure-post-header {
  width: 100%;
}

.pure-hero {
  position: relative;
  margin-bottom: 1.5rem;
}

.pure-hero-img {
  position: relative;
  z-index: 1;
  display: block;
  width: 100%;
  max-width: 65ch;
  height: auto;
  border-radius: 1rem;
  object-fit: contain;
}

.pure-hero-blur {
  position: absolute;
  top: 1rem;
  right: 0;
  z-index: 0;
  width: 100%;
  max-width: 65ch;
  height: 100%;
  border-radius: 1.5rem;
  object-fit: cover;
  opacity: 0.6;
  filter: blur(24px);
  pointer-events: none;
}

.pure-post-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1rem;
  color: hsl(var(--pure-muted-foreground));
  font-size: 0.75rem;
  line-height: 1.5rem;
}

.pure-post-meta-item {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
}

.pure-post-meta-item > [class^='i-ri-'] {
  font-size: 1.125rem;
}

.pure-post-date-toggle {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  padding: 0;
  color: inherit;
  font: inherit;
  line-height: inherit;
  background: none;
  border: 0;
  border-radius: 0.25rem;
  cursor: pointer;
}

.pure-post-date-toggle:hover {
  color: hsl(var(--pure-primary));
}

.pure-post-date-toggle:focus-visible {
  outline: 2px solid hsl(var(--pure-primary));
  outline-offset: 2px;
}

.pure-post-tags {
  flex-wrap: wrap;
}

.pure-post-tag {
  color: inherit;
  text-decoration: none;
}

.pure-post-tag:hover {
  color: hsl(var(--pure-primary));
  text-decoration: underline;
  text-underline-offset: 4px;
}

.pure-post-title {
  margin: 1.5rem 0 0.5rem;
  color: hsl(var(--pure-foreground));
  /* 文章标题位于 .markdown-body 之外，显式声明与正文一致的系统字体优先栈，确保跟随用户当前系统字体 */
  font-family: var(--va-font-family-base);
  font-size: 1.5rem;
  font-weight: 500;
  line-height: 2rem;
}

.pure-post-desc {
  margin-top: 0.75rem;
  font-style: italic;
}

.pure-post-desc blockquote {
  margin: 0;
  color: hsl(var(--pure-muted-foreground));
  font-size: 0.875rem;
  line-height: 1.5;
}

.pure-post-divider {
  width: 50%;
  margin-top: 1rem;
  border-top: 1px solid hsl(var(--pure-border));
}

@media (min-width: 640px) {
  .pure-post-title {
    margin-top: 1.5rem;
    font-size: 1.875rem;
    line-height: 2.25rem;
  }

  .pure-post-divider {
    width: 33.3333%;
    margin-top: 1.5rem;
  }
}

@media (max-width: 640px) {
  .pure-post-divider {
    margin-inline: auto;
  }
}
</style>
