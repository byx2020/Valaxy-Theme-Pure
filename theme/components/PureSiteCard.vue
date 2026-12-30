<script lang="ts" setup>
import type { PureSiteItem } from '../types'
import { useI18n } from 'vue-i18n'
import { resolvePureSiteLinkIcon, resolvePureSiteLinkType } from '../utils'

defineProps<{
  site: PureSiteItem
}>()

const { t } = useI18n()

function linkLabel(type: unknown) {
  return t(`pure.home.siteLinks.${resolvePureSiteLinkType(type)}`)
}
</script>

<template>
  <article class="pure-site-card">
    <img
      v-if="site.background"
      class="pure-site-card-bg"
      :src="site.background"
      alt=""
      width="800"
      height="520"
      loading="lazy"
      decoding="async"
      aria-hidden="true"
    >
    <div class="pure-site-card-body" :class="{ 'has-background': site.background }">
      <a
        class="pure-site-card-title"
        :href="site.link"
        target="_blank"
        rel="noopener noreferrer"
      >
        {{ site.title }}
      </a>
      <p class="pure-site-card-desc">
        {{ site.description }}
      </p>
      <div v-if="site.links?.length" class="pure-site-card-links">
        <a
          v-for="link in site.links"
          :key="`${link.type}-${link.href}`"
          class="pure-site-card-link"
          :href="link.href"
          target="_blank"
          rel="noopener noreferrer"
          :aria-label="linkLabel(link.type)"
          :title="linkLabel(link.type)"
        >
          <span class="pure-site-card-icon" :class="resolvePureSiteLinkIcon(link.type)" aria-hidden="true" />
        </a>
      </div>
    </div>
  </article>
</template>

<style scoped>
.pure-site-card {
  position: relative;
  height: 100%;
  overflow: hidden;
  border: 1px solid hsl(var(--pure-border));
  border-radius: 1rem;
  background-color: hsl(var(--pure-background));
  transition:
    border-color 0.2s ease,
    box-shadow 0.2s ease;
}

.pure-site-card:hover {
  border-color: hsl(var(--pure-foreground) / 0.25);
  box-shadow: 0 1px 3px rgb(0 0 0 / 0.08);
}

.pure-site-card-bg {
  position: absolute;
  top: 0;
  right: 0;
  z-index: 0;
  display: block;
  width: 50%;
  max-width: none;
  height: 100%;
  margin: 0;
  border: 0;
  border-radius: 0;
  background-color: transparent;
  box-shadow: none;
  object-fit: cover;
  opacity: 0.4;
  pointer-events: none;
  user-select: none;
  -webkit-mask-image: linear-gradient(to right, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 1) 100%);
  mask-image: linear-gradient(to right, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 1) 100%);
}

html.dark .pure-site-card-bg {
  opacity: 0.18;
}

.pure-site-card-body {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  min-width: 0;
  padding: 0.375rem 0.5rem;
}

.pure-site-card-body.has-background {
  margin-inline-end: 5rem;
}

.pure-site-card-title {
  display: block;
  overflow: hidden;
  color: hsl(var(--pure-foreground));
  font-size: 1rem;
  font-weight: 500;
  line-height: 1.5rem;
  text-decoration: none;
  text-overflow: ellipsis;
  white-space: nowrap;
  transition: color 0.2s ease;
}

.pure-site-card-title:hover,
.pure-site-card-title:focus-visible {
  color: hsl(var(--pure-primary));
}

.pure-site-card-desc {
  display: -webkit-box;
  overflow: hidden;
  margin: 0;
  color: hsl(var(--pure-muted-foreground));
  font-size: 0.875rem;
  line-height: 1.5;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  line-clamp: 2;
}

.pure-site-card-links {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 0.5rem;
  margin-top: 0.125rem;
}

.pure-site-card-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.25rem;
  border-radius: 9999px;
  background-color: hsl(var(--pure-muted));
  color: hsl(var(--pure-muted-foreground));
  line-height: 1;
  text-decoration: none;
  transition:
    background-color 0.2s ease,
    color 0.2s ease;
}

.pure-site-card-link:hover,
.pure-site-card-link:focus-visible {
  color: hsl(var(--pure-foreground));
}

.pure-site-card-title:focus-visible,
.pure-site-card-link:focus-visible {
  outline: 2px solid hsl(var(--pure-primary));
  outline-offset: 2px;
}

.pure-site-card-icon {
  display: block;
  flex: none;
  width: 1.25rem;
  height: 1.25rem;
}

@media (min-width: 640px) {
  .pure-site-card-body {
    padding: 0.5rem 0.75rem;
  }

  .pure-site-card-desc {
    min-height: 2.625rem;
  }

  .pure-site-card-links {
    gap: 0.75rem;
  }

  .pure-site-card-link {
    padding: 0.375rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .pure-site-card,
  .pure-site-card-title,
  .pure-site-card-link {
    transition: none;
  }
}
</style>
