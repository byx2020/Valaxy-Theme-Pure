<script lang="ts" setup>
import type { PurePost } from '../utils'

import { useLocaleTitle } from 'valaxy'
import { computed, toRef } from 'vue'
import { useI18n } from 'vue-i18n'
import { usePurePostLanguage } from '../composables'
import { formatPureReadingTime, formatPureWordCount, getTagUrl, readingMinutes, resolveHeroImage, resolvePostUrl } from '../utils'
import { resolvePurePostDateMeta, resolvePureUpdatedDateText, usePureDate } from '../utils/date'

const props = withDefaults(defineProps<{
  post: PurePost
  detailed?: boolean
  /** 列表首位卡片优先加载封面（LCP 优化） */
  priority?: boolean
}>(), {
  detailed: false,
  priority: false,
})

const { t } = useI18n()
const title = useLocaleTitle(toRef(props, 'post'))

// 精简列表保持原有「更新日期优先」的日期展示；详细卡片将日期并入标题下方的元信息行
const dateText = usePureDate(props.post.updated || props.post.date)
const publishedDateText = usePureDate(props.post.date)
const updatedDateText = usePureDate(props.post.updated)
const dateMeta = computed(() => resolvePurePostDateMeta(
  publishedDateText.value,
  resolvePureUpdatedDateText(publishedDateText.value, updatedDateText.value),
))
const dateLabel = computed(() => dateMeta.value.kind === 'edited' ? t('pure.posts.updated') : t('pure.posts.published'))
const dateDatetime = computed(() => String((dateMeta.value.kind === 'edited' ? props.post.updated : props.post.date) || ''))
const to = computed(() => resolvePostUrl(props.post))
const cover = computed(() => props.detailed ? resolveHeroImage(props.post) : '')
const minutes = computed(() => readingMinutes(props.post))
const readingTimeText = computed(() => formatPureReadingTime(minutes.value))
const wordCountText = computed(() => formatPureWordCount(props.post.wordCount))
const { languageText, showLanguage } = usePurePostLanguage(computed(() => props.post.language))
const tags = computed(() => Array.isArray(props.post.tags) ? props.post.tags : props.post.tags ? [props.post.tags] : [])
const cardStyle = computed(() => {
  if (!props.detailed || !props.post.heroImage?.color)
    return
  const color = props.post.heroImage.color
  // 对齐旧站 post-preview：仅详细的 /posts 卡片使用封面色高亮，
  // 悬停背景为封面色的 20% 透明色，文字/箭头为封面色与前景色的混合色。
  return {
    '--pure-preview-highlight': `color-mix(in srgb, ${color} 40%, hsl(var(--pure-foreground)))`,
    '--pure-preview-highlight-bg': `hsl(from ${color} h s l / 20%)`,
  }
})
</script>

