<script lang="ts" setup>
import { computed, inject } from 'vue'
import { pureTabsKey } from '../composables/pureTabs'

defineProps<{
  /** 标签页标题 */
  label: string
}>()

const ctx = inject(pureTabsKey, undefined)
const index = ctx ? ctx.register() : 0
const active = computed(() => !ctx || ctx.activeIndex.value === index)
const tabId = ctx ? ctx.tabId(index) : undefined
const panelId = ctx ? ctx.panelId(index) : undefined
</script>

<template>
  <div
    v-show="active"
    :id="panelId"
    class="pure-tab-panel"
    role="tabpanel"
    :aria-labelledby="tabId"
  >
    <slot />
  </div>
</template>

<style scoped>
.pure-tab-panel {
  display: block;
}

.pure-tab-panel > :deep(:first-child) {
  margin-top: 0;
}

.pure-tab-panel > :deep(:last-child) {
  margin-bottom: 0;
}
</style>
