<script lang="ts" setup>
import { useI18n } from 'vue-i18n'
import { usePageTitle } from '../composables'

const { t } = useI18n()

usePageTitle(() => t('pure.pages.home'))
</script>

<template>
  <PureHome />
</template>

<route lang="yaml">
meta:
  layout: home
</route>
