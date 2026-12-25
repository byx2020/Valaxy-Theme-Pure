<script lang="ts" setup>
import { useDebounce } from '@vueuse/core'
import { useFuseSearch } from 'valaxy'
import { computed, onMounted, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'
import { usePageTitle } from '../../composables'

const { t } = useI18n()

usePageTitle(() => t('pure.pages.search'))

const router = useRouter()
const keyword = ref('')
const query = useDebounce(computed(() => keyword.value.trim()), 150)
const { results, fetchFuseListData } = useFuseSearch(query, { resultLimit: 10 })

const loading = ref(false)
const failed = ref(false)
const activeIndex = ref(-1)
let loaded = false

const showResults = computed(() => !!query.value && results.value.length > 0)

async function load() {
  if (loaded || loading.value)
    return
  loading.value = true
  failed.value = false
  try {
    await fetchFuseListData()
    loaded = true
  }
  catch {
    failed.value = true
  }
  finally {
    loading.value = false
  }
}

onMounted(load)

watch(results, () => {
  activeIndex.value = -1
})

function onKeydown(event: KeyboardEvent) {
  if (event.isComposing)
    return
  const list = results.value
  if (event.key === 'Escape') {
    if (keyword.value) {
      event.preventDefault()
      keyword.value = ''
      activeIndex.value = -1
    }
    return
  }
  if (!list.length)
    return
  if (event.key === 'ArrowDown') {
    event.preventDefault()
    activeIndex.value = (activeIndex.value + 1) % list.length
  }
  else if (event.key === 'ArrowUp') {
    event.preventDefault()
    activeIndex.value = (activeIndex.value - 1 + list.length) % list.length
  }
  else if (event.key === 'Enter' && activeIndex.value >= 0) {
    event.preventDefault()
    const target = list[activeIndex.value]
    if (target)
      router.push(resultLink(target.item.link))
  }
}

function resultLink(link: string) {
  if (!link.startsWith('/') || link.endsWith('/') || /[?#]/.test(link))
    return link
  return `${link}/`
}

function formatExcerpt(text = '') {
  const clean = text
    .replace(/<!--[\s\S]*?(?:-->|$)/g, ' ')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)?/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)?/g, '$1')
    .replace(/<?https?:\/\/[^\s>)]+>?/g, ' ')
    .replace(/<[^>]*>/g, ' ')
    .replace(/^:::.*$/gm, ' ')
    .replace(/^\s*(?:#{1,6}|[-*+>]|\d+\.)\s+/gm, ' ')
    .replace(/[`*_~|]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
  return clean.length > 140 ? `${clean.slice(0, 140)}…` : clean
}
</script>

<template>
  <main class="pure-view">
    <div class="pure-back-row">
      <RouterLink class="pure-back-btn" to="/">
        <PureButtonIcon direction="back" />
        {{ t('pure.common.back') }}
      </RouterLink>
    </div>

    <h1 class="pure-page-title">
      {{ t('pure.pages.search') }}
    </h1>

    <div class="pure-search-box">
      <span class="i-ri-search-line pure-search-icon" aria-hidden="true" />
      <input
        v-model="keyword"
        class="pure-search-input"
        type="search"
        :placeholder="t('pure.search.placeholder')"
        :aria-label="t('pure.search.ariaLabel')"
        autocomplete="off"
        @keydown="onKeydown"
      >
    </div>

    <p v-if="loading" class="pure-search-hint" role="status" aria-live="polite">
      {{ t('pure.search.loading') }}
    </p>
    <p v-else-if="failed" class="pure-search-hint pure-search-error" role="alert">
      {{ t('pure.search.failed') }}
      <button type="button" class="pure-search-retry" @click="load">
        {{ t('pure.search.retry') }}
      </button>
    </p>
    <p v-else-if="query && !results.length" class="pure-search-hint" role="status" aria-live="polite">
      {{ t('pure.search.noResults', { query }) }}
    </p>
    <p v-else-if="query" class="pure-search-hint" role="status" aria-live="polite">
      {{ t('pure.search.results', { count: results.length }) }}
    </p>
    <p v-else class="pure-search-hint">
      {{ t('pure.search.hint') }}
    </p>

    <ul v-if="showResults" class="pure-search-results">
      <li
        v-for="(result, index) in results"
        :key="result.item.link"
        class="pure-search-item"
        :class="{ 'is-active': index === activeIndex }"
        @mouseenter="activeIndex = index"
      >
        <RouterLink class="pure-search-link" :to="resultLink(result.item.link)">
          <span class="pure-search-title">{{ result.item.title || result.item.link }}</span>
          <span v-if="result.item.excerpt" class="pure-search-excerpt">
            {{ formatExcerpt(result.item.excerpt) }}
          </span>
          <span v-if="result.item.tags?.length" class="pure-search-tags">
            <span v-for="tag in result.item.tags" :key="tag" class="pure-search-tag">#{{ tag }}</span>
          </span>
        </RouterLink>
      </li>
    </ul>
  </main>
</template>

<style scoped>
.pure-search-box {
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;
}

.pure-search-icon {
  position: absolute;
  left: 0.875rem;
  color: hsl(var(--pure-muted-foreground));
  font-size: 1.125rem;
  pointer-events: none;
}

.pure-search-input {
  width: 100%;
  padding: 0.625rem 1rem 0.625rem 2.5rem;
  border: 1px solid hsl(var(--pure-border));
  border-radius: 0.75rem;
  background-color: hsl(var(--pure-card));
  color: hsl(var(--pure-foreground));
  font-size: 0.9375rem;
  line-height: 1.5;
  outline: none;
  transition:
    border-color 0.2s ease,
    box-shadow 0.2s ease;
}

.pure-search-input:focus {
  border-color: hsl(var(--pure-primary));
  box-shadow: 0 0 0 3px hsl(var(--pure-primary) / 0.15);
}

.pure-search-hint {
  margin: 1.25rem 0 0;
  color: hsl(var(--pure-muted-foreground));
  font-size: 0.875rem;
}

.pure-search-error {
  color: hsl(var(--pure-destructive, 0 84% 60%));
}

.pure-search-retry {
  padding: 0;
  border: 0;
  background: transparent;
  color: hsl(var(--pure-primary));
  font: inherit;
  text-decoration: underline;
  text-underline-offset: 2px;
  cursor: pointer;
}

.pure-search-results {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin: 0.75rem 0 0;
  padding: 0;
  list-style: none;
}

.pure-search-item {
  padding: 0.75rem 1rem;
  border: 1px solid hsl(var(--pure-border));
  border-radius: 0.75rem;
  background-color: hsl(var(--pure-card));
  transition:
    border-color 0.2s ease,
    background-color 0.2s ease;
}

.pure-search-item:hover,
.pure-search-item.is-active {
  border-color: hsl(var(--pure-primary) / 0.45);
  background-color: hsl(var(--pure-muted));
}

.pure-search-link {
  display: flex;
  flex-direction: column;
  gap: 0.375rem;
  color: hsl(var(--pure-foreground));
  text-decoration: none;
}

.pure-search-link:focus-visible {
  border-radius: 0.25rem;
  outline: 2px solid hsl(var(--pure-primary));
  outline-offset: 2px;
}

.pure-search-title {
  font-size: 1rem;
  font-weight: 600;
  line-height: 1.5;
  transition: color 0.2s ease;
}

.pure-search-item:hover .pure-search-title,
.pure-search-item.is-active .pure-search-title {
  color: hsl(var(--pure-primary));
}

.pure-search-excerpt {
  display: -webkit-box;
  overflow: hidden;
  color: hsl(var(--pure-muted-foreground));
  font-size: 0.875rem;
  line-height: 1.7;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  line-clamp: 2;
}

.pure-search-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.375rem;
}

.pure-search-tag {
  padding: 0.125rem 0.5rem;
  border-radius: 999px;
  background-color: hsl(var(--pure-muted));
  color: hsl(var(--pure-muted-foreground));
  font-size: 0.75rem;
  line-height: 1.5;
}

.pure-search-item:hover .pure-search-tag,
.pure-search-item.is-active .pure-search-tag {
  background-color: hsl(var(--pure-card));
}
</style>
