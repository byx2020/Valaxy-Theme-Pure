<script lang="ts" setup>
import type { PureProjectItem } from '../types'

withDefaults(defineProps<{
  project: PureProjectItem
  /** 首屏项目卡片优先加载其图片（LCP 优化） */
  priority?: boolean
}>(), {
  priority: false,
})
</script>

<template>
  <a
    class="pure-project-card"
    :href="project.link"
    target="_blank"
    rel="noopener"
  >
    <img
      v-if="project.image"
      class="pure-project-image"
      :src="project.image"
      :srcset="project.imageSrcset"
      :sizes="project.imageSizes"
      :alt="project.title"
      :loading="priority ? 'eager' : 'lazy'"
      :fetchpriority="priority ? 'high' : undefined"
      decoding="async"
    >
    <div class="pure-project-fg">
      <h3 class="pure-project-title">
        {{ project.title }}
      </h3>
      <p class="pure-project-desc">
        {{ project.description }}
      </p>
    </div>
  </a>
</template>

<style scoped>
.pure-project-card {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  min-height: 9rem;
  overflow: hidden;
  border: 1px solid hsl(var(--pure-border));
  border-radius: 1rem;
  background-color: hsl(var(--pure-muted));
  color: hsl(var(--pure-foreground));
  text-decoration: none;
  transition:
    border-color 0.2s ease,
    box-shadow 0.2s ease;
}

.pure-project-card:hover {
  border-color: hsl(var(--pure-foreground) / 0.25);
  box-shadow: 0 1px 3px rgb(0 0 0 / 0.1);
}

.pure-project-card:focus-visible {
  outline: 2px solid hsl(var(--pure-primary));
  outline-offset: 2px;
}

.pure-project-image {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0.6;
  transition: opacity 0.2s ease;
}

.pure-project-card:hover .pure-project-image {
  opacity: 1;
}

html.dark .pure-project-image {
  opacity: 0.35;
}

html.dark .pure-project-card:hover .pure-project-image {
  opacity: 0.55;
}

.pure-project-fg {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: 0.125rem;
  padding: 9rem 1.25rem 1rem;
  background: linear-gradient(to bottom, transparent 0%, hsl(var(--pure-card)) 80%);
  transition: background 0.2s ease;
}

.pure-project-card:hover .pure-project-fg {
  background: linear-gradient(to bottom, transparent 0%, hsl(var(--pure-card)) 100%);
}

.pure-project-title {
  margin: 0;
  color: hsl(var(--pure-foreground));
  font-size: 1.125rem;
  font-weight: 500;
  line-height: 1.75rem;
}

.pure-project-desc {
  margin: 0;
  color: hsl(var(--pure-muted-foreground));
  font-size: 0.875rem;
  line-height: 1.5;
}
</style>
