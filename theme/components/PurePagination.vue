<script lang="ts" setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

const props = withDefaults(defineProps<{
  page?: number
  total: number
  pageSize: number
}>(), {
  page: 1,
})

const { t } = useI18n()

const current = computed(() => props.page ?? 1)
const totalPages = computed(() => Math.max(1, Math.ceil(props.total / props.pageSize)))
const pages = computed(() => Array.from({ length: totalPages.value }, (_, i) => i + 1))
const show = computed(() => totalPages.value > 1)

function to(page: number) {
  return page === 1 ? '/posts' : `/posts/${page}`
}
</script>

<template>
  <nav v-if="show" class="pure-pagination" :aria-label="t('pure.pages.posts')">
    <RouterLink
      v-if="current > 1"
      class="pure-page-btn"
      :to="to(current - 1)"
      :aria-label="t('pure.pagination.prev')"
    >
      <span class="i-ri-arrow-left-s-line" />
    </RouterLink>

    <RouterLink
      v-for="i in pages"
      :key="i"
      class="pure-page-btn"
      :class="{ 'is-active': i === current }"
      :to="to(i)"
      :aria-current="i === current ? 'page' : undefined"
    >
      {{ i }}
    </RouterLink>

    <RouterLink
      v-if="current < totalPages"
      class="pure-page-btn"
      :to="to(current + 1)"
      :aria-label="t('pure.pagination.next')"
    >
      <span class="i-ri-arrow-right-s-line" />
    </RouterLink>
  </nav>
</template>

<style scoped>
.pure-pagination {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 0.375rem;
  margin-top: 2rem;
}

.pure-page-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 2rem;
  height: 2rem;
  padding-inline: 0.5rem;
  border: 1px solid hsl(var(--pure-border));
  border-radius: 0.5rem;
  background-color: hsl(var(--pure-card));
  color: hsl(var(--pure-foreground));
  font-size: 0.875rem;
  text-decoration: none;
  transition:
    color 0.2s ease,
    background-color 0.2s ease,
    border-color 0.2s ease;
}

.pure-page-btn:hover,
.pure-page-btn.is-active {
  border-color: hsl(var(--pure-primary));
  color: hsl(var(--pure-primary));
  background-color: hsl(var(--pure-muted));
}

.pure-page-btn.is-active {
  font-weight: 600;
}

.pure-page-btn:focus-visible {
  outline: 2px solid hsl(var(--pure-primary));
  outline-offset: 2px;
}
</style>
