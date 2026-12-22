<script lang="ts" setup>
import { useAppStore, useSiteConfig } from 'valaxy'
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useThemeConfig } from '../composables'

const route = useRoute()
const appStore = useAppStore()
const siteConfig = useSiteConfig()
const themeConfig = useThemeConfig()

const nav = computed(() => themeConfig.value.nav || [])
const isDark = computed(() => appStore.isDark)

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
  >
    <RouterLink
      class="pure-brand"
      to="/"
      :aria-label="siteConfig.title"
    >
      {{ siteConfig.title }}
    </RouterLink>

    <div class="pure-header-right">
      <nav class="pure-nav" aria-label="主导航">
        <RouterLink
          v-for="item in nav"
          :key="item.link"
          :to="item.link"
          class="pure-nav-link"
          @click="expanded = false"
        >
          {{ item.text }}
        </RouterLink>
        <RouterLink
          to="/search"
          class="pure-nav-link pure-nav-search"
          title="搜索"
          aria-label="搜索"
          @click="expanded = false"
        >
          <span class="i-ri-search-line" />
        </RouterLink>
      </nav>

      <div class="pure-header-actions">
        <button
          type="button"
          class="pure-icon-btn"
          :title="isDark ? '切换为浅色模式' : '切换为深色模式'"
          :aria-label="isDark ? '切换为浅色模式' : '切换为深色模式'"
          @click="toggleDark"
        >
          <span v-if="isDark" class="i-ri-moon-line" />
          <span v-else class="i-ri-sun-line" />
        </button>
        <button
          type="button"
          class="pure-icon-btn pure-menu-btn"
          aria-label="菜单"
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
    background-color 0.15s,
    box-shadow 0.15s;
}

.pure-header.is-not-top {
  padding-left: 0.375rem;
  padding-right: 0.375rem;
  border-color: hsl(var(--pure-border));
  background-color: hsl(var(--pure-background));
  box-shadow:
    rgb(255 255 255) 0 0 0 0,
    rgb(24 24 27 / 0.08) 0 0 0 1px,
    rgb(39 39 42 / 0.08) 0 10px 15px -3px,
    rgb(39 39 42 / 0.08) 0 4px 6px -4px;
}

:global(html.dark) .pure-header.is-not-top {
  background-color: hsl(var(--pure-muted));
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
  font-weight: 500;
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
  flex: none;
  padding: 0.5rem 0.75rem;
  color: hsl(var(--pure-foreground));
  font-size: 1rem;
  font-weight: 500;
  line-height: 1.5rem;
  text-decoration: none;
  transition: color 0.2s ease;
}

.pure-nav-link:hover,
.pure-nav-link.router-link-active {
  color: hsl(var(--pure-primary));
}

.pure-nav-search {
  display: inline-flex;
  align-items: center;
  padding-inline: 0.5rem;
  font-size: 1.25rem;
}

.pure-nav-search > span {
  width: 1.25rem;
  height: 1.25rem;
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
  .pure-menu-btn {
    display: inline-flex;
  }

  .pure-nav {
    position: absolute;
    top: 3rem;
    right: 0;
    left: 0;
    flex-direction: column;
    align-items: stretch;
    padding: 0.5rem 1rem;
    border: 1px solid hsl(var(--pure-border));
    border-radius: 0.75rem;
    background-color: hsl(var(--pure-background));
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
    width: 100%;
    padding: 0.5rem 0;
    text-align: right;
  }

  .pure-nav-search {
    justify-content: flex-end;
    padding-inline: 0;
  }
}
</style>
