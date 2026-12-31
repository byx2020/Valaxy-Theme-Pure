<script lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue'

type AvatarAnimStatus = 'loading' | 'ready' | 'failed'

/**
 * 模块级状态：同一动画 URL 在单页会话内只加载一次。
 * 放在模块作用域而不是组件内，保证离开首页再返回（SPA 导航）时不会重复请求或重复解码，
 * 加载失败时本次会话也不再自动重试，避免弱网下反复发起请求。
 */
const avatarAnimStatus = new Map<string, AvatarAnimStatus>()
const avatarAnimRequests = new Map<string, Promise<boolean>>()

/** 尊重系统“减少动态效果”、省流量模式与 2G 网络：这些场景只显示静态首帧，不请求动画。 */
function shouldLoadAvatarAnimation() {
  if (typeof window === 'undefined')
    return false
  if (typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches)
    return false
  const connection = (navigator as Navigator & {
    connection?: { saveData?: boolean, effectiveType?: string }
  }).connection
  if (connection?.saveData)
    return false
  if (connection?.effectiveType === 'slow-2g' || connection?.effectiveType === '2g')
    return false
  return true
}

/**
 * 低优先级预取并解码动画头像。
 * 不使用 <link rel="preload">，也不使用 fetch + blob，避免与首屏关键资源争抢优先级或产生两次请求；
 * 通过全局单飞 Promise 保证同一 URL 只创建一个加载任务。
 */
function loadAvatarAnimation(url: string): Promise<boolean> {
  const pending = avatarAnimRequests.get(url)
  if (pending)
    return pending

  const status = avatarAnimStatus.get(url)
  if (status === 'ready')
    return Promise.resolve(true)
  if (status === 'failed')
    return Promise.resolve(false)

  avatarAnimStatus.set(url, 'loading')
  const request = new Promise<boolean>((resolve) => {
    const img = new Image()
    img.decoding = 'async'
    ;(img as HTMLImageElement & { fetchPriority?: string }).fetchPriority = 'low'

    const finish = (ok: boolean) => {
      avatarAnimStatus.set(url, ok ? 'ready' : 'failed')
      avatarAnimRequests.delete(url)
      resolve(ok)
    }

    img.onload = () => {
      // decode() 成功代表首帧已可立即绘制，此时再显示动画层，避免切换瞬间空白或闪烁
      if (typeof img.decode === 'function') {
        img.decode().then(() => finish(true), () => finish(false))
      }
      else {
        finish(true)
      }
    }
    img.onerror = () => finish(false)
    img.src = url
  })
  avatarAnimRequests.set(url, request)
  return request
}

/**
 * 等页面 load 完成且浏览器空闲后再触发动画加载，确保不阻塞首屏渲染与交互。
 * 优先 requestIdleCallback（1.5s 超时兜底），不支持时退回 setTimeout。
 * 返回取消函数，组件卸载或海报加载失败时用于清理监听与定时器。
 */
function scheduleAvatarAnimation(callback: () => void): () => void {
  let cancelled = false
  let timer: ReturnType<typeof setTimeout> | undefined
  let idleHandle: number | undefined
  let loadHandler: (() => void) | undefined

  const cleanup = () => {
    if (timer !== undefined)
      clearTimeout(timer)
    if (idleHandle !== undefined && typeof window.cancelIdleCallback === 'function')
      window.cancelIdleCallback(idleHandle)
    if (loadHandler)
      window.removeEventListener('load', loadHandler)
  }

  const run = () => {
    if (cancelled)
      return
    cancelled = true
    cleanup()
    callback()
  }

  loadHandler = () => {
    if (cancelled)
      return
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, options?: { timeout: number }) => number
    }
    if (typeof w.requestIdleCallback === 'function') {
      idleHandle = w.requestIdleCallback(run, { timeout: 1500 })
    }
    else {
      timer = setTimeout(run, 800)
    }
  }

  if (document.readyState === 'complete') {
    loadHandler()
  }
  else {
    window.addEventListener('load', loadHandler, { once: true })
  }

  return () => {
    cancelled = true
    cleanup()
  }
}
</script>

<script lang="ts" setup>
const props = withDefaults(defineProps<{
  /** 静态头像地址；配置动态头像时作为首帧海报，未配置 avatarAnimated 时仍走原有单图渲染 */
  src: string
  /** 可选动态头像地址；为空时不加载任何动画，保持原有行为 */
  animatedSrc?: string
  /** 可选低像素密度动态头像小图；devicePixelRatio ≤ 1.5 时优先使用 */
  animatedSrcSmall?: string
  /** 头像替代文本 */
  alt: string
}>(), {
  animatedSrc: undefined,
  animatedSrcSmall: undefined,
})

/** 低像素密度阈值：devicePixelRatio 不超过该值时优先加载 avatarAnimatedSmall */
const AVATAR_SMALL_MAX_DPR = 1.5

const posterFailed = ref(false)
const animRequested = ref(false)
const playing = ref(false)
const activeAnimatedSrc = ref<string | undefined>(undefined)
const posterEl = ref<HTMLImageElement | null>(null)
const animEl = ref<HTMLImageElement | null>(null)

let cancelSchedule: (() => void) | undefined
let unmounted = false

