<script setup lang="ts">
import type { Post } from 'valaxy'
import { usePostList } from 'valaxy'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

const props = withDefaults(defineProps<{
  type?: string
  posts?: Post[]
  hideIndex?: boolean
  detailed?: boolean
  limit?: number
  page?: number
  pageSize?: number
}>(), {
  hideIndex: false,
  detailed: false,
})

const routes = usePostList({ type: props.type || '' })
const { t } = useI18n()

const posts = computed(() => {
  let list = props.posts || routes.value
  if (props.hideIndex)
    list = list.filter(post => post.hide !== 'index' && post.hide !== true)
  if (props.page && props.pageSize) {
    const start = (props.page - 1) * props.pageSize
    list = list.slice(start, start + props.pageSize)
  }
  else if (props.limit) {
    list = list.slice(0, props.limit)
  }
  return list
})
</script>

<template>
  <ul v-if="posts.length" class="pure-post-list">
    <li v-for="(post, index) in posts" :key="post.path">
      <PurePostPreview :post="post" :detailed="detailed" :priority="index === 0" />
    </li>
  </ul>
  <p v-else class="pure-post-empty">
    {{ t('pure.posts.empty') }}
  </p>
</template>

<style scoped>
.pure-post-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.pure-post-empty {
  margin: 0;
  padding: 2rem 0;
  color: hsl(var(--pure-muted-foreground));
  text-align: center;
}
</style>
