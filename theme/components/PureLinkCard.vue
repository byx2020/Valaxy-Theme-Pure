<script lang="ts" setup>
import { computed } from 'vue'

const props = withDefaults(defineProps<{
  /** 站点名称 */
  name: string
  /** 站点简介 */
  intro: string
  /** 站点链接 */
  link: string
  /** 头像地址 */
  avatar: string
  /** 链接打开方式 */
  target?: '_self' | '_blank'
}>(), {
  target: '_blank',
})

const rel = computed(() => props.target === '_blank' ? 'noopener noreferrer' : undefined)
</script>

<template>
  <a
    class="pure-link-card"
    :href="link"
    :target="target"
    :rel="rel"
  >
    <img
      class="pure-link-card-bg"
      :src="avatar"
      alt=""
      width="80"
      height="80"
      loading="lazy"
      decoding="async"
      aria-hidden="true"
    >
    <span class="pure-link-card-content">
      <span class="pure-link-card-avatar">
        <img
          class="pure-link-card-avatar-img"
          :src="avatar"
          :alt="name"
          width="80"
          height="80"
          loading="lazy"
          decoding="async"
        >
        <span class="pure-link-card-overlay" aria-hidden="true">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="32"
            height="32"
            viewBox="0 0 24 24"
            fill="none"
            stroke-width="2.5"
            stroke-linecap="round"
            stroke-linejoin="round"
            class="pure-link-card-arrow"
          >
            <line x1="5" y1="12" x2="19" y2="12" class="pure-link-card-line" />
            <polyline points="12 5 19 12 12 19" class="pure-link-card-head" />
          </svg>
        </span>
      </span>
      <span class="pure-link-card-info">
        <span class="pure-link-card-name">{{ name }}</span>
        <span class="pure-link-card-intro">{{ intro }}</span>
      </span>
    </span>
  </a>
</template>

<style scoped>
.pure-link-card {
  position: relative;
  display: flex;
  align-items: center;
  height: 100%;
  padding: 0.375rem 0.625rem;
  overflow: hidden;
  border: 1px solid hsl(var(--pure-border));
  border-radius: 1rem;
  background-color: hsl(var(--pure-background));
  color: hsl(var(--pure-foreground));
  text-align: start;
  text-decoration: none;
  transition: background-color 0.2s ease;
}

.pure-link-card:hover {
  background-color: hsl(var(--pure-muted));
}

.pure-link-card:focus-visible {
  outline: 2px solid hsl(var(--pure-primary));
  outline-offset: 2px;
}

@media (min-width: 640px) {
  .pure-link-card {
    padding: 0.5rem 1rem;
  }
}

.pure-link-card-bg {
  position: absolute;
  top: 0;
  left: -0.5rem;
  z-index: 0;
  display: block;
  width: 66.6667%;
  height: 100%;
  max-width: none;
  margin: 0;
  border-radius: 0;
  background-color: hsl(var(--pure-card));
  object-fit: cover;
  opacity: 0.15;
  pointer-events: none;
  user-select: none;
  -webkit-mask-image: linear-gradient(to left, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 1) 100%);
  mask-image: linear-gradient(to left, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 1) 100%);
}

.pure-link-card-content {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  width: 100%;
  min-width: 0;
}

.pure-link-card-avatar {
  position: relative;
  flex: none;
  width: 3.5rem;
  height: 3.5rem;
  min-width: 3.5rem;
  overflow: hidden;
  border-radius: 9999px;
}

.pure-link-card-avatar-img {
  display: block;
  width: 100%;
  height: 100%;
  max-width: none;
  margin: 0;
  border-radius: 9999px;
  background-color: hsl(var(--pure-card));
  object-fit: cover;
}

.pure-link-card-overlay {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 9999px;
  background-color: hsl(var(--pure-foreground));
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.3s ease-in-out;
}

.pure-link-card:hover .pure-link-card-overlay,
.pure-link-card:focus-visible .pure-link-card-overlay {
  opacity: 0.5;
}

.pure-link-card-arrow {
  flex: none;
  width: 2rem;
  height: 2rem;
  margin-inline-end: 0.5rem;
  fill: none;
  stroke: hsl(var(--pure-background));
}

.pure-link-card-line,
.pure-link-card-head {
  transform-box: fill-box;
  transform-origin: center;
  transition: transform 0.3s ease-in-out;
}

.pure-link-card-line {
  transform: translateX(1rem) scaleX(0);
}

.pure-link-card-head {
  transform: translateX(0);
}

.pure-link-card:hover .pure-link-card-line,
.pure-link-card:focus-visible .pure-link-card-line {
  transform: translateX(0.25rem) scaleX(1);
}

.pure-link-card:hover .pure-link-card-head,
.pure-link-card:focus-visible .pure-link-card-head {
  transform: translateX(0.25rem);
}

.pure-link-card-info {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  min-width: 0;
  text-align: start;
}

.pure-link-card-name,
.pure-link-card-intro {
  display: block;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.pure-link-card-name {
  margin: 0;
  color: hsl(var(--pure-foreground));
  font-size: 0.875rem;
  line-height: 1.25rem;
}

.pure-link-card-intro {
  margin: 0;
  color: hsl(var(--pure-muted-foreground));
  font-size: 0.75rem;
  line-height: 1rem;
}

@media (prefers-reduced-motion: reduce) {
  .pure-link-card,
  .pure-link-card-overlay,
  .pure-link-card-line,
  .pure-link-card-head {
    transition: none;
  }
}
</style>
