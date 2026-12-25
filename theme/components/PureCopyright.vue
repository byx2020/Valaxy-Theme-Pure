<script lang="ts" setup>
import type { PurePost } from '../utils'

import { useLocaleTitle, useSiteConfig } from 'valaxy'
import { computed, onBeforeUnmount, ref, toRef } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute } from 'vue-router'
import { useThemeConfig } from '../composables'
import { resolveHeroImage } from '../utils'
import { usePureDate } from '../utils/date'

const props = defineProps<{
  frontmatter: PurePost
}>()

const siteConfig = useSiteConfig()
const themeConfig = useThemeConfig()
const route = useRoute()
const { t, locale } = useI18n()

const showCopyright = computed(() => {
  return themeConfig.value.post?.copyright !== false
    && props.frontmatter.copyright !== false
    && siteConfig.value.license?.enabled !== false
})

const licenseInfo = computed(() => {
  const type = siteConfig.value.license?.type || 'by-nc-sa'
  const version = type === 'zero' ? '1.0' : '4.0'
  const prefix = type === 'zero' ? 'publicdomain' : 'licenses'
  const language = siteConfig.value.license?.language || (locale.value === 'zh-CN' ? 'zh' : 'en')
  return {
    label: `CC ${type.toUpperCase()} ${version}`,
    href: `https://creativecommons.org/${prefix}/${type}/${version}/deed.${language}`,
  }
})

const dateText = usePureDate(props.frontmatter.date)
const cover = computed(() => resolveHeroImage({ ...props.frontmatter, path: route.path }))
const link = computed(() => {
  const base = (siteConfig.value.url || '').replace(/\/+$/, '')
  const path = (route.path || '/').replace(/\/+$/, '') || '/'
  return base ? `${base}${path}` : path
})
const title = useLocaleTitle(toRef(props, 'frontmatter'))

const showQr = ref(false)
const qrData = ref('')
const toast = ref('')
let toastTimer: ReturnType<typeof setTimeout> | undefined

function showToast(message: string) {
  toast.value = message
  if (toastTimer)
    clearTimeout(toastTimer)
  toastTimer = setTimeout(() => {
    toast.value = ''
  }, 2000)
}

async function copyLink() {
  try {
    await navigator.clipboard.writeText(link.value)
    showToast(t('pure.posts.copyright.linkCopied'))
  }
  catch {
    showToast(t('pure.posts.copyright.copyFailed'))
  }
}

async function toggleQr() {
  showQr.value = !showQr.value
  if (!showQr.value || qrData.value)
    return
  try {
    const mod: any = await import('qrcode')
    const toDataURL = mod.toDataURL || mod.default?.toDataURL
    if (typeof toDataURL === 'function')
      qrData.value = await toDataURL(link.value, { width: 176, margin: 1 })
  }
  catch {
    showToast(t('pure.posts.copyright.qrFailed'))
  }
}

const shareLinks = computed(() => {
  const url = encodeURIComponent(link.value)
  const text = encodeURIComponent(title.value)
  const pic = encodeURIComponent(cover.value)
  const via = encodeURIComponent(siteConfig.value.author?.name || '')
  const available = {
    weibo: {
      icon: 'i-ri-weibo-line',
      href: `http://service.weibo.com/share/share.php?url=${url}&title=${text}&pic=${pic}`,
    },
    x: {
      icon: 'i-simple-icons-x',
      href: `https://x.com/intent/tweet?text=${text}&url=${url}&via=${via}`,
    },
    bluesky: {
      icon: 'i-simple-icons-bluesky',
      href: `https://bsky.app/intent/compose?text=${encodeURIComponent(`${title.value}\n${link.value}`)}`,
    },
  } as const
  const platforms = new Set(themeConfig.value.post?.share ?? ['weibo', 'x', 'bluesky'])
  return [...platforms]
    .filter((key): key is keyof typeof available => key in available)
    .map(key => ({
      key,
      label: t(`pure.posts.share.${key}`),
      ...available[key],
    }))
})

onBeforeUnmount(() => {
  if (toastTimer)
    clearTimeout(toastTimer)
})
</script>

