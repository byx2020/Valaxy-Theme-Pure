<script lang="ts" setup>
import type { PureTocHeader } from '../types'
import { useFrontmatter, useOutline } from 'valaxy'
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useThemeConfig } from '../composables'

const props = withDefaults(defineProps<{
  showTitle?: boolean
  /** 可选：由父组件传入的目录项；未传时读取当前页面 outline */
  headers?: PureTocHeader[]
}>(), {
  showTitle: true,
})

const emit = defineEmits<{
  select: []
}>()

const { headers: outlineHeaders } = useOutline()
const fm = useFrontmatter()
const themeConfig = useThemeConfig()
const { t } = useI18n()
const headers = computed<PureTocHeader[]>(() => props.headers ?? outlineHeaders.value)
const tocEnabled = computed(() => themeConfig.value.toc?.enable !== false && fm.value?.toc !== false)
const tocTitle = computed(() => themeConfig.value.toc?.title || t('pure.toc.title'))

interface FlatHeader extends PureTocHeader {
  depth: number
}

interface TocHeadingState {
  inView: boolean
  progress: number
}

function flatten(items: PureTocHeader[], depth = 0, result: FlatHeader[] = []) {
  for (const item of items) {
    const flatItem: FlatHeader = { ...item, depth }
    result.push(flatItem)
    if (item.children?.length)
      flatten(item.children, depth + 1, result)
  }
  return result
}

const flatHeaders = computed(() => flatten(headers.value || []))
const minLevel = computed(() => Math.min(...flatHeaders.value.map(item => item.level), 6))
const headingStates = ref<Record<string, TocHeadingState>>({})

function getHeading(link: string) {
  const id = decodeURIComponent(link.replace(/^#/, ''))
  return document.getElementById(id)
}

function clampProgress(value: number) {
  return Math.min(1, Math.max(0, value))
}

function stateFor(link: string): TocHeadingState {
  return headingStates.value[link] ?? { inView: false, progress: 0 }
}

function progressFor(link: string) {
  return stateFor(link).progress
}

function isInView(link: string) {
  return stateFor(link).inView
}

function isRead(link: string) {
  const state = stateFor(link)
  return !state.inView && state.progress === 1
}

function isActiveStart(index: number) {
  const item = flatHeaders.value[index]
  if (!item || !isInView(item.link))
    return false
  if (index === 0)
    return true
  const previous = flatHeaders.value[index - 1]
  return !previous || !isInView(previous.link)
}

function isActiveEnd(index: number) {
  const item = flatHeaders.value[index]
  if (!item || !isInView(item.link))
    return false
  const next = flatHeaders.value[index + 1]
  return !next || !isInView(next.link)
}

function updateTocState() {
  const items = flatHeaders.value
  if (!items.length || typeof document === 'undefined') {
    headingStates.value = {}
    return
  }

  const entries = items.map(item => ({ item, el: getHeading(item.link) }))
  const firstEl = entries.find(entry => entry.el)?.el
  if (!firstEl) {
    headingStates.value = {}
    return
  }

  // 与上游 TOC 保持一致：以章节标题到下一章节标题（末节到正文末尾 + 127px）为区间，
  // 进度 = 当前视口已越过该区间的比例；区间与视口相交即视为当前可视章节。
  const viewportHeight = window.innerHeight
  const scrollY = window.scrollY
  const contentEl = firstEl.closest<HTMLElement>('.markdown-body')
    ?? document.querySelector<HTMLElement>('.markdown-body')
  const contentBottom = contentEl
    ? contentEl.getBoundingClientRect().top + scrollY + contentEl.offsetHeight + 127
    : document.documentElement.scrollHeight

  const nextStates: Record<string, TocHeadingState> = {}
  entries.forEach(({ item, el }, index) => {
    if (!el) {
      nextStates[item.link] = { inView: false, progress: 0 }
      return
    }

    const rangeStart = el.getBoundingClientRect().top
    let nextTop = contentBottom
    for (let i = index + 1; i < entries.length; i++) {
      const nextEl = entries[i]!.el
      if (nextEl) {
        nextTop = nextEl.getBoundingClientRect().top + scrollY
        break
      }
    }
    const rangeEnd = nextTop - scrollY - el.offsetHeight
    const rangeHeight = rangeEnd - rangeStart
    const progress = rangeHeight > 0
      ? clampProgress((viewportHeight - rangeStart) / rangeHeight)
      : (rangeStart <= viewportHeight ? 1 : 0)

    nextStates[item.link] = {
      inView: rangeStart < viewportHeight && rangeEnd > 0,
      progress,
    }
  })

  headingStates.value = nextStates
}

let rafId = 0
function onScroll() {
  if (rafId)
    return
  rafId = requestAnimationFrame(() => {
    rafId = 0
    updateTocState()
  })
}

function onClick(link: string) {
  const el = getHeading(link)
  if (el) {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' })
  }
  emit('select')
}

watch(flatHeaders, () => {
  nextTick(updateTocState)
})

onMounted(() => {
  updateTocState()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll)
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onScroll)
  if (rafId)
    cancelAnimationFrame(rafId)
})
</script>

