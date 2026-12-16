<script lang="ts" setup>
import { usePageTitle } from '../../composables'

usePageTitle('文章')
</script>

<template>
  <PurePostListPage :page="1" />
</template>

<route lang="yaml">
meta:
  layout: default
</route>
