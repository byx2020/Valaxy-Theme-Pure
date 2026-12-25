<script lang="ts" setup>
import { useSiteConfig } from 'valaxy'
import { computed, onMounted, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute } from 'vue-router'

const props = withDefaults(defineProps<{
  /** 二维码内容，缺省为当前页面链接 */
  content?: string
  /** 二维码图片边长（像素） */
  width?: number
  /** 静区边距（模块数） */
  margin?: number
}>(), {
  width: 176,
  margin: 1,
})

const siteConfig = useSiteConfig()
const route = useRoute()
const { t } = useI18n()

const dataUrl = ref('')
const errorKey = ref<'empty' | 'failed' | ''>('')
let requestId = 0

const target = computed(() => {
  if (props.content)
    return props.content
  if (typeof window !== 'undefined')
    return window.location.href
  const base = (siteConfig.value.url || '').replace(/\/+$/, '')
  const path = route.path || '/'
  return base ? `${base}${path.startsWith('/') ? path : `/${path}`}` : ''
})

const alt = computed(() => target.value ? t('pure.qrcode.alt', { content: target.value }) : t('pure.qrcode.fallbackAlt'))

async function generate() {
  const value = props.content || (typeof window !== 'undefined' ? window.location.href : '')
  const current = ++requestId
  if (!value) {
    dataUrl.value = ''
    errorKey.value = 'empty'
    return
  }
  try {
    const mod: any = await import('qrcode')
    const toDataURL = mod.toDataURL || mod.default?.toDataURL
    if (typeof toDataURL !== 'function')
      throw new TypeError('qrcode.toDataURL unavailable')
    const result = await toDataURL(value, {
      width: props.width,
      margin: props.margin,
    })
    if (current !== requestId)
      return
    dataUrl.value = result
    errorKey.value = ''
  }
  catch {
    if (current !== requestId)
      return
    dataUrl.value = ''
    errorKey.value = 'failed'
  }
}

onMounted(generate)
watch(() => [props.content, props.width, props.margin], generate)
</script>

<template>
  <div class="pure-qrcode">
    <img
      v-if="dataUrl"
      class="pure-qrcode-image"
      :src="dataUrl"
      :width="width"
      :height="width"
      :alt="alt"
    >
    <div v-else-if="errorKey" class="pure-qrcode-error" role="status">
      {{ t(`pure.qrcode.${errorKey}`) }}
    </div>
    <div
      v-else
      class="pure-qrcode-placeholder"
      :style="{ width: `${width}px` }"
      aria-hidden="true"
    />
  </div>
</template>

<style scoped>
.pure-qrcode {
  display: inline-flex;
  max-width: 100%;
  line-height: 0;
}

.pure-qrcode-image {
  display: block;
  max-width: 100%;
  height: auto;
}

.pure-qrcode-placeholder {
  aspect-ratio: 1 / 1;
  max-width: 100%;
  border-radius: 0.25rem;
  background-color: hsl(var(--pure-muted));
  opacity: 0.5;
}

.pure-qrcode-error {
  color: hsl(var(--pure-muted-foreground));
  font-size: 0.875rem;
  line-height: 1.25rem;
}
</style>
