<script lang="ts" setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute } from 'vue-router'
import { usePageTitle } from '../../composables'

const route = useRoute()
const { t } = useI18n()
const page = computed(() => {
  const params = route.params as { page?: string | string[] }
  const value = Array.isArray(params.page) ? params.page[0] : params.page
  return Math.max(2, Number.parseInt(String(value || '2'), 10) || 2)
})

usePageTitle(() => t('pure.posts.postsPageTitle', { page: page.value }))
</script>

<template>
  <PurePostListPage :page="page" />
</template>

<route lang="yaml">
meta:
  layout: default
</route>
