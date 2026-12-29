<script lang="ts" setup>
import type { NavItem } from '../types'
import { useAppStore, useSiteConfig } from 'valaxy'
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute } from 'vue-router'
import { useThemeConfig } from '../composables'
import { isExternalLink, resolvePureHeaderBackgroundBlur, resolvePureHeaderBackgroundOpacity } from '../utils'

const route = useRoute()
const appStore = useAppStore()
const siteConfig = useSiteConfig()
const themeConfig = useThemeConfig()
const { t } = useI18n()

const nav = computed(() => themeConfig.value.nav || [])
const headerBackgroundOpacity = computed(() => resolvePureHeaderBackgroundOpacity(themeConfig.value.header?.backgroundOpacity))
const headerBackgroundBlur = computed(() => resolvePureHeaderBackgroundBlur(themeConfig.value.header?.backgroundBlur))
const headerBackdropFilter = computed(() => headerBackgroundBlur.value === 0 ? 'none' : `blur(${headerBackgroundBlur.value}px)`)
const isDark = computed(() => appStore.isDark)
const showSearch = computed(() => {
  const option = themeConfig.value.header?.search
  if (typeof option === 'boolean')
    return option
  return Boolean(siteConfig.value.search?.enable)
})

function linkTarget(item: NavItem) {
  return item.target || (isExternalLink(item.link) ? '_blank' : undefined)
}

function linkRel(item: NavItem) {
  return isExternalLink(item.link) || item.target === '_blank' ? 'noopener noreferrer' : undefined
}

const notTop = ref(false)
const hidden = ref(false)
const expanded = ref(false)
let lastY = 0

function updateScroll() {
  const y = window.scrollY
  notTop.value = y > 20
  hidden.value = y >= 350 && y > lastY
  lastY = y
}

function onScroll() {
  updateScroll()
}

function toggleDark() {
  appStore.toggleDark()
}

watch(() => route.fullPath, () => {
  expanded.value = false
})

onMounted(() => {
  updateScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
})
</script>

<template>
  <header
    class="pure-header"
    :class="{
      'is-not-top': notTop,
      'is-hidden': hidden && !expanded,
      'is-expanded': expanded,
    }"
    :style="{
      '--pure-header-bg-opacity': headerBackgroundOpacity,
      '--pure-header-backdrop-filter': headerBackdropFilter,
    }"
  >
    <RouterLink
      class="pure-brand"
      to="/"
      :aria-label="siteConfig.title"
    >
      {{ siteConfig.title }}
    </RouterLink>

    <div class="pure-header-right">
      <nav class="pure-nav" :aria-label="t('pure.header.mainNav')">
        <template v-for="item in nav" :key="item.link">
          <a
            v-if="isExternalLink(item.link)"
            :href="item.link"
            class="pure-nav-link"
            :target="linkTarget(item)"
            :rel="linkRel(item)"
            @click="expanded = false"
          >
            <span v-if="item.icon" :class="item.icon" class="pure-nav-icon" aria-hidden="true" />
            {{ item.text }}
          </a>
          <RouterLink
            v-else
            :to="item.link"
            class="pure-nav-link"
            @click="expanded = false"
          >
            <span v-if="item.icon" :class="item.icon" class="pure-nav-icon" aria-hidden="true" />
            {{ item.text }}
          </RouterLink>
        </template>
      </nav>

      <div class="pure-header-actions">
        <button
          type="button"
          class="pure-icon-btn"
          :title="isDark ? t('pure.header.toLight') : t('pure.header.toDark')"
          :aria-label="isDark ? t('pure.header.toLight') : t('pure.header.toDark')"
          @click="toggleDark"
        >
          <span v-if="isDark" class="i-ri-moon-line" />
          <span v-else class="i-ri-sun-line" />
        </button>
        <RouterLink
          v-if="showSearch"
          to="/search"
          class="pure-icon-btn pure-search-btn"
          :title="t('pure.header.search')"
          :aria-label="t('pure.header.search')"
          @click="expanded = false"
        >
          <span class="i-ri-search-line" />
        </RouterLink>
        <button
          type="button"
          class="pure-icon-btn pure-menu-btn"
          :aria-label="t('pure.header.menu')"
          :aria-expanded="expanded"
          @click="expanded = !expanded"
        >
          <span class="i-ri-menu-line" />
        </button>
      </div>
    </div>
  </header>
</template>

<style scoped>
.pure-header {
  position: sticky;
  top: 1rem;
  z-index: 50;
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 3rem;
  border: 1px solid transparent;
  border-radius: 0.75rem;
  transition:
    padding 0.3s,
    transform 0.3s,
    margin-inline 0.3s,
    border-color 0.15s,
    box-shadow 0.15s;
}

/* 背景与模糊放在伪元素上，避免父级 backdrop-filter 形成 Backdrop Root，
 * 导致展开菜单的 backdrop-filter 失效、两者半透明观感不一致 */
.pure-header::before {
  position: absolute;
  inset: 0;
  z-index: -1;
  border-radius: inherit;
  background-color: transparent;
  content: '';
  pointer-events: none;
  transition: background-color 0.15s;
}

.pure-header.is-not-top {
  padding-left: 0.375rem;
  padding-right: 0.375rem;
  border-color: hsl(var(--pure-border));
  box-shadow:
    rgb(255 255 255) 0 0 0 0,
    rgb(24 24 27 / 0.08) 0 0 0 1px,
    rgb(39 39 42 / 0.08) 0 10px 15px -3px,
    rgb(39 39 42 / 0.08) 0 4px 6px -4px;
}

