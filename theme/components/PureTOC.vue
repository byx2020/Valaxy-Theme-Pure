<script lang="ts" setup>
import type { MenuItem } from 'valaxy'
import { useOutline } from 'valaxy'
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'

const props = withDefaults(defineProps<{
  showTitle?: boolean
  /** 可选：由父组件传入的目录项；未传时读取当前页面 outline */
  headers?: MenuItem[]
}>(), {
  showTitle: true,
})

const emit = defineEmits<{
  select: []
}>()

const { headers: outlineHeaders } = useOutline()
const headers = computed(() => props.headers ?? outlineHeaders.value)
const activeHash = ref('')
const progressMap = ref<Record<string, number>>({})

interface FlatHeader extends MenuItem {
  depth: number
}

function flatten(items: MenuItem[], depth = 0, result: FlatHeader[] = []) {
  for (const item of items) {
    result.push({ ...item, depth })
    if (item.children?.length)
      flatten(item.children, depth + 1, result)
  }
  return result
}

const flatHeaders = computed(() => flatten(headers.value || []))
const minLevel = computed(() => Math.min(...flatHeaders.value.map(item => item.level), 6))

function getHeading(link: string) {
  const id = decodeURIComponent(link.replace(/^#/, ''))
  return document.getElementById(id)
}

function clampProgress(value: number) {
  return Math.min(1, Math.max(0, value))
}

function updateTocState() {
  const items = flatHeaders.value
  if (!items.length || typeof document === 'undefined') {
    activeHash.value = ''
    progressMap.value = {}
    return
  }

  const entries = items
    .map(item => ({ item, el: getHeading(item.link) }))
    .filter((entry): entry is { item: FlatHeader, el: HTMLElement } => Boolean(entry.el))
  if (!entries.length) {
    activeHash.value = ''
    progressMap.value = {}
    return
  }

  const readingLine = 120
  const contentEl = document.querySelector<HTMLElement>('.markdown-body')
  const contentBottom = contentEl ? contentEl.getBoundingClientRect().bottom : window.innerHeight
  const tops = entries.map(entry => entry.el.getBoundingClientRect().top)

  let current = ''
  const nextProgress: Record<string, number> = {}
  entries.forEach(({ item }, index) => {
    const top = tops[index]!
    if (top <= readingLine)
      current = item.link

    const nextTop = index < entries.length - 1 ? tops[index + 1]! : contentBottom
    const sectionHeight = nextTop - top
    nextProgress[item.link] = sectionHeight > 0
      ? clampProgress((readingLine - top) / sectionHeight)
      : (readingLine >= top ? 1 : 0)
  })

  activeHash.value = current || items[0]!.link
  progressMap.value = nextProgress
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

function progressFor(link: string) {
  return progressMap.value[link] ?? 0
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
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  if (rafId)
    cancelAnimationFrame(rafId)
})
</script>

<template>
  <nav v-if="flatHeaders.length" class="pure-toc" aria-label="文章目录">
    <div v-if="props.showTitle" class="pure-toc-title">
      目录
    </div>
    <ul class="pure-toc-list">
      <li
        v-for="item in flatHeaders"
        :key="item.link"
        class="pure-toc-item"
      >
        <a
          :href="item.link"
          class="pure-toc-link"
          :class="{ 'is-active': activeHash === item.link }"
          :style="{
            'paddingLeft': `${(item.level - minLevel) * 0.75 + 0.5}rem`,
            '--pure-toc-progress': String(progressFor(item.link)),
          }"
          @click.prevent="onClick(item.link)"
        >
          {{ item.title }}
        </a>
      </li>
    </ul>
  </nav>
</template>

<style scoped>
.pure-toc {
  width: 100%;
  font-size: 0.875rem;
  line-height: 1.4;
}

.pure-toc-title {
  margin-bottom: 0.75rem;
  color: hsl(var(--pure-foreground));
  font-weight: 500;
}

.pure-toc-list {
  margin: 0;
  padding: 0;
  list-style: none;
  border-left: 1px solid hsl(var(--pure-border));
}

.pure-toc-item {
  margin: 0;
}

.pure-toc-link {
  display: block;
  position: relative;
  padding-top: 0.25rem;
  padding-bottom: 0.25rem;
  padding-right: 0.25rem;
  color: hsl(var(--pure-muted-foreground));
  text-decoration: none;
  transition:
    color 0.2s ease,
    background-color 0.2s ease;
}

.pure-toc-link::before {
  position: absolute;
  top: 5%;
  left: -1px;
  width: 2px;
  height: calc(var(--pure-toc-progress, 0) * 90%);
  border-radius: 9999px;
  background-color: hsl(var(--pure-muted-foreground) / 0.35);
  content: '';
  pointer-events: none;
  transition:
    height 0.15s linear,
    background-color 0.2s ease;
}

.pure-toc-link:hover {
  color: hsl(var(--pure-foreground));
}

.pure-toc-link.is-active {
  border-radius: 0 0.5rem 0.5rem 0;
  background-color: hsl(var(--pure-primary) / 0.1);
  color: hsl(var(--pure-primary));
  font-weight: 500;
}

.pure-toc-link.is-active::before {
  background-color: hsl(var(--pure-primary));
}

.pure-toc-link:focus-visible {
  outline: 2px solid hsl(var(--pure-primary));
  outline-offset: 2px;
}
</style>