<template>
  <div v-if="showCopyright" class="pure-copyright">
    <span class="pure-copyright-watermark i-ri-copyright-line" aria-hidden="true" />

    <div class="pure-copyright-head">
      <div class="pure-copyright-title">
        {{ title }}
      </div>
      <div class="pure-copyright-link">
        {{ link }}
      </div>
    </div>

    <div class="pure-copyright-info">
      <div class="pure-copyright-info-item">
        <span class="pure-copyright-label">{{ t('pure.posts.copyright.author') }}</span>
        <span class="pure-copyright-value">{{ siteConfig.author.name }}</span>
      </div>
      <div v-if="dateText" class="pure-copyright-info-item">
        <span class="pure-copyright-label">{{ t('pure.posts.copyright.published') }}</span>
        <span class="pure-copyright-value">{{ dateText }}</span>
      </div>
      <div class="pure-copyright-info-item">
        <span class="pure-copyright-label">{{ t('pure.posts.copyright.license') }}</span>
        <a
          class="pure-copyright-value"
          :href="licenseInfo.href"
          target="_blank"
          rel="noopener"
        >{{ licenseInfo.label }}</a>
      </div>
    </div>

    <div class="pure-copyright-actions">
      <button
        type="button"
        class="pure-copyright-btn"
        :aria-label="t('pure.posts.copyright.copyLink')"
        :title="t('pure.posts.copyright.copyLink')"
        @click="copyLink"
      >
        <span class="i-ri-link" />
      </button>
      <button
        type="button"
        class="pure-copyright-btn"
        :aria-label="showQr ? t('pure.posts.copyright.hideQr') : t('pure.posts.copyright.showQr')"
        :aria-expanded="showQr"
        :title="t('pure.posts.copyright.qrTitle')"
        @click="toggleQr"
      >
        <span class="i-ri-qr-code-line" />
      </button>
      <a
        v-for="item in shareLinks"
        :key="item.key"
        class="pure-copyright-btn"
        :href="item.href"
        target="_blank"
        rel="noopener"
        :aria-label="item.label"
        :title="item.label"
      >
        <span :class="item.icon" />
      </a>
    </div>

    <div v-if="showQr" class="pure-copyright-qr">
      <img v-if="qrData" :src="qrData" :alt="t('pure.posts.copyright.qrAlt')" width="176" height="176">
      <span v-else class="pure-copyright-qr-loading">{{ t('pure.posts.copyright.qrLoading') }}</span>
    </div>

    <Transition name="pure-toast">
      <div v-if="toast" class="pure-toast" role="status" aria-live="polite">
        {{ toast }}
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.pure-copyright {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-top: 2.5rem;
  padding: 0.75rem 1rem;
  overflow: hidden;
  border: 1px solid hsl(var(--pure-border));
  border-radius: 0.75rem;
  font-size: 0.875rem;
}

.pure-copyright-watermark {
  position: absolute;
  top: 1rem;
  right: 1rem;
  width: 4rem;
  height: 4rem;
  color: hsl(var(--pure-foreground));
  font-size: 4rem;
  opacity: 0.1;
  pointer-events: none;
}

.pure-copyright-head {
  display: flex;
  flex-direction: column;
  padding-right: 4rem;
}

.pure-copyright-title {
  color: hsl(var(--pure-foreground));
  font-weight: 500;
}

.pure-copyright-link {
  overflow: hidden;
  color: hsl(var(--pure-muted-foreground));
  text-overflow: ellipsis;
  white-space: nowrap;
}

.pure-copyright-info {
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem 1.25rem;
  padding-top: 0.25rem;
}

.pure-copyright-info-item {
  display: flex;
  align-items: baseline;
  gap: 0.5rem;
}

.pure-copyright-label {
  color: hsl(var(--pure-muted-foreground));
}

.pure-copyright-value {
  color: hsl(var(--pure-foreground));
  font-size: 0.8125rem;
  text-decoration: none;
}

.pure-copyright-actions {
  position: relative;
  display: flex;
  gap: 0.75rem;
  margin-top: 0.25rem;
}

.pure-copyright-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 1.875rem;
  height: 1.875rem;
  padding: 0;
  border: 0;
  border-radius: 9999px;
  background-color: hsl(var(--pure-muted));
  color: hsl(var(--pure-muted-foreground));
  font-size: 1.125rem;
  cursor: pointer;
  text-decoration: none;
  transition:
    color 0.2s ease,
    background-color 0.2s ease;
}

.pure-copyright-btn:hover {
  color: hsl(var(--pure-primary));
}

.pure-copyright-btn:focus-visible {
  outline: 2px solid hsl(var(--pure-primary));
  outline-offset: 2px;
}

.pure-copyright-qr {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: fit-content;
  padding: 0.75rem;
  border: 1px solid hsl(var(--pure-border));
  border-radius: 0.75rem;
  background-color: hsl(var(--pure-muted));
}

.pure-copyright-qr img {
  display: block;
  border-radius: 0.375rem;
  background: #fff;
}

.pure-copyright-qr-loading {
  color: hsl(var(--pure-muted-foreground));
  font-size: 0.8125rem;
}

.pure-toast {
  position: fixed;
  bottom: 2rem;
  left: 50%;
  z-index: 100;
  padding: 0.5rem 1rem;
  border-radius: 9999px;
  background-color: hsl(var(--pure-foreground));
  color: hsl(var(--pure-background));
  font-size: 0.875rem;
  box-shadow: 0 8px 20px rgb(0 0 0 / 0.15);
  transform: translateX(-50%);
}

.pure-toast-enter-active,
.pure-toast-leave-active {
  transition:
    opacity 0.2s ease,
    transform 0.2s ease;
}

.pure-toast-enter-from,
.pure-toast-leave-to {
  opacity: 0;
  transform: translate(-50%, 0.5rem);
}

@media (min-width: 640px) {
  .pure-copyright {
    padding: 0.875rem 1rem;
  }

  .pure-copyright-info-item {
    flex-direction: column;
    gap: 0;
  }
}
</style>