.pure-header.is-not-top::before {
  background-color: hsl(var(--pure-background) / var(--pure-header-bg-opacity, 0.5));
  -webkit-backdrop-filter: var(--pure-header-backdrop-filter, blur(6px));
  backdrop-filter: var(--pure-header-backdrop-filter, blur(6px));
}

html.dark .pure-header.is-not-top::before {
  background-color: hsl(var(--pure-muted) / var(--pure-header-bg-opacity, 0.5));
}

.pure-header.is-hidden {
  transform: translateY(-5rem);
}

@media (min-width: 800px) {
  .pure-header.is-not-top {
    margin-inline: 8%;
  }
}

.pure-brand {
  z-index: 30;
  color: hsl(var(--pure-foreground));
  font-size: 1.25rem;
  font-weight: 600;
  line-height: 1.75rem;
  text-decoration: none;
  transition: margin-inline 0.3s;
}

.pure-header.is-not-top .pure-brand {
  margin-inline-start: 0.5rem;
}

@media (min-width: 640px) {
  .pure-header.is-not-top .pure-brand {
    margin-inline-start: 0.75rem;
  }
}

.pure-header-right {
  display: flex;
  align-items: center;
  column-gap: 0.5rem;
}

.pure-nav {
  display: flex;
  align-items: center;
}

.pure-nav-link {
  display: inline-flex;
  flex: none;
  align-items: center;
  gap: 0.25rem;
  padding: 0.5rem 0.75rem;
  color: hsl(var(--pure-foreground));
  font-size: 1rem;
  font-weight: 500;
  line-height: 1.5rem;
  text-decoration: none;
  transition: color 0.2s ease;
}

.pure-nav-icon {
  width: 1.125rem;
  height: 1.125rem;
}

.pure-nav-link:hover,
.pure-nav-link.router-link-active {
  color: hsl(var(--pure-primary));
}

.pure-search-btn {
  text-decoration: none;
}

.pure-search-btn.router-link-active {
  color: hsl(var(--pure-primary));
}

.pure-header-actions {
  z-index: 30;
  display: flex;
  column-gap: 1rem;
}

.pure-header.is-not-top .pure-header-actions {
  column-gap: 0.5rem;
}

.pure-icon-btn {
  box-sizing: content-box;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 1.25rem;
  height: 1.25rem;
  padding: 0.375rem;
  border: 1px solid hsl(var(--pure-border));
  border-radius: 0.375rem;
  background-color: transparent;
  color: hsl(var(--pure-foreground));
  font-size: 1.25rem;
  line-height: 1;
  cursor: pointer;
  transition:
    color 0.2s ease,
    background-color 0.2s ease,
    border-color 0.2s ease,
    border-radius 0.2s ease;
}

.pure-icon-btn > span {
  width: 1.25rem;
  height: 1.25rem;
}

.pure-icon-btn:hover {
  color: hsl(var(--pure-primary));
  background-color: hsl(var(--pure-border));
}

.pure-header.is-not-top .pure-icon-btn {
  border-radius: 0.75rem;
}

.pure-menu-btn {
  display: none;
}

@media (max-width: 640px) {
  .pure-header-actions,
  .pure-header.is-not-top .pure-header-actions {
    column-gap: 0.375rem;
  }

  .pure-menu-btn {
    display: inline-flex;
  }

  .pure-nav {
    position: absolute;
    top: 3rem;
    right: 0;
    left: auto;
    flex-direction: column;
    align-items: flex-end;
    width: max-content;
    max-width: 100%;
    padding: 0.5rem 1rem;
    border: 1px solid hsl(var(--pure-border));
    border-radius: 0.75rem;
    background-color: hsl(var(--pure-background) / var(--pure-header-bg-opacity, 0.5));
    -webkit-backdrop-filter: var(--pure-header-backdrop-filter, blur(6px));
    backdrop-filter: var(--pure-header-backdrop-filter, blur(6px));
    box-shadow:
      rgb(24 24 27 / 0.08) 0 0 0 1px,
      rgb(39 39 42 / 0.08) 0 10px 15px -3px,
      rgb(39 39 42 / 0.08) 0 4px 6px -4px;
    opacity: 0;
    visibility: hidden;
    transform: translateY(-0.25rem);
    transition:
      opacity 0.2s ease,
      transform 0.2s ease,
      visibility 0.2s;
  }

  .pure-header.is-expanded .pure-nav {
    opacity: 1;
    visibility: visible;
    transform: translateY(0);
  }

  .pure-nav-link {
    justify-content: flex-end;
    width: auto;
    padding: 0.5rem 0;
    text-align: right;
  }

  html.dark .pure-nav {
    background-color: hsl(var(--pure-muted) / var(--pure-header-bg-opacity, 0.5));
  }
}

/* 不支持 backdrop-filter 时回退为不透明背景，避免半透明底色影响文字可读性 */
@supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {
  .pure-header.is-not-top::before {
    background-color: hsl(var(--pure-background));
  }

  html.dark .pure-header.is-not-top::before {
    background-color: hsl(var(--pure-muted));
  }

  @media (max-width: 640px) {
    .pure-nav {
      background-color: hsl(var(--pure-background));
    }

    html.dark .pure-nav {
      background-color: hsl(var(--pure-muted));
    }
  }
}
</style>
