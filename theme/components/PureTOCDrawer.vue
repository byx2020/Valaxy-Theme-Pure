<script lang="ts" setup>
import { useWindowScroll } from '@vueuse/core'
import { useFrontmatter, useOutline } from 'valaxy'
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute } from 'vue-router'
import { useThemeConfig } from '../composables'

const props = withDefaults(defineProps<{
  /** 显式控制是否启用目录按钮（文章页/关于/友链等） */
  enabled?: boolean
  title?: string
}>(), {
  enabled: false,
})

const route = useRoute()
const { headers } = useOutline()
const fm = useFrontmatter()
const themeConfig = useThemeConfig()
const { t } = useI18n()
const tocHeaders = computed(() => headers.value || [])
const resolvedTitle = computed(() => props.title || themeConfig.value.toc?.title || t('pure.toc.title'))
const { y } = useWindowScroll()
const open = ref(false)
const triggerRef = ref<HTMLButtonElement>()
const closeRef = ref<HTMLButtonElement>()

const hasContent = computed(() => props.enabled && themeConfig.value.toc?.enable !== false && fm.value?.toc !== false)
const showTrigger = computed(() => hasContent.value && y.value > 300)

let previousOverflow = ''
let previousPaddingRight = ''
let scrollLocked = false

function lockBodyScroll() {
  if (scrollLocked || typeof document === 'undefined')
    return
  scrollLocked = true
  previousOverflow = document.body.style.overflow
  previousPaddingRight = document.body.style.paddingRight
  const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth
  document.body.style.overflow = 'hidden'
  if (scrollbarWidth > 0)
    document.body.style.paddingRight = `${scrollbarWidth}px`
}

function unlockBodyScroll() {
  if (!scrollLocked || typeof document === 'undefined')
    return
  scrollLocked = false
  document.body.style.overflow = previousOverflow
  document.body.style.paddingRight = previousPaddingRight
}

function openDrawer() {
  if (!hasContent.value)
    return
  open.value = true
}

function close() {
  open.value = false
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape' && open.value) {
    event.preventDefault()
    close()
  }
}

function onResize() {
  if (open.value && window.innerWidth >= 768)
    close()
}

watch(open, (value) => {
  if (value) {
    lockBodyScroll()
    nextTick(() => closeRef.value?.focus({ preventScroll: true }))
  }
  else {
    unlockBodyScroll()
    nextTick(() => {
      if (triggerRef.value && document.activeElement !== triggerRef.value)
        triggerRef.value.focus({ preventScroll: true })
    })
  }
})

watch(() => route.fullPath, () => {
  if (open.value)
    close()
})

onMounted(() => {
  window.addEventListener('keydown', onKeydown)
  window.addEventListener('resize', onResize)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
  window.removeEventListener('resize', onResize)
  unlockBodyScroll()
})
</script>

<template>
  <div class="pure-toc-drawer-root">
    <button
      v-if="showTrigger"
      ref="triggerRef"
      type="button"
      class="pure-toc-trigger"
      :aria-label="t('pure.toc.open')"
      aria-controls="pure-toc-drawer"
      :aria-expanded="open"
      :title="resolvedTitle"
      @click="openDrawer"
    >
      <span class="i-ri-list-unordered" aria-hidden="true" />
    </button>

    <Transition name="pure-toc-fade">
      <div
        v-if="open"
        class="pure-toc-overlay"
        aria-hidden="true"
        @click="close"
      />
    </Transition>

    <Transition name="pure-toc-slide">
      <aside
        v-if="open"
        id="pure-toc-drawer"
        class="pure-toc-drawer"
        role="dialog"
        aria-modal="true"
        :aria-label="resolvedTitle"
      >
        <div class="pure-toc-drawer-head">
          <span class="pure-toc-drawer-title">{{ resolvedTitle }}</span>
          <button
            ref="closeRef"
            type="button"
            class="pure-toc-close"
            :aria-label="t('pure.toc.close')"
            @click="close"
          >
            <span class="i-ri-close-line" aria-hidden="true" />
          </button>
        </div>
        <div class="pure-toc-drawer-body">
          <slot :close="close" :headers="tocHeaders" />
        </div>
      </aside>
    </Transition>
  </div>
