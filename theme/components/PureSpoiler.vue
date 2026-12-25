<script lang="ts" setup>
withDefaults(defineProps<{
  /** 渲染标签，默认 `span` */
  as?: string
}>(), {
  as: 'span',
})
</script>

<template>
  <component :is="as" class="pure-spoiler">
    <slot />
  </component>
</template>

<style scoped>
.pure-spoiler {
  padding: 0 0.25rem;
  border-radius: 0.25rem;
  background-color: hsl(var(--pure-muted));
  color: transparent;
  transition: color 0.2s ease;
}

.pure-spoiler:hover,
.pure-spoiler:focus {
  color: inherit;
}

@media (prefers-reduced-motion: reduce) {
  .pure-spoiler {
    transition: none;
  }
}
</style>
