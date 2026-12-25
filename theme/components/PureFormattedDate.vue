<script lang="ts" setup>
import { useSiteConfig } from 'valaxy'
import { computed } from 'vue'

const props = defineProps<{
  date: string | number | Date
  dateTimeOptions?: Intl.DateTimeFormatOptions
  locale?: string
}>()

const siteConfig = useSiteConfig()

const parsedDate = computed(() => {
  const date = new Date(props.date)
  return Number.isNaN(date.getTime()) ? null : date
})

const datetime = computed(() => parsedDate.value?.toISOString())

const formatted = computed(() => {
  if (!parsedDate.value)
    return String(props.date)
  const locale = props.locale || siteConfig.value.lang || undefined
  return new Intl.DateTimeFormat(locale, {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    ...props.dateTimeOptions,
  }).format(parsedDate.value)
})
</script>

<template>
  <time class="pure-formatted-date" :datetime="datetime">
    {{ formatted }}
  </time>
</template>

<style scoped>
.pure-formatted-date {
  color: hsl(var(--pure-muted-foreground));
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace;
  font-size: inherit;
  line-height: inherit;
  white-space: nowrap;
}
</style>
