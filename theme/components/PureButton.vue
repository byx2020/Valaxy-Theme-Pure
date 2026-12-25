<script lang="ts" setup>
import { computed } from 'vue'

const props = withDefaults(defineProps<{
  /** 渲染标签，默认 `a`；可传 `button` / `div` 等 */
  as?: string
  href?: string
  title?: string
  variant?: 'button' | 'pill' | 'back' | 'ahead'
}>(), {
  variant: 'button',
})

const tag = computed(() => props.as || 'a')
const isTagButton = computed(() => tag.value === 'button')
</script>

<template>
  <component
    :is="tag"
    class="pure-button"
    :class="[`is-${variant}`, { 'has-href': !!href }]"
    :href="href"
    :type="isTagButton ? 'button' : undefined"
  >
    <slot name="before">
      <svg
        v-if="variant === 'back'"
        xmlns="http://www.w3.org/2000/svg"
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2.5"
        stroke-linecap="round"
        stroke-linejoin="round"
        class="pure-button-icon"
        aria-hidden="true"
      >
        <line x1="19" y1="12" x2="5" y2="12" class="pure-button-line" />
        <polyline points="12 19 5 12 12 5" class="pure-button-head" />
      </svg>
    </slot>
    <slot>
      <span v-if="title" class="pure-button-text">{{ title }}</span>
    </slot>
    <slot name="after">
      <svg
        v-if="variant === 'ahead'"
        xmlns="http://www.w3.org/2000/svg"
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2.5"
        stroke-linecap="round"
        stroke-linejoin="round"
        class="pure-button-icon"
        aria-hidden="true"
      >
        <line x1="5" y1="12" x2="19" y2="12" class="pure-button-line" />
        <polyline points="12 5 19 12 12 19" class="pure-button-head" />
      </svg>
    </slot>
  </component>
</template>

<style scoped>
.pure-button {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  margin: 0;
  padding: 0.25rem 0.5rem;
  border: 1px solid hsl(var(--pure-border));
  border-radius: 0.5rem;
  background-color: hsl(var(--pure-muted));
  color: hsl(var(--pure-muted-foreground));
  font-family: inherit;
  font-size: 0.875rem;
  font-weight: 400;
  line-height: 1.25rem;
  text-decoration: none;
  vertical-align: middle;
  cursor: default;
  transition:
    background-color 0.2s ease,
    color 0.2s ease,
    border-color 0.2s ease;
}

.pure-button.is-pill {
  border-radius: 0.75rem;
}

.pure-button.has-href,
.pure-button:is(a[href], button) {
  cursor: pointer;
}

.pure-button:hover {
  background-color: hsl(var(--pure-primary-foreground));
}

.pure-button:focus-visible {
  outline: 2px solid hsl(var(--pure-primary));
  outline-offset: 2px;
}

.pure-button :deep(p) {
  margin: 0;
  line-height: inherit;
}

.pure-button-text {
  color: inherit;
}

.pure-button-icon {
  flex: none;
  width: 1rem;
  height: 1rem;
  color: hsl(var(--pure-muted-foreground));
  transition: color 0.2s ease;
}

.pure-button:hover .pure-button-icon {
  color: hsl(var(--pure-primary));
}

.pure-button-line,
.pure-button-head {
  transform-box: fill-box;
  transform-origin: center;
  transition: transform 0.3s ease-in-out;
}

.pure-button.is-back .pure-button-line {
  transform: translateX(0.75rem) scaleX(0);
}

.pure-button.is-back:hover .pure-button-line {
  transform: translateX(0) scaleX(1);
}

.pure-button.is-back .pure-button-head {
  transform: translateX(0.25rem);
}

.pure-button.is-back:hover .pure-button-head {
  transform: translateX(0);
}

.pure-button.is-ahead .pure-button-line {
  transform: translateX(1rem) scaleX(0);
}

.pure-button.is-ahead:hover .pure-button-line {
  transform: translateX(0.25rem) scaleX(1);
}

.pure-button.is-ahead .pure-button-head {
  transform: translateX(0);
}

.pure-button.is-ahead:hover .pure-button-head {
  transform: translateX(0.25rem);
}

@media (prefers-reduced-motion: reduce) {
  .pure-button,
  .pure-button-icon,
  .pure-button-line,
  .pure-button-head {
    transition: none;
  }
}
</style>
