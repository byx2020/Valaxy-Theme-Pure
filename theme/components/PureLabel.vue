<script lang="ts" setup>
import { computed } from 'vue'

const props = defineProps<{
  /** 渲染标签，默认带 `href` 时使用 `a`，否则使用 `div` */
  as?: string
  title?: string
  href?: string
}>()

const tag = computed(() => props.as || (props.href ? 'a' : 'div'))
const isLink = computed(() => tag.value === 'a' && !!props.href)
</script>

<template>
  <component
    :is="tag"
    class="pure-label"
    :class="{ 'is-link': isLink }"
    :href="href"
  >
    <slot name="icon" />
    <p v-if="title" class="pure-label-text">
      {{ title }}
    </p>
    <slot />
  </component>
</template>

<style scoped>
.pure-label {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
}

.pure-label.is-link {
  text-decoration: none;
  transition: opacity 0.2s ease;
}

.pure-label.is-link:hover {
  opacity: 0.75;
}

.pure-label.is-link:focus-visible {
  outline: 2px solid hsl(var(--pure-primary));
  outline-offset: 2px;
}

.pure-label-text {
  margin: 0;
  color: inherit;
  font-size: inherit;
  font-weight: inherit;
  line-height: inherit;
}
</style>