const fallbackInitial = computed(() => Array.from(props.alt.trim())[0] || '·')

/** 展示动画层；等 DOM 插入后再处理已命中内存缓存、load 事件可能已触发的情况 */
function revealAnimation() {
  if (unmounted || posterFailed.value)
    return
  animRequested.value = true
  nextTick(() => {
    if (unmounted || posterFailed.value)
      return
    const el = animEl.value
    if (el?.complete && el.naturalWidth > 0)
      handleAnimLoad()
  })
}

/** 动画层可见前先确保解码完成，随后通过 CSS 透明度过渡淡入 */
async function handleAnimLoad() {
  if (unmounted || posterFailed.value || playing.value)
    return
  const el = animEl.value
  if (!el)
    return
  try {
    if (typeof el.decode === 'function')
      await el.decode()
  }
  catch {
    handleAnimError()
    return
  }
  if (!unmounted && !posterFailed.value)
    playing.value = true
}

function handleAnimError() {
  if (activeAnimatedSrc.value)
    avatarAnimStatus.set(activeAnimatedSrc.value, 'failed')
  playing.value = false
  animRequested.value = false
}

function handlePosterError() {
  posterFailed.value = true
  playing.value = false
  animRequested.value = false
  cancelSchedule?.()
}

onMounted(() => {
  if (!props.animatedSrc || posterFailed.value)
    return
  // 海报若在 hydration 完成前就加载失败，error 事件可能已被错过，这里补做一次判定
  if (posterEl.value?.complete && posterEl.value.naturalWidth === 0) {
    handlePosterError()
    return
  }
  if (!shouldLoadAvatarAnimation())
    return

  const dpr = window.devicePixelRatio || 1
  const url = props.animatedSrcSmall && dpr <= AVATAR_SMALL_MAX_DPR
    ? props.animatedSrcSmall
    : props.animatedSrc
  activeAnimatedSrc.value = url
  if (avatarAnimStatus.get(url) === 'failed')
    return

  const start = () => {
    if (unmounted || posterFailed.value)
      return
    loadAvatarAnimation(url).then((ok) => {
      if (ok && !unmounted && !posterFailed.value)
        revealAnimation()
    })
  }

  // 已在本会话加载过（例如 SPA 返回首页）时无需再等 idle，直接复用缓存展示
  if (avatarAnimStatus.get(url) === 'ready') {
    start()
    return
  }
  cancelSchedule = scheduleAvatarAnimation(start)
})

onBeforeUnmount(() => {
  unmounted = true
  cancelSchedule?.()
})
</script>

<template>
  <img
    v-if="!animatedSrc"
    class="pure-home-avatar"
    :src="src"
    :alt="alt"
    width="112"
    height="112"
    loading="eager"
    fetchpriority="high"
    decoding="async"
  >
  <span
    v-else
    class="pure-home-avatar pure-home-avatar-stage"
    :class="{ 'is-poster-error': posterFailed }"
    :data-initial="fallbackInitial"
    :role="posterFailed ? 'img' : undefined"
    :aria-label="posterFailed ? alt : undefined"
  >
    <img
      ref="posterEl"
      class="pure-home-avatar-poster"
      :src="src"
      :alt="posterFailed ? '' : alt"
      width="112"
      height="112"
      loading="eager"
      fetchpriority="high"
      decoding="async"
      draggable="false"
      @error="handlePosterError"
    >
    <img
      v-if="animRequested"
      ref="animEl"
      class="pure-home-avatar-anim"
      :class="{ 'is-ready': playing }"
      :src="activeAnimatedSrc"
      alt=""
      aria-hidden="true"
      width="112"
      height="112"
      decoding="async"
      fetchpriority="low"
      draggable="false"
      @load="handleAnimLoad"
      @error="handleAnimError"
    >
  </span>
</template>

<style scoped>
.pure-home-avatar {
  width: 7rem;
  height: 7rem;
  padding: 0.25rem;
  border: 1px solid hsl(var(--pure-border));
  border-radius: 9999px;
  object-fit: cover;
  background-color: transparent;
}

.pure-home-avatar-stage {
  position: relative;
  display: grid;
  box-sizing: border-box;
  overflow: hidden;
}

.pure-home-avatar-poster,
.pure-home-avatar-anim {
  grid-area: 1 / 1;
  display: block;
  width: 100%;
  height: 100%;
  border-radius: 9999px;
  object-fit: cover;
  user-select: none;
}

.pure-home-avatar-anim {
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
  transition: opacity 0.2s ease;
}

.pure-home-avatar-anim.is-ready {
  opacity: 1;
  visibility: visible;
}

.pure-home-avatar-stage.is-poster-error {
  background-color: hsl(var(--pure-muted));
}

.pure-home-avatar-stage.is-poster-error .pure-home-avatar-poster,
.pure-home-avatar-stage.is-poster-error .pure-home-avatar-anim {
  visibility: hidden;
  opacity: 0;
}

.pure-home-avatar-stage.is-poster-error::after {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.75rem;
  font-weight: 500;
  line-height: 1;
  color: hsl(var(--pure-foreground));
  content: attr(data-initial);
  pointer-events: none;
}
</style>