<template>
  <nav v-if="flatHeaders.length && tocEnabled" class="pure-toc" :aria-label="t('pure.toc.ariaLabel')">
    <div v-if="props.showTitle" class="pure-toc-title">
      {{ tocTitle }}
    </div>
    <ul class="pure-toc-list">
      <li
        v-for="(item, index) in flatHeaders"
        :key="item.link"
        class="pure-toc-item"
      >
        <div class="pure-toc-item-inner">
          <span
            class="pure-toc-progress"
            :class="{
              'is-active': isInView(item.link),
              'is-read': isRead(item.link),
            }"
            :style="{ height: `${progressFor(item.link) * 90}%` }"
            aria-hidden="true"
          />
          <a
            :href="item.link"
            class="pure-toc-link"
            :class="{
              'is-active': isInView(item.link),
              'is-active-start': isActiveStart(index),
              'is-active-end': isActiveEnd(index),
            }"
            :style="{ paddingLeft: `${item.level > minLevel ? 1.75 : 0.75}rem` }"
            @click.prevent="onClick(item.link)"
          >
            {{ item.title }}
          </a>
        </div>
      </li>
    </ul>
  </nav>
</template>

<style scoped>
.pure-toc {
  width: 100%;
  font-size: 1rem;
  line-height: 1.5;
}

.pure-toc-title {
  margin-bottom: 1rem;
  color: hsl(var(--pure-foreground));
  font-size: 1rem;
  font-weight: 600;
  line-height: 1.5rem;
}

.pure-toc-list {
  margin: 0;
  padding: 0;
  list-style: none;
}

.pure-toc-item {
  margin: 0;
}

.pure-toc-item-inner {
  position: relative;
  display: flow-root;
}

.pure-toc-progress {
  position: absolute;
  top: 5%;
  left: 0;
  width: 2px;
  border-radius: 0.25rem;
  background-color: transparent;
  pointer-events: none;
  transition:
    height 0.15s linear,
    background-color 0.3s ease;
}

.pure-toc-progress.is-active {
  background-color: hsl(var(--pure-primary));
}

.pure-toc-progress.is-read {
  background-color: hsl(var(--pure-input));
}

.pure-toc-link {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  overflow: hidden;
  margin-left: 0.5rem;
  padding: 0.25rem 0.75rem;
  color: hsl(var(--pure-foreground) / 0.75);
  font-size: 1rem;
  font-weight: 400;
  line-height: 1.5rem;
  text-decoration: none;
  transition:
    color 0.15s ease,
    background-color 0.15s ease,
    border-radius 0.15s ease;
}

.pure-toc-link:hover {
  color: hsl(var(--pure-foreground));
}

.pure-toc-link.is-active {
  background-color: hsl(var(--pure-muted));
  color: hsl(var(--pure-primary));
  font-weight: 500;
}

.pure-toc-link.is-active-start {
  border-top-left-radius: 1rem;
  border-top-right-radius: 1rem;
}

.pure-toc-link.is-active-end {
  border-bottom-left-radius: 1rem;
  border-bottom-right-radius: 1rem;
}

.pure-toc-link:focus-visible {
  outline: 2px solid hsl(var(--pure-primary));
  outline-offset: 2px;
}

@media (prefers-reduced-motion: reduce) {
  .pure-toc-progress,
  .pure-toc-link {
    transition: none;
  }
}
</style>
