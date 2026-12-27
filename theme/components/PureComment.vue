<script lang="ts" setup>
import { useRuntimeConfig, useSiteConfig } from 'valaxy'
import { computed, defineAsyncComponent, onBeforeUnmount, onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useThemeConfig } from '../composables'
import { formatPureWalineTimeText } from '../utils/date'

const AsyncWalineClient = defineAsyncComponent(() => import('valaxy-addon-waline/components/WalineClient.vue'))

const siteConfig = useSiteConfig()
const runtimeConfig = useRuntimeConfig()
const themeConfig = useThemeConfig()
const { t } = useI18n()
const hostRef = ref<HTMLElement>()

const options = computed(() => {
  const addon = (runtimeConfig.value.addons as Record<string, any>)?.['valaxy-addon-waline']
  return addon && typeof addon === 'object' ? addon.options : undefined
})

const activated = ref(false)
let observer: IntersectionObserver | undefined
let timeObserver: MutationObserver | undefined

// Waline 评论时间（超过 8 天）固定输出 YYYY-MM-DD，这里在评论区域内按主题配置重排显示格式；
// 仅改动 `.wl-time` 文本，不干预 Waline 的评论加载、提交与相对时间逻辑。
function refreshWalineTimes() {
  const root = hostRef.value
  if (!root)
    return
  const option = themeConfig.value.comments?.walineDateFormat ?? 'theme'
  if (option === false)
    return
  const themeDateFormat = themeConfig.value.dateFormat
  for (const el of root.querySelectorAll<HTMLElement>('.wl-time')) {
    const text = el.textContent || ''
    const next = formatPureWalineTimeText(text, option, themeDateFormat)
    if (next !== text)
      el.textContent = next
  }
}

function refreshWalineTimesSafely() {
  const root = hostRef.value
  if (!root || !timeObserver)
    return
  // 先断开再修改，避免自身写入文本触发再次回调；处理完重新观察后续新增/更新内容
  timeObserver.disconnect()
  refreshWalineTimes()
  timeObserver.observe(root, { childList: true, subtree: true, characterData: true })
}

function startWalineTimeObserver() {
  const root = hostRef.value
  if (!root || typeof MutationObserver === 'undefined')
    return
  timeObserver?.disconnect()
  refreshWalineTimes()
  timeObserver = new MutationObserver(refreshWalineTimesSafely)
  timeObserver.observe(root, { childList: true, subtree: true, characterData: true })
}

function stopWalineTimeObserver() {
  timeObserver?.disconnect()
  timeObserver = undefined
}

function activate() {
  activated.value = true
  observer?.disconnect()
  observer = undefined
}

onMounted(() => {
  startWalineTimeObserver()
  if (siteConfig.value.comment?.lazy !== true || typeof IntersectionObserver === 'undefined') {
    activate()
    return
  }
  observer = new IntersectionObserver((entries) => {
    if (entries.some(entry => entry.isIntersecting))
      activate()
  }, { rootMargin: '200px' })
  if (hostRef.value)
    observer.observe(hostRef.value)
})

onBeforeUnmount(() => {
  observer?.disconnect()
  observer = undefined
  stopWalineTimeObserver()
})
</script>

<template>
  <div id="waline" ref="hostRef" class="pure-comment">
    <AsyncWalineClient v-if="activated && options" :options="options" />
    <button
      v-else-if="!activated && options"
      type="button"
      class="pure-outline-btn pure-comment-load"
      @click="activate"
    >
      {{ t('pure.comments.load') }}
    </button>
  </div>
</template>

<style scoped>
.pure-comment {
  width: 100%;
  min-height: 1px;
}

.pure-comment-load {
  display: flex;
  margin: 1rem auto;
  cursor: pointer;
}
</style>
