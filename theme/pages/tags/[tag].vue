<script lang="ts" setup>
import type { PurePost } from '../../utils'
import { usePostList } from 'valaxy'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute } from 'vue-router'
import { usePageTitle } from '../../composables'

const route = useRoute()
const posts = usePostList()
const { t } = useI18n()

const tag = computed(() => {
  const params = route.params as { tag?: string | string[] }
  const raw = Array.isArray(params.tag) ? params.tag[0] : params.tag
  const value = String(raw || '')
  try {
    return decodeURIComponent(value)
  }
  catch {
    return value
  }
})

usePageTitle(() => tag.value ? t('pure.posts.tagPageTitle', { tag: tag.value }) : t('pure.pages.tags'))

const list = computed(() => {
  return (posts.value as PurePost[]).filter((post) => {
    const tags = post.tags
    if (!tags)
      return false
    if (Array.isArray(tags))
      return tags.map(String).includes(tag.value)
    return String(tags) === tag.value
  })
})
</script>

<template>
  <main class="pure-view">
    <div class="pure-back-row">
      <RouterLink class="pure-back-btn" to="/tags">
        <PureButtonIcon direction="back" />
        {{ t('pure.common.back') }}
      </RouterLink>
    </div>

    <h1 class="pure-page-title">
      #{{ tag }}
    </h1>

    <p class="pure-tag-summary">
      {{ t('pure.tags.summary', { count: list.length }) }}
    </p>

    <PurePostList :posts="list" detailed />
  </main>
</template>

<style scoped>
.pure-tag-summary {
  margin: -0.5rem 0 1.25rem;
  color: hsl(var(--pure-muted-foreground));
  font-size: 0.875rem;
}
</style>
