<script lang="ts" setup>
import { usePageTitle } from '../composables'

usePageTitle('主页')
</script>

<template>
  <PureHome />
</template>

<route lang="yaml">
meta:
  layout: home
</route>