<template>
  <article
    class="pure-preview-card"
    :class="{ 'is-detailed': detailed, 'has-cover': !!cover }"
    :style="cardStyle"
  >
    <img
      v-if="detailed && cover"
      class="pure-preview-cover"
      :src="cover"
      :alt="title"
      :loading="priority ? 'eager' : 'lazy'"
      :fetchpriority="priority ? 'high' : undefined"
      decoding="async"
    >
    <div class="pure-preview-inner">
      <time v-if="!detailed" class="pure-preview-date" :datetime="String(post.date || '')">
        {{ dateText }}
      </time>

      <div class="pure-preview-body">
        <div class="pure-preview-heading">
          <h2 class="pure-preview-title">
            <span v-if="post.top" class="pure-preview-pin">{{ t('pure.posts.pinned') }}</span>
            <RouterLink
              class="pure-preview-link"
              :to="to"
            >
              {{ title }}
            </RouterLink>
          </h2>

          <span class="pure-preview-arrow" aria-hidden="true">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <line x1="5" y1="12" x2="19" y2="12" class="pure-arrow-line" />
              <polyline points="12 5 19 12 12 19" class="pure-arrow-head" />
            </svg>
          </span>
        </div>

        <template v-if="detailed">
          <p v-if="post.description" class="pure-preview-desc">
            {{ post.description }}
          </p>
          <div v-if="dateMeta.text || wordCountText || readingTimeText || showLanguage" class="pure-preview-meta">
            <span v-if="dateMeta.text" class="pure-preview-meta-item">
              <span :class="dateMeta.kind === 'edited' ? 'i-ri-calendar-2-line' : 'i-ri-calendar-line'" aria-hidden="true" />
              <time :datetime="dateDatetime">{{ dateMeta.text }}</time>
              <span>{{ dateLabel }}</span>
            </span>
            <span v-if="wordCountText" class="pure-preview-meta-item">
              <span class="i-ri-file-word-line" aria-hidden="true" />
              {{ wordCountText }}
            </span>
            <span v-if="readingTimeText" class="pure-preview-meta-item">
              <span class="i-ri-time-line" aria-hidden="true" />
              {{ readingTimeText }}
            </span>
            <span v-if="showLanguage" class="pure-preview-meta-item">
              <span class="i-ri-earth-line" aria-hidden="true" />
              {{ languageText }}
            </span>
          </div>
          <ul v-if="tags.length" class="pure-preview-tags" :aria-label="t('pure.posts.tags')">
            <li v-for="tag in tags" :key="tag">
              <RouterLink class="pure-preview-tag" :to="getTagUrl(tag)">
                {{ tag }}
              </RouterLink>
            </li>
          </ul>
        </template>
      </div>
    </div>
  </article>
</template>

<style scoped>
.pure-preview-card {
  position: relative;
  display: block;
  width: 100%;
  overflow: hidden;
  border: 1px solid hsl(var(--pure-border));
  border-radius: 1rem;
  background-color: hsl(var(--pure-background));
  color: hsl(var(--pure-foreground));
  transition:
    background-color 0.25s ease-in-out,
    border-color 0.25s ease-in-out;
}

.pure-preview-card:hover {
  background-color: var(--pure-preview-highlight-bg, hsl(var(--pure-muted)));
}

.pure-preview-inner {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  padding: 0.625rem 1.25rem;
}

/* detailed：与旧站一致，移动端 px-4 py-2.5，sm 起 px-5 py-5 */
.is-detailed .pure-preview-inner {
  padding: 0.625rem 1rem;
}

.is-detailed.has-cover .pure-preview-inner {
  padding-top: 6rem;
}

.pure-preview-date {
  min-width: 95px;
  color: hsl(var(--pure-muted-foreground));
  font-size: 0.75rem;
  line-height: 1rem;
  white-space: nowrap;
}

.pure-preview-body {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 0.25rem;
  min-width: 0;
}

.pure-preview-heading {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.75rem;
  width: 100%;
}

.pure-preview-title {
  flex: 1;
  min-width: 0;
  margin: 0;
  color: inherit;
  font-size: 1rem;
  font-weight: 400;
  line-height: 1.5rem;
}

/* 仅详细文章列表卡片（/posts 分页与标签文章列表）放大加粗标题；
 * 首页、归档等精简卡片保持 1rem / 400，不受影响 */
.is-detailed .pure-preview-title {
  font-size: 1.125rem;
  font-weight: 600;
  line-height: 1.75rem;
}

.pure-preview-pin {
  margin-inline-end: 0.25rem;
  color: hsl(var(--pure-primary));
}

.pure-preview-link {
  color: inherit;
  text-decoration: none;
}

.pure-preview-link::after {
  position: absolute;
  inset: 0;
  z-index: 1;
  content: '';
  border-radius: 1rem;
}

.pure-preview-card:hover .pure-preview-title,
.pure-preview-card:hover .pure-preview-link {
  color: var(--pure-preview-highlight, hsl(var(--pure-primary)));
}

.pure-preview-card:focus-within {
  outline: 2px solid var(--pure-preview-highlight, hsl(var(--pure-primary)));
  outline-offset: 2px;
}

.pure-preview-arrow {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  margin-block: 0.25rem;
  color: hsl(var(--pure-muted-foreground));
  transition: color 0.25s ease;
}

