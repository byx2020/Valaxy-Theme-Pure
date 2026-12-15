<script lang="ts" setup>
import type { PurePost } from '../utils'

import { computed } from 'vue'
import { getTagUrl, readingMinutes, resolveHeroImage, resolvePostUrl, toText } from '../utils'
import { usePureDate } from '../utils/date'

const props = withDefaults(defineProps<{
  post: PurePost
  detailed?: boolean
}>(), {
  detailed: false,
})

const dateText = usePureDate(props.post.updated || props.post.date)
const to = computed(() => resolvePostUrl(props.post))
const cover = computed(() => props.detailed ? resolveHeroImage(props.post) : '')
const minutes = computed(() => readingMinutes(props.post))
const tags = computed(() => Array.isArray(props.post.tags) ? props.post.tags : props.post.tags ? [props.post.tags] : [])
const cardStyle = computed(() => {
  const color = props.post.heroImage?.color
  return color ? { '--pure-preview-color': color } : undefined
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
      :alt="toText(post.title)"
      loading="lazy"
      decoding="async"
    >
    <div class="pure-preview-inner">
      <time class="pure-preview-date" :datetime="String(post.date || '')">
        {{ dateText }}
      </time>

      <div class="pure-preview-main">
        <h2 class="pure-preview-title">
          <span v-if="post.top" class="pure-preview-pin">置顶</span>
          <RouterLink
            class="pure-preview-link"
            :to="to"
          >
            {{ post.title }}
          </RouterLink>
        </h2>

        <template v-if="detailed">
          <p v-if="post.description" class="pure-preview-desc">
            {{ post.description }}
          </p>
          <div v-if="minutes || post.language" class="pure-preview-meta">
            <span v-if="minutes" class="pure-preview-meta-item">
              <span class="i-ri-time-line" aria-hidden="true" />
              {{ minutes }} min
            </span>
            <span v-if="post.language" class="pure-preview-meta-item">
              <span class="i-ri-earth-line" aria-hidden="true" />
              {{ post.language }}
            </span>
          </div>
          <ul v-if="tags.length" class="pure-preview-tags" aria-label="标签">
            <li v-for="tag in tags" :key="tag">
              <RouterLink class="pure-preview-tag" :to="getTagUrl(tag)">
                {{ tag }}
              </RouterLink>
            </li>
          </ul>
        </template>
      </div>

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
  background-color: color-mix(in srgb, var(--pure-preview-color, hsl(var(--pure-primary))) 16%, hsl(var(--pure-muted)));
}

.pure-preview-inner {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  padding: 0.625rem 1.25rem;
}

.is-detailed .pure-preview-inner {
  padding-top: 1.25rem;
  padding-bottom: 1.25rem;
}

.pure-preview-date {
  color: hsl(var(--pure-muted-foreground));
  font-size: 0.75rem;
  line-height: 1rem;
  white-space: nowrap;
}

.pure-preview-main {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 0.5rem;
  min-width: 0;
}

.pure-preview-title {
  margin: 0;
  color: inherit;
  font-size: 1rem;
  font-weight: 400;
  line-height: 1.5rem;
}

.is-detailed .pure-preview-title {
  font-weight: 500;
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
  color: var(--pure-preview-color, hsl(var(--pure-primary)));
}

.pure-preview-card:focus-within {
  outline: 2px solid var(--pure-preview-color, hsl(var(--pure-primary)));
  outline-offset: 2px;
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
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 0;
  color: hsl(var(--pure-muted-foreground));
  font-size: 0.875rem;
  font-style: italic;
  line-height: 1rem;
}

.pure-preview-meta-item {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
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

.pure-preview-tag:hover {
  border-color: var(--pure-preview-color, hsl(var(--pure-primary)));
  color: var(--pure-preview-color, hsl(var(--pure-primary)));
  background-color: hsl(var(--pure-card));
}

.pure-preview-arrow {
  position: absolute;
  top: 50%;
  right: 1.25rem;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-top: -0.5rem;
  color: hsl(var(--pure-muted-foreground));
  transition: color 0.25s ease;
}

.pure-preview-card:hover .pure-preview-arrow {
  color: var(--pure-preview-color, hsl(var(--pure-primary)));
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

.is-detailed {
  min-height: 0;
}

.is-detailed.has-cover .pure-preview-inner {
  padding-right: min(45%, 16rem);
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

@media (max-width: 640px) {
  .is-detailed.has-cover .pure-preview-inner {
    padding-right: 1rem;
    padding-top: 1rem;
  }

  .is-detailed .pure-preview-date {
    margin-bottom: 0.25rem;
  }

  .pure-preview-cover {
    top: auto;
    bottom: 0;
    width: 100%;
    height: 40%;
    opacity: 0.35;
    -webkit-mask-image: linear-gradient(to top, transparent 0%, #000 100%);
    mask-image: linear-gradient(to top, transparent 0%, #000 100%);
  }

  .pure-preview-card:hover .pure-preview-cover {
    opacity: 0.5;
  }
}

@media (min-width: 640px) {
  .pure-preview-inner {
    flex-direction: row;
    align-items: center;
    gap: 1rem;
  }

  .pure-preview-main {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }

  .is-detailed .pure-preview-main {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.25rem;
  }

  .pure-preview-title {
    flex: 1;
  }

  .pure-preview-arrow {
    position: static;
    margin-top: 0;
  }
}
</style>
