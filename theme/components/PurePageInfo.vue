<script lang="ts" setup>
import { getAddonModule, isEmptyAddon, useRuntimeConfig, useSiteConfig } from 'valaxy'
import * as addonWalineModule from 'valaxy-addon-waline'
import { computed, getCurrentInstance, onBeforeUnmount, onMounted, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute } from 'vue-router'
import { useThemeConfig } from '../composables'

const route = useRoute()
const siteConfig = useSiteConfig()
const themeConfig = useThemeConfig()
const { t } = useI18n()
const runtimeConfig = useRuntimeConfig()
const currentApp = getCurrentInstance()?.appContext.app

const addonWaline = computed(() => runtimeConfig.value.addons?.['valaxy-addon-waline'])
const walineOptions = computed(() => {
  const config = addonWaline.value
  return config && typeof config === 'object' ? config.options : undefined
})
const serverURL = computed(() => {
  const raw = typeof walineOptions.value?.serverURL === 'string' ? walineOptions.value.serverURL : ''
  if (!raw)
    return ''
  if (!isEmptyAddon(addonWalineModule)) {
    const mod = getAddonModule<typeof import('valaxy-addon-waline')>(addonWalineModule)
    if (typeof mod.normalizeWalineServerURL === 'function')
      return mod.normalizeWalineServerURL(raw)
  }
  return raw.trim().replace(/\/+$/u, '')
})
const showPageInfo = computed(() => {
  return themeConfig.value.features?.pageInfo !== false
    && siteConfig.value.comment?.enable !== false
    && Boolean(serverURL.value)
})

// Waline 的浏览与评论均按无尾斜杠 path 存储，与旧站 PageInfo / 评论组件保持一致
const routeVisitPath = computed(() => route.path.replace(/\/+$/, '') || '/')
const effectivePath = computed(() => {
  const custom = walineOptions.value?.path
  return typeof custom === 'string' && custom ? custom : routeVisitPath.value
})

let activeVisitKey = ''
let cleanupPageviewClaim: (() => void) | undefined
let cleanupCommentSync: (() => void) | undefined

function releasePageviewClaim() {
  cleanupPageviewClaim?.()
  cleanupPageviewClaim = undefined
}

function releaseCommentSync() {
  cleanupCommentSync?.()
  cleanupCommentSync = undefined
}

/**
 * 复用 valaxy-addon-waline 的页头元信息同步：
 * 浏览数通过访问级 claim 与评论区客户端共享，保证每次访问只自增一次；
 * 评论数只读查询，与旧站 PageInfo 按相同 path 取数。
 */
function runMetaSync() {
  const prevCommentCleanup = cleanupCommentSync
  cleanupCommentSync = undefined

  const options = walineOptions.value
  const url = serverURL.value
  const currentPath = effectivePath.value
  const visitKey = showPageInfo.value && url ? `${url}|${routeVisitPath.value}|${currentPath}` : ''

  if (!visitKey || (activeVisitKey && activeVisitKey !== visitKey)) {
    releasePageviewClaim()
    prevCommentCleanup?.()
    activeVisitKey = ''
  }

  try {
    if (!visitKey || !options || isEmptyAddon(addonWalineModule))
      return

    activeVisitKey = visitKey
    const mod = getAddonModule<typeof import('valaxy-addon-waline')>(addonWalineModule)
    if (typeof mod.syncWalineMetaCounts !== 'function')
      return

    const ownerApp = mod.bindWalineAppVisitScope?.(currentApp, route)
    const baseOptions = {
      ...options,
      serverURL: url,
    } as Parameters<typeof mod.syncWalineMetaCounts>[0]

    const prevPageviewCleanup = cleanupPageviewClaim
    cleanupPageviewClaim = undefined
    try {
      // 未显式配置 pageview / comment 时默认启用，保持主题“配置 serverURL 即可显示”的行为
      cleanupPageviewClaim = mod.syncWalineMetaCounts(
        { ...baseOptions, pageview: baseOptions.pageview || true, comment: false },
        currentPath,
        routeVisitPath.value,
        ownerApp,
      )
    }
    finally {
      // 先取得新的 claim 再释放旧 handle，避免同一访问内更新时计数归属中断
      prevPageviewCleanup?.()
    }

    cleanupCommentSync = mod.syncWalineMetaCounts(
      { ...baseOptions, pageview: false, comment: baseOptions.comment || true },
      currentPath,
      routeVisitPath.value,
      ownerApp,
    )
  }
  finally {
    if (activeVisitKey === visitKey)
      prevCommentCleanup?.()
  }
}

onMounted(() => {
  runMetaSync()
})

watch(
  [showPageInfo, serverURL, routeVisitPath, effectivePath, () => walineOptions.value?.pageview, () => walineOptions.value?.comment, () => walineOptions.value?.lang],
  () => {
    if (typeof window !== 'undefined')
      runMetaSync()
  },
  { flush: 'post' },
)

onBeforeUnmount(() => {
  activeVisitKey = ''
  releasePageviewClaim()
  releaseCommentSync()
})
</script>

<template>
  <div
    v-if="showPageInfo"
    id="pure-pageinfo"
    class="pure-post-info"
  >
    <span class="pure-post-info-item">
      <span class="i-ri-eye-line" aria-hidden="true" />
      <span
        :key="`pageview-${effectivePath}`"
        class="waline-pageview-count"
        :data-path="effectivePath"
      />
      <span>{{ t('pure.comments.views') }}</span>
    </span>
    <span class="pure-post-info-sep" aria-hidden="true">|</span>
    <a class="pure-post-info-item" href="#waline">
      <span class="i-ri-chat-4-line" aria-hidden="true" />
      <span
        :key="`comment-${effectivePath}`"
        class="waline-comment-count"
        :data-path="effectivePath"
      />
      <span>{{ t('pure.comments.comments') }}</span>
    </a>
  </div>
</template>

<style scoped>
.pure-post-info {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.25rem 0.5rem;
  margin-top: 0.25rem;
  color: hsl(var(--pure-muted-foreground));
  font-size: 0.875rem;
  font-style: italic;
  line-height: 1.25rem;
}

.pure-post-info-item {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
}

.pure-post-info-item > [class^='i-ri-'] {
  flex: none;
  font-size: 1rem;
}

.pure-post-info-sep {
  opacity: 0.7;
}

.pure-post-info a {
  color: inherit;
  text-decoration: none;
  transition: color 0.2s;
}

.pure-post-info a:hover {
  color: hsl(var(--pure-primary));
}
</style>