.pure-preview-card:hover .pure-preview-arrow {
  color: var(--pure-preview-highlight, hsl(var(--pure-primary)));
}

.pure-arrow-line {
  transform: translateX(1rem) scaleX(0);
  transform-origin: center;
  transition: transform 0.3s ease-in-out;
}

.pure-arrow-head {
  transform: translateX(0);
  transition: transform 0.3s ease-in-out;
}

.pure-preview-card:hover .pure-arrow-line {
  transform: translateX(0.25rem) scaleX(1);
}

.pure-preview-card:hover .pure-arrow-head {
  transform: translateX(0.25rem);
}

.pure-preview-desc {
  margin: 0;
  color: hsl(var(--pure-muted-foreground));
  font-size: 0.875rem;
  line-height: 1.5;
  display: -webkit-box;
  overflow: hidden;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}

.pure-preview-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.25rem 1rem;
  padding: 0.5rem 0;
  color: hsl(var(--pure-muted-foreground));
  font-size: 0.75rem;
  line-height: 1.5rem;
}

.pure-preview-meta-item {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  white-space: nowrap;
}

.pure-preview-meta-item > [class^='i-ri-'] {
  font-size: 1.125rem;
}

.pure-preview-tags {
  position: relative;
  z-index: 2;
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin: 0.25rem 0 0;
  padding: 0;
  list-style: none;
}

.pure-preview-tag {
  display: inline-flex;
  align-items: center;
  padding: 0.125rem 0.625rem;
  border: 1px solid hsl(var(--pure-border));
  border-radius: 9999px;
  color: hsl(var(--pure-foreground));
  font-size: 0.75rem;
  line-height: 1.25rem;
  text-decoration: none;
  transition:
    color 0.2s ease,
    border-color 0.2s ease,
    background-color 0.2s ease;
}

.pure-preview-card:hover .pure-preview-tag {
  background-color: var(--pure-preview-highlight-bg, hsl(var(--pure-muted)));
}

.pure-preview-tag:hover {
  border-color: var(--pure-preview-highlight, hsl(var(--pure-primary)));
  color: var(--pure-preview-highlight, hsl(var(--pure-primary)));
  background-color: hsl(var(--pure-card));
}

.pure-preview-cover {
  position: absolute;
  top: 0;
  right: 0;
  z-index: 0;
  width: 60%;
  height: 100%;
  object-fit: cover;
  opacity: 0.5;
  -webkit-mask-image: linear-gradient(to right, transparent 0%, #000 100%);
  mask-image: linear-gradient(to right, transparent 0%, #000 100%);
  transition: opacity 0.3s ease;
}

.pure-preview-card:hover .pure-preview-cover {
  opacity: 0.7;
}

@media (min-width: 640px) {
  .pure-preview-card:not(.is-detailed) .pure-preview-inner {
    flex-direction: row;
    align-items: center;
    gap: 0.5rem;
  }

  .is-detailed .pure-preview-inner {
    padding: 1.25rem;
  }

  .pure-preview-desc {
    -webkit-line-clamp: 3;
  }
}

/* 桌面端带封面的详细卡片：标题、摘要、元信息与标签限制在左侧 60%，右侧 40% 留给封面与箭头；
 * 标题按正常规则自然换行，不使用 text-wrap: balance，避免两行标题被强行拉成相近字数 */
@media (min-width: 768px) {
  .is-detailed.has-cover .pure-preview-title,
  .is-detailed.has-cover .pure-preview-desc,
  .is-detailed.has-cover .pure-preview-meta,
  .is-detailed.has-cover .pure-preview-tags {
    max-width: 60%;
  }
}

@media (max-width: 767px) {
  .pure-preview-cover {
    right: auto;
    left: 0;
    width: 100%;
    height: 66.6667%;
    -webkit-mask-image: linear-gradient(to top, transparent 0%, #000 100%);
    mask-image: linear-gradient(to top, transparent 0%, #000 100%);
  }
}
</style>
