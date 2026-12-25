<script lang="ts" setup>
import { ref, watch } from 'vue'

const props = withDefaults(defineProps<{
  title: string
  /** 初始是否展开 */
  open?: boolean
}>(), {
  open: false,
})

const emit = defineEmits<{
  'update:open': [value: boolean]
}>()

const expanded = ref(props.open)

watch(() => props.open, (value) => {
  expanded.value = value
})

function toggle() {
  expanded.value = !expanded.value
  emit('update:open', expanded.value)
}
</script>

<template>
  <div class="pure-collapse" :class="{ 'is-expanded': expanded }">
    <slot name="before" />
    <button
      type="button"
      class="pure-collapse-header"
      :aria-expanded="expanded"
      @click="toggle"
    >
      <span class="pure-collapse-title">{{ title }}</span>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2.5"
        stroke-linecap="round"
        stroke-linejoin="round"
        class="pure-collapse-icon"
        aria-hidden="true"
      >
        <line x1="5" y1="12" x2="19" y2="12" class="pure-collapse-line" />
        <polyline points="12 5 19 12 12 19" class="pure-collapse-head" />
      </svg>
    </button>
    <div
      class="pure-collapse-content"
      :inert="!expanded || undefined"
    >
      <div class="pure-collapse-content-inner">
        <slot />
      </div>
    </div>
  </div>
</template>

<style scoped>
.pure-collapse {
  margin: 1rem 0;
  padding: 0 0.75rem;
  border: 1px solid hsl(var(--pure-border));
  border-radius: 0.75rem;
  transition: background-color 0.2s ease;
}

.pure-collapse.is-expanded {
  background-color: hsl(var(--pure-muted));
}

@media (min-width: 640px) {
  .pure-collapse {
    padding: 0 1rem;
  }
}

.pure-collapse-header {
  position: sticky;
  top: 0;
  z-index: 20;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  width: 100%;
  margin: 0;
  padding: 0.375rem 0;
  border: 0;
  border-radius: 0.5rem;
  background-color: transparent;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
  appearance: none;
  transition: background-color 0.2s ease;
}

.pure-collapse.is-expanded .pure-collapse-header {
  background-color: hsl(var(--pure-muted));
}

@media (min-width: 640px) {
  .pure-collapse-header {
    padding: 0.5rem 0;
  }
}

.pure-collapse-header:focus-visible {
  outline: 2px solid hsl(var(--pure-primary));
  outline-offset: 2px;
}

.pure-collapse-title {
  margin: 0;
  color: inherit;
  font-size: 1rem;
  font-weight: 400;
  line-height: 1.5rem;
  transition: color 0.2s ease;
}

.pure-collapse-header:hover .pure-collapse-title {
  color: hsl(var(--pure-primary));
}

.pure-collapse-icon {
  flex: none;
  width: 1rem;
  height: 1rem;
  margin: 0.25rem 0;
  color: hsl(var(--pure-muted-foreground));
  transition:
    transform 0.3s ease-in-out,
    color 0.2s ease;
}

.pure-collapse-header:hover .pure-collapse-icon {
  color: hsl(var(--pure-primary));
}

.pure-collapse.is-expanded .pure-collapse-icon {
  transform: rotate(-90deg);
}

.pure-collapse-line,
.pure-collapse-head {
  transform-box: fill-box;
  transform-origin: center;
  transition: transform 0.3s ease-in-out;
}

.pure-collapse-line {
  transform: translateX(0.25rem);
}

.pure-collapse.is-expanded .pure-collapse-line {
  transform: translateX(1rem) scaleX(0);
}

.pure-collapse-head {
  transform: translateX(0.25rem);
}

.pure-collapse.is-expanded .pure-collapse-head {
  transform: translateX(0);
}

.pure-collapse-content {
  display: grid;
  grid-template-rows: 0fr;
  opacity: 0;
  transition:
    grid-template-rows 0.3s ease-in-out,
    opacity 0.3s ease-in-out,
    margin-bottom 0.3s ease-in-out;
}

.pure-collapse.is-expanded .pure-collapse-content {
  margin-bottom: 0.75rem;
  grid-template-rows: 1fr;
  opacity: 1;
}

@media (min-width: 640px) {
  .pure-collapse.is-expanded .pure-collapse-content {
    margin-bottom: 1rem;
  }
}

.pure-collapse-content-inner {
  min-height: 0;
  overflow: hidden;
}

.pure-collapse-content-inner > :deep(:first-child) {
  margin-top: 0;
}

.pure-collapse-content-inner > :deep(:last-child) {
  margin-bottom: 0;
}
</style>
