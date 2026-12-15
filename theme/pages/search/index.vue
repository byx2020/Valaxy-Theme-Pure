<script lang="ts" setup>
import { useLocalSearch } from 'valaxy'
import { onMounted, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'

const query = ref('')
const { results, loading, load } = useLocalSearch(query)
const { locale } = useI18n()

onMounted(() => {
  load(locale.value || 'root')
})

watch(locale, (value) => {
  load(value || 'root')
})

function resultLink(id: string) {
  return String(id).replace(/\.html$/, '') || '/'
}
</script>

<template>
  <main class="pure-view">
    <div class="pure-back-row">
      <RouterLink class="pure-back-btn" to="/">
        <span class="i-ri-arrow-left-line" aria-hidden="true" />
        返回
      </RouterLink>
    </div>

    <h1 class="pure-page-title">
      搜索
    </h1>

    <div class="pure-search-box">
      <span class="i-ri-search-line pure-search-icon" aria-hidden="true" />
      <input
        v-model="query"
        class="pure-search-input"
        type="search"
        placeholder="搜索文章标题、标签或正文…"
        aria-label="搜索文章"
        autocomplete="off"
      >
    </div>

    <p v-if="loading" class="pure-search-hint">
      正在加载搜索索引…
    </p>
    <p v-else-if="query && !results.length" class="pure-search-hint">
      没有找到与「{{ query }}」相关的内容
    </p>

    <ul v-if="results.length" class="pure-search-results">
      <li v-for="item in results" :key="item.id" class="pure-search-item">
        <RouterLink class="pure-search-link" :to="resultLink(item.id)">
          {{ item.title || resultLink(item.id) }}
        </RouterLink>
        <div v-if="item.titles?.length" class="pure-search-titles">
          {{ item.titles.join(' / ') }}
        </div>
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

.pure-search-results {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin: 1.25rem 0 0;
  padding: 0;
  list-style: none;
}

.pure-search-item {
  padding: 0.75rem 1rem;
  border: 1px solid hsl(var(--pure-border));
  border-radius: 0.75rem;
  background-color: hsl(var(--pure-card));
}

.pure-search-link {
  color: hsl(var(--pure-foreground));
  font-weight: 500;
  text-decoration: none;
}

.pure-search-link:hover {
  color: hsl(var(--pure-primary));
}

.pure-search-titles {
  margin-top: 0.25rem;
  color: hsl(var(--pure-muted-foreground));
  font-size: 0.8125rem;
}
</style>
