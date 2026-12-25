<script lang="ts" setup>
import type { VNode } from 'vue'
import { computed, Fragment, nextTick, provide, ref, useId, useSlots } from 'vue'
import { pureTabsKey } from '../composables/pureTabs'

const props = withDefaults(defineProps<{
  /** 初始激活的标签下标 */
  defaultIndex?: number
  /** 标签栏的无障碍名称 */
  label?: string
}>(), {
  defaultIndex: 0,
})

const slots = useSlots()
const activeIndex = ref(props.defaultIndex)
const rootEl = ref<HTMLElement>()
const uid = useId()
let registered = 0

function collectTabs(nodes: VNode[]): VNode[] {
  const result: VNode[] = []
  for (const node of nodes) {
    if (node.type === Fragment) {
      if (Array.isArray(node.children))
        result.push(...collectTabs(node.children as VNode[]))
      continue
    }
    if (typeof node.type === 'object' || typeof node.type === 'function') {
      const nodeProps = node.props as Record<string, unknown> | null
      if (nodeProps && 'label' in nodeProps)
        result.push(node)
    }
  }
  return result
}

const tabs = computed(() => collectTabs(slots.default?.() ?? []))

function labelOf(tab: VNode) {
  return String((tab.props as Record<string, unknown> | null)?.label ?? '')
}

function tabId(index: number) {
  return `pure-tabs-${uid}-tab-${index}`
}

function panelId(index: number) {
  return `pure-tabs-${uid}-panel-${index}`
}

provide(pureTabsKey, {
  activeIndex,
  register: () => registered++,
  tabId,
  panelId,
})

function select(index: number) {
  activeIndex.value = index
}

function onKeydown(event: KeyboardEvent, index: number) {
  const count = tabs.value.length
  if (!count)
    return
  let next: number | null = null
  switch (event.key) {
    case 'ArrowLeft':
      next = (index - 1 + count) % count
      break
    case 'ArrowRight':
      next = (index + 1) % count
      break
    case 'Home':
      next = 0
      break
    case 'End':
      next = count - 1
      break
    default:
      return
  }
  event.preventDefault()
  activeIndex.value = next
  nextTick(() => {
    rootEl.value?.querySelectorAll<HTMLButtonElement>('[role="tab"]')[next!]?.focus()
  })
}
</script>

<template>
  <div ref="rootEl" class="pure-tabs">
    <div class="pure-tabs-tablist-wrapper">
      <ul
        class="pure-tabs-tablist"
        role="tablist"
        :aria-label="label"
      >
        <li
          v-for="(tab, index) in tabs"
          :key="index"
          class="pure-tabs-tab-item"
          role="presentation"
        >
          <button
            :id="tabId(index)"
            type="button"
            role="tab"
            class="pure-tabs-tab"
            :class="{ 'is-active': activeIndex === index }"
            :aria-selected="activeIndex === index"
            :aria-controls="panelId(index)"
            :tabindex="activeIndex === index ? 0 : -1"
            @click="select(index)"
            @keydown="onKeydown($event, index)"
          >
            {{ labelOf(tab) }}
          </button>
        </li>
      </ul>
    </div>
    <div class="pure-tabs-panels">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.pure-tabs {
  margin: 1rem 0;
}

.pure-tabs-tablist-wrapper {
  overflow-x: auto;
}

.pure-tabs-tablist {
  display: flex;
  margin: 0;
  padding: 0;
  border-bottom: 2px solid hsl(var(--pure-border));
  list-style: none;
}

.pure-tabs-tab-item {
  margin-top: 0;
  margin-bottom: -2px;
  margin-inline: 0;
  padding: 0;
  list-style: none;
}

.pure-tabs-tab {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin: 0;
  padding: 0.2rem 1.25rem;
  border: 0;
  border-bottom: 2px solid hsl(var(--pure-border));
  border-radius: 0;
  background-color: transparent;
  color: hsl(var(--pure-foreground));
  font-family: inherit;
  font-size: 1rem;
  font-weight: 400;
  line-height: 1.5rem;
  white-space: nowrap;
  cursor: pointer;
  appearance: none;
  transition:
    color 0.2s ease,
    border-color 0.2s ease;
}

.pure-tabs-tab:hover {
  color: hsl(var(--pure-primary));
}

.pure-tabs-tab.is-active {
  border-color: hsl(var(--pure-primary));
  color: hsl(var(--pure-primary));
  font-weight: 600;
}

.pure-tabs-tab:focus-visible {
  outline: 2px solid hsl(var(--pure-primary));
  outline-offset: -0.1875rem;
}

.pure-tabs-panels {
  margin-top: 1rem;
}

@media (prefers-reduced-motion: reduce) {
  .pure-tabs-tab {
    transition: none;
  }
}
</style>
