<script lang="ts" setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { usePageTitle } from '../../composables'

const route = useRoute()
const page = computed(() => {
  const params = route.params as { page?: string | string[] }
  const value = Array.isArray(params.page) ? params.page[0] : params.page
  return Math.max(2, Number.parseInt(String(value || '2'), 10) || 2)
})

usePageTitle(computed(() => `文章 - 第 ${page.value} 页`))
</script>

<template>
  <PurePostListPage :page="page" />
</template>

<route lang="yaml">
meta:
  layout: default
</route>
