<script lang="ts" setup>
import { dayjs, toTimestamp, useFrontmatter, useSiteConfig } from 'valaxy'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

const fm = useFrontmatter()
const siteConfig = useSiteConfig()
const { t, locale } = useI18n()

/**
 * 文章最后更新时间：优先取 `updated`，未设置时回退到发布时间 `date`
 * （与 Yun 主题一致，时间按站点时区解析）
 */
const lastUpdated = computed(() => {
  const raw = fm.value.updated || fm.value.date
  return dayjs(raw === undefined ? undefined : toTimestamp(raw, siteConfig.value.timezone)).locale(locale.value)
})

const ago = computed(() => lastUpdated.value.fromNow())

/**
 * 文章过期提示，与 Valaxy 原生 `frontmatter.time_warning` 配置配合：
 * - 数字：超过该毫秒数未更新时显示（默认由 Valaxy 站点默认 frontmatter 提供 180 天）
 * - `true` / `false`：强制显示 / 关闭
 * 可在站点 `site.config.ts` 的 `frontmatter.time_warning` 设置全局阈值，
 * 或在文章 frontmatter 中按篇覆盖。
 */
const showWarning = computed(() => {
  const limit = fm.value.time_warning
  if (typeof limit === 'number') {
    const diff = dayjs().valueOf() - lastUpdated.value.valueOf()
    return diff > limit
  }
  return Boolean(limit)
})
</script>

<template>
  <div v-if="showWarning" class="pure-time-warning" role="note">
    <span class="pure-time-warning-icon i-ri-time-line" aria-hidden="true" />
    <span class="pure-time-warning-text">{{ t('post.time_warning', { ago }) }}</span>
  </div>
</template>

<style scoped>
.pure-time-warning {
  --pure-warning-accent: 41 90% 50%;

  display: flex;
  align-items: flex-start;
  gap: 0.5rem;
  margin-top: 1.5rem;
  padding: 0.625rem 0.875rem;
  border: 1px solid hsl(var(--pure-border));
  border-left: 4px solid hsl(var(--pure-warning-accent));
  border-radius: 0.75rem;
  background-color: hsl(var(--pure-warning-accent) / 0.07);
  color: hsl(var(--pure-muted-foreground));
  font-size: 0.875rem;
  line-height: 1.6;
}

.pure-time-warning-icon {
  flex: none;
  width: 1.125rem;
  height: 1.125rem;
  margin-top: 0.1rem;
  color: hsl(var(--pure-warning-accent));
  line-height: 1;
}

.pure-time-warning-text {
  min-width: 0;
}

html.dark .pure-time-warning {
  --pure-warning-accent: 41 92% 56%;

  background-color: hsl(var(--pure-warning-accent) / 0.1);
}

@media (min-width: 640px) {
  .pure-time-warning {
    margin-top: 2rem;
  }
}
</style>
