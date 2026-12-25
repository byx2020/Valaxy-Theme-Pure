<script lang="ts" setup>
import { computed } from 'vue'

const props = defineProps<{
  /** 渲染标签，默认带 `href` 时使用 `a`，否则使用 `div` */
  as?: string
  href?: string
  heading?: string
  subheading?: string
  date?: string
}>()

const tag = computed(() => props.as || (props.href ? 'a' : 'div'))
const isLink = computed(() => tag.value === 'a' && !!props.href)
</script>

<template>
  <component
    :is="tag"
    class="pure-card"
    :class="{ 'is-link': isLink }"
    :href="href"
  >
    <div class="pure-card-body">
      <div v-if="heading || subheading || date" class="pure-card-header">
        <p v-if="heading" class="pure-card-heading">
          {{ heading }}
        </p>
        <p v-if="subheading" class="pure-card-text">
          {{ subheading }}
        </p>
        <p v-if="date" class="pure-card-text">
          {{ date }}
        </p>
      </div>
      <div v-if="$slots.default" class="pure-card-content">
        <slot />
      </div>
    </div>
  </component>
</template>

<style scoped>
.pure-card {
  position: relative;
  display: block;
  padding: 0.75rem 1.25rem;
  border: 1px solid hsl(var(--pure-border));
  border-radius: 1rem;
  background-color: hsl(var(--pure-muted));
  color: hsl(var(--pure-foreground));
  text-decoration: none;
}

.pure-card.is-link {
  transition:
    border-color 0.2s ease,
    box-shadow 0.2s ease;
}

.pure-card.is-link:hover {
  border-color: hsl(var(--pure-foreground) / 0.25);
  box-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.05);
}

.pure-card.is-link:focus-visible {
  outline: 2px solid hsl(var(--pure-primary));
  outline-offset: 2px;
}

.pure-card-body {
  display: flex;
  flex-direction: column;
  gap: 0.375rem;
}

.pure-card-header {
  display: flex;
  flex-direction: column;
  gap: 0.125rem;
}

.pure-card-heading {
  margin: 0;
  color: inherit;
  font-size: 1.125rem;
  font-weight: 500;
  line-height: 1.75rem;
}

.pure-card-text {
  margin: 0;
  color: hsl(var(--pure-muted-foreground));
  font-size: 1rem;
  font-weight: 400;
  line-height: 1.5rem;
}

.pure-card-content {
  color: inherit;
  font-size: 1rem;
  line-height: 1.75;
}

.pure-card-content > :deep(:first-child) {
  margin-top: 0;
}

.pure-card-content > :deep(:last-child) {
  margin-bottom: 0;
}
</style>
