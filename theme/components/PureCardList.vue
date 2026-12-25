<script lang="ts" setup>
import type { PureCardListItem } from '../types'
import PureCardListItems from './PureCardListItems.vue'

withDefaults(defineProps<{
  /** 列表标题 */
  title: string
  /** 列表项（可嵌套 children） */
  list: PureCardListItem[]
  /** 使用折叠面板承载列表 */
  collapse?: boolean
}>(), {
  collapse: false,
})
</script>

<template>
  <PureCollapse v-if="collapse" :title="title">
    <PureCardListItems :items="list" />
  </PureCollapse>
  <div v-else class="pure-card-list">
    <p class="pure-card-list-title">
      {{ title }}
    </p>
    <PureCardListItems :items="list" />
  </div>
</template>

<style scoped>
.pure-card-list {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin: 0.75rem 0;
  padding: 0.75rem 1rem;
  border: 1px solid hsl(var(--pure-border));
  border-radius: 0.75rem;
}

@media (min-width: 640px) {
  .pure-card-list {
    padding: 1rem;
  }
}

.pure-card-list-title {
  margin: 0;
  color: hsl(var(--pure-foreground));
  font-size: 1.125rem;
  font-weight: 500;
  line-height: 1.75rem;
}
</style>
