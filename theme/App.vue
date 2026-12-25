<script lang="ts" setup>
import { useHead } from '@unhead/vue'
import { computed } from 'vue'
import { useThemeConfig } from './composables'
import { normalizeColorToHex } from './utils/color'

const themeConfig = useThemeConfig()
// 静态主题色，避免跟随暗色模式变化导致 SSR / 客户端水合不一致
const themeColor = computed(() => normalizeColorToHex(themeConfig.value.colors?.primary))

useHead({
  meta: [
    { name: 'theme-color', content: themeColor },
    { name: 'msapplication-TileColor', content: themeColor },
  ],
})
</script>

<template>
  <slot />
</template>
