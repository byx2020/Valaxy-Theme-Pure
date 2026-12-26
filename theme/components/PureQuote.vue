<script lang="ts">
import type { PureHomeQuoteRefreshConfig } from '../types'
import { computed, onMounted, ref } from 'vue'
import { normalizeQuoteList, pickQuote, shouldRotateOnRevisit } from '../utils/quote'

const DEFAULT_QUOTE = '众星罗列夜明深，岩点孤灯月未沉'

/**
 * 开启“重访刷新”时使用的模块级缓存（会话内有效）：
 * - quoteListCache：按 server 地址缓存去重后的语录列表，返回首页时不再重复请求 quotes.json；
 * - quoteRequestCache：复用进行中的请求，避免快速往返时重复发起；
 * - quoteLastShown：记录每个 server 上次显示的句子，下次进入首页时排除它，尽量换一条。
 */
const quoteListCache = new Map<string, string[]>()
const quoteRequestCache = new Map<string, Promise<string[]>>()
const quoteLastShown = new Map<string, string>()

async function fetchQuoteList(server: string): Promise<string[]> {
  const cached = quoteListCache.get(server)
  if (cached?.length)
    return cached
  const pending = quoteRequestCache.get(server)
  if (pending)
    return pending

  const request = (async () => {
    try {
      const response = await fetch(server)
      if (!response.ok)
        return []
      const list = normalizeQuoteList(await response.json())
      if (list.length)
        quoteListCache.set(server, list)
      return list
    }
    catch {
      return []
    }
    finally {
      quoteRequestCache.delete(server)
    }
  })()
  quoteRequestCache.set(server, request)
  return request
}

/** 未开启重访刷新时保持原有行为：每次挂载都请求并随机选一条，不做缓存与去重 */
async function loadLegacyQuote(server: string): Promise<string> {
  try {
    const response = await fetch(server)
    if (!response.ok)
      return ''
    const data = await response.json()
    if (!Array.isArray(data))
      return ''
    const list = data.filter((item): item is string => typeof item === 'string' && item.length > 0)
    if (!list.length)
      return ''
    return list[Math.floor(Math.random() * list.length)] ?? ''
  }
  catch {
    return ''
  }
}
</script>

<script lang="ts" setup>
const props = withDefaults(defineProps<{
  server?: string
  fallback?: string[]
  refresh?: boolean | PureHomeQuoteRefreshConfig
}>(), {
  server: '/quotes.json',
  fallback: () => [DEFAULT_QUOTE],
  refresh: false,
})

// SSR 与客户端初始渲染都使用兜底句，避免水合不一致；随机与刷新只在客户端挂载后执行
const sentence = ref(props.fallback?.[0] || DEFAULT_QUOTE)

onMounted(async () => {
  if (!shouldRotateOnRevisit(props.refresh)) {
    // 开关关闭：保持原有行为，每次进入首页都会重新请求并随机选一条（可能重复）
    const legacy = await loadLegacyQuote(props.server)
    if (legacy)
      sentence.value = legacy
    return
  }

  // 开关开启：首次进入随机选一条；再次返回首页时排除上次句子，尽量保证换成另一条
  const fetchedList = await fetchQuoteList(props.server)
  const activeList = fetchedList.length ? fetchedList : normalizeQuoteList(props.fallback)
  if (!activeList.length)
    return

  const previous = quoteLastShown.get(props.server)
  const next = pickQuote(activeList, previous)
  if (!next)
    return
  sentence.value = next
  quoteLastShown.set(props.server, next)
})

const fallbackSentence = computed(() => sentence.value)
</script>

<template>
  <div class="pure-quote" role="note" aria-live="polite">
    <div class="pure-quote-inner">
      <span class="pure-quote-dot" aria-hidden="true">
        <span class="pure-quote-ping" />
        <span class="pure-quote-core" />
      </span>
      <p class="pure-quote-text">
        {{ fallbackSentence }}
      </p>
    </div>
  </div>
</template>

<style scoped>
.pure-quote {
  display: inline-flex;
  max-width: 100%;
  min-width: 0;
}

.pure-quote-inner {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  max-width: 100%;
  min-width: 0;
  padding: 0.5rem 1rem;
  border: 1px solid hsl(var(--pure-border));
  border-radius: 9999px;
  /* 旧站语录胶囊无独立背景色，透出页面背景 */
  background-color: transparent;
  box-shadow: 0 1px 2px rgb(0 0 0 / 0.05);
}

.pure-quote-dot {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 0.5rem;
  height: 0.5rem;
}

.pure-quote-ping {
  position: absolute;
  inset: 0;
  border-radius: 9999px;
  background-color: #4ade80;
  opacity: 0.75;
  animation: pure-ping 1.2s cubic-bezier(0, 0, 0.2, 1) infinite;
}

.pure-quote-core {
  position: relative;
  width: 0.5rem;
  height: 0.5rem;
  border-radius: 9999px;
  background-color: #4ade80;
}

.pure-quote-text {
  min-width: 0;
  margin: 0;
  overflow: hidden;
  color: hsl(var(--pure-muted-foreground));
  font-size: 0.875rem;
  font-weight: 500;
  line-height: 1.25rem;
  /* 语录保持单行省略，避免切换较长句子时在移动端换行导致页面高度跳动 */
  text-overflow: ellipsis;
  white-space: nowrap;
}

@keyframes pure-ping {
  75%,
  100% {
    opacity: 0;
    transform: scale(2);
  }
}

@media (prefers-reduced-motion: reduce) {
  .pure-quote-ping {
    animation: none;
  }
}
</style>