</template>

<style scoped>
.pure-toc-trigger {
  position: fixed;
  right: 1.5rem;
  bottom: 4.75rem;
  z-index: 40;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2.5rem;
  height: 2.5rem;
  padding: 0;
  border: 1px solid hsl(var(--pure-border));
  border-radius: 9999px;
  background-color: hsl(var(--pure-muted));
  color: hsl(var(--pure-muted-foreground));
  font-size: 1.125rem;
  cursor: pointer;
  box-shadow: rgb(24 24 27 / 0.08) 0 10px 15px -3px;
  transition:
    color 0.2s ease,
    background-color 0.2s ease,
    border-color 0.2s ease;
}

.pure-toc-trigger:hover {
  border-color: hsl(var(--pure-primary));
  color: hsl(var(--pure-primary));
  background-color: hsl(var(--pure-card));
}

.pure-toc-trigger:focus-visible,
.pure-toc-close:focus-visible {
  outline: 2px solid hsl(var(--pure-primary));
  outline-offset: 2px;
}

.pure-toc-overlay {
  position: fixed;
  inset: 0;
  z-index: 70;
  background-color: rgb(0 0 0 / 0.57);
}

.pure-toc-drawer {
  position: fixed;
  top: 0;
  right: 0;
  z-index: 80;
  display: flex;
  flex-direction: column;
  width: min(75vw, 18rem);
  min-width: 15rem;
  height: 100dvh;
  padding: 1.5rem 1rem 1.5rem;
  border-left: 1px solid hsl(var(--pure-border));
  background-color: hsl(var(--pure-muted));
  color: hsl(var(--pure-foreground));
  box-shadow: rgb(0 0 0 / 0.18) 0 10px 30px -5px;
  overscroll-behavior: contain;
}

.pure-toc-drawer-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  margin-bottom: 0.75rem;
  padding-left: 0.5rem;
}

.pure-toc-drawer-title {
  color: hsl(var(--pure-foreground));
  font-size: 0.875rem;
  font-weight: 500;
}

.pure-toc-close {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2rem;
  height: 2rem;
  padding: 0;
  border: 1px solid hsl(var(--pure-border));
  border-radius: 9999px;
  background-color: hsl(var(--pure-card));
  color: hsl(var(--pure-muted-foreground));
  font-size: 1rem;
  cursor: pointer;
  transition:
    color 0.2s ease,
    border-color 0.2s ease;
}

.pure-toc-close:hover {
  border-color: hsl(var(--pure-primary));
  color: hsl(var(--pure-primary));
}

.pure-toc-drawer-body {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  padding-right: 0.25rem;
}

.pure-toc-drawer-body :deep(.pure-toc) {
  width: 100%;
}

.pure-toc-fade-enter-active,
.pure-toc-fade-leave-active {
  transition: opacity 0.2s ease;
}

.pure-toc-fade-enter-from,
.pure-toc-fade-leave-to {
  opacity: 0;
}

.pure-toc-slide-enter-active,
.pure-toc-slide-leave-active {
  transition: transform 0.25s ease;
}

.pure-toc-slide-enter-from,
.pure-toc-slide-leave-to {
  transform: translateX(100%);
}

@media (min-width: 768px) {
  .pure-toc-trigger,
  .pure-toc-overlay,
  .pure-toc-drawer {
    display: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .pure-toc-fade-enter-active,
  .pure-toc-fade-leave-active,
  .pure-toc-slide-enter-active,
  .pure-toc-slide-leave-active {
    transition: none;
  }
}
</style>
