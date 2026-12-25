<script lang="ts" setup>
import { useI18n } from 'vue-i18n'
import { usePageTitle } from '../../composables'

const { t } = useI18n()

usePageTitle(() => t('pure.pages.posts'))
</script>

<template>
  <PurePostListPage :page="1" />
</template>

<route lang="yaml">
meta:
  layout: default
</route>
