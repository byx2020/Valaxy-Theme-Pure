<script lang="ts" setup>
import type { PureTimelineEvent } from '../types'
import { useSiteConfig } from 'valaxy'
import { useThemeConfig } from '../composables'
import { formatPureDate } from '../utils/date'

defineProps<{
  events: PureTimelineEvent[]
}>()

const siteConfig = useSiteConfig()
const themeConfig = useThemeConfig()

function formatEventDate(date: string) {
  return formatPureDate(
    date,
    siteConfig.value.timezone || 'Asia/Shanghai',
    themeConfig.value.dateFormat,
  )
}
</script>

<template>
  <div class="pure-timeline">
    <ul class="pure-timeline-list">
      <li
        v-for="(event, index) in events"
        :key="`${event.date}-${index}`"
        class="pure-timeline-item"
      >
        <span class="pure-timeline-dot" aria-hidden="true" />
        <span
          v-if="index !== events.length - 1"
          class="pure-timeline-line"
          aria-hidden="true"
        />
        <div class="pure-timeline-body">
          <samp class="pure-timeline-date">{{ formatEventDate(event.date) }}</samp>
          <div class="pure-timeline-content" v-html="event.content" />
        </div>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.pure-timeline {
  line-height: 1.5;
}

.pure-timeline-list {
  margin: 1.25rem 0;
  padding: 0;
  list-style: none;
}

.pure-timeline-item {
  position: relative;
  display: flex;
  gap: 0.75rem;
  margin: 0.5rem 0;
  padding: 0;
  border-radius: 9999px;
  list-style: none;
}

.pure-timeline-dot {
  z-index: 10;
  box-sizing: border-box;
  flex: none;
  width: 0.75rem;
  height: 0.75rem;
  min-width: 0.75rem;
  margin: 0.5rem 0 0.5rem 0.5rem;
  border: 2px solid hsl(var(--pure-muted-foreground));
  border-radius: 9999px;
  transition: transform 0.15s cubic-bezier(0.4, 0, 0.2, 1);
}

.pure-timeline-item:hover .pure-timeline-dot {
  transform: scale(1.25);
}

.pure-timeline-line {
  position: absolute;
  top: 20px;
  left: 12px;
  width: 4px;
  height: calc(100% - 4px);
  background-color: hsl(var(--pure-border));
}

.pure-timeline-body {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  min-width: 0;
}

.pure-timeline-date {
  flex: none;
  width: fit-content;
  margin: 0;
  padding: 0.25rem 0.5rem;
  border-radius: 6px;
  background-color: hsl(var(--pure-primary-foreground));
  color: inherit;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace;
  font-size: 0.875rem;
  font-weight: 400;
  line-height: 1.25rem;
  text-align: start;
}

.pure-timeline-content {
  color: inherit;
  font-size: 1rem;
  line-height: 1.5;
}

.pure-timeline-content :deep(a) {
  color: hsl(var(--pure-foreground));
  font-weight: 500;
  text-decoration: underline;
  text-underline-offset: auto;
  transition: color 0.2s ease;
}

.pure-timeline-content :deep(a:hover) {
  color: hsl(var(--pure-primary));
}

@media (min-width: 640px) {
  .pure-timeline-list {
    padding: 0 0 0 0.5rem;
  }

  .pure-timeline-item {
    gap: 0.5rem;
  }

  .pure-timeline-body {
    flex-direction: row;
  }

  .pure-timeline-date {
    min-width: 82px;
    padding: 0.25rem 0;
    background-color: transparent;
    text-align: right;
  }
}
</style>
