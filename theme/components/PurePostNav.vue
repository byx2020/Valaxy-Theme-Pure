<script lang="ts" setup>
import { useLocaleTitle, usePostList } from 'valaxy'
import { computed, onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute } from 'vue-router'
import { resolvePostUrl } from '../utils'

const route = useRoute()
const posts = usePostList()
const { t } = useI18n()
const index = computed(() => {
  const current = resolvePostUrl({ path: route.path })
  return posts.value.findIndex(post => resolvePostUrl(post) === current)
})
const prev = computed(() => index.value > 0 ? posts.value[index.value - 1] : null)
const next = computed(() => index.value >= 0 ? posts.value[index.value + 1] || null : null)
const prevTitle = useLocaleTitle(prev)
const nextTitle = useLocaleTitle(next)
const prevPost = computed(() => prev.value ? { title: prevTitle.value, to: resolvePostUrl(prev.value) } : null)
const nextPost = computed(() => next.value ? { title: nextTitle.value, to: resolvePostUrl(next.value) } : null)
// Valaxy 的 route/meta 表在 SSR 与客户端水合初期可能尚未完全一致，
// 上下篇链接改为挂载后再渲染，避免文章页 SSR 水合不一致。
const mounted = ref(false)

onMounted(() => {
  mounted.value = true
})
</script>

<template>
  <nav v-if="mounted && (prevPost || nextPost)" class="pure-post-nav" :aria-label="t('pure.posts.navAria')">
    <div class="pure-post-nav-item">
      <template v-if="nextPost">
        <span class="pure-post-nav-label">{{ t('pure.posts.previous') }}</span>
        <RouterLink class="pure-post-nav-link" :to="nextPost.to">
          {{ nextPost.title }}
        </RouterLink>
      </template>
    </div>
    <div class="pure-post-nav-item pure-post-nav-item-next">
      <template v-if="prevPost">
        <span class="pure-post-nav-label">{{ t('pure.posts.next') }}</span>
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
