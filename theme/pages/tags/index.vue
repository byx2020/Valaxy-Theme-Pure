<script lang="ts" setup>
import { useTags } from 'valaxy'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { usePageTitle } from '../../composables'
import { getTagUrl } from '../../utils'

const { t } = useI18n()

usePageTitle(() => t('pure.pages.tags'))

const tags = useTags()

const tagList = computed(() => {
  return [...tags.value.entries()]
    .map(([name, info]) => ({ name, count: info.count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, 'zh-CN'))
})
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
      {{ t('pure.pages.tags') }}
    </h1>

    <ul class="pure-tag-cloud">
      <li v-for="item in tagList" :key="item.name">
        <RouterLink class="pure-tag-pill" :class="{ 'is-popular': item.count > 1 }" :to="getTagUrl(item.name)">
          <span>{{ item.name }}</span>
          <span class="pure-tag-count">{{ item.count }}</span>
        </RouterLink>
      </li>
    </ul>
  </main>
</template>

<style scoped>
.pure-tags-summary {
  margin: 0 0 1.25rem;
  color: hsl(var(--pure-muted-foreground));
  font-size: 0.875rem;
}

.pure-tag-cloud {
  display: flex;
  flex-wrap: wrap;
  gap: 0.625rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.pure-tag-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  padding: 0.25rem 0.75rem;
  border: 1px solid hsl(var(--pure-border));
  border-radius: 9999px;
  background-color: hsl(var(--pure-card));
  color: hsl(var(--pure-foreground));
  font-size: 0.875rem;
  line-height: 1.5;
  text-decoration: none;
  transition:
    color 0.2s ease,
    background-color 0.2s ease,
    border-color 0.2s ease;
}

.pure-tag-pill.is-popular {
  padding: 0.375rem 0.9375rem;
  font-size: 1.125rem;
}

.pure-tag-pill:hover {
  border-color: hsl(var(--pure-primary));
  color: hsl(var(--pure-primary));
  background-color: hsl(var(--pure-muted));
}

.pure-tag-count {
  color: hsl(var(--pure-muted-foreground));
  font-size: 0.75rem;
}

.pure-tag-pill:hover .pure-tag-count {
  color: hsl(var(--pure-primary));
}
</style>
