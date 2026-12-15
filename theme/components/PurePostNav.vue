<script lang="ts" setup>
import { usePrevNext } from 'valaxy'
import { computed } from 'vue'
import { resolvePostUrl } from '../utils'

const [prev, next] = usePrevNext()

const prevPost = computed(() => {
  const post = prev.value
  return post ? { title: post.title, to: resolvePostUrl(post) } : null
})
const nextPost = computed(() => {
  const post = next.value
  return post ? { title: post.title, to: resolvePostUrl(post) } : null
})
</script>

<template>
  <nav v-if="prevPost || nextPost" class="pure-post-nav" aria-label="文章导航">
    <div class="pure-post-nav-item">
      <template v-if="nextPost">
        <span class="pure-post-nav-label">上一篇</span>
        <RouterLink class="pure-post-nav-link" :to="nextPost.to">
          {{ nextPost.title }}
        </RouterLink>
      </template>
    </div>
    <div class="pure-post-nav-item pure-post-nav-item-next">
      <template v-if="prevPost">
        <span class="pure-post-nav-label">下一篇</span>
        <RouterLink class="pure-post-nav-link" :to="prevPost.to">
          {{ prevPost.title }}
        </RouterLink>
      </template>
    </div>
  </nav>
</template>

<style scoped>
.pure-post-nav {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
  margin-top: 2rem;
  padding-top: 1.25rem;
  border-top: 1px solid hsl(var(--pure-border));
}

.pure-post-nav-item {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  min-width: 0;
}

.pure-post-nav-label {
  color: hsl(var(--pure-muted-foreground));
  font-size: 0.75rem;
  letter-spacing: 0.05em;
  text-transform: uppercase;
}

.pure-post-nav-link {
  color: hsl(var(--pure-primary));
  font-size: 0.875rem;
  line-height: 1.4;
  text-decoration: none;
  overflow-wrap: anywhere;
}

.pure-post-nav-link:hover {
  text-decoration: underline;
  text-underline-offset: 3px;
}

@media (min-width: 640px) {
  .pure-post-nav {
    grid-template-columns: 1fr 1fr;
  }

  .pure-post-nav-item-next {
    align-items: flex-end;
    text-align: right;
  }
}
</style>
