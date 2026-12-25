<script lang="ts" setup>
import type { PureCardListItem } from '../types'

withDefaults(defineProps<{
  items: PureCardListItem[]
  nested?: boolean
}>(), {
  nested: false,
})
</script>

<template>
  <ul class="pure-card-list-items" :class="{ 'is-nested': nested }">
    <li
      v-for="(item, index) in items"
      :key="`${item.title}-${index}`"
      class="pure-card-list-item"
    >
      <a
        v-if="item.link"
        class="pure-card-list-link"
        :href="item.link"
      >{{ item.title }}</a>
      <p v-else class="pure-card-list-text">
        {{ item.title }}
      </p>
      <PureCardListItems
        v-if="item.children?.length"
        :items="item.children"
        nested
      />
    </li>
  </ul>
</template>

<style scoped>
.pure-card-list-items {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.pure-card-list-items.is-nested {
  margin: 0.25rem 0 0;
  padding-inline-start: 1.25rem;
  list-style: disc;
}

.pure-card-list-item {
  margin: 0;
  padding: 0;
}

.pure-card-list-items .pure-card-list-link,
.pure-card-list-items .pure-card-list-text {
  display: block;
  margin: 0;
  color: hsl(var(--pure-foreground));
  font-size: 1rem;
  font-weight: 400;
  line-height: 1.5rem;
  text-decoration: none;
  transition: color 0.2s ease;
}

.pure-card-list-items .pure-card-list-text {
  margin: 0.25rem 0 0.5rem;
}

.pure-card-list-items .pure-card-list-link:hover {
  color: hsl(var(--pure-primary));
}

.pure-card-list-items.is-nested .pure-card-list-link,
.pure-card-list-items.is-nested .pure-card-list-text {
  color: hsl(var(--pure-muted-foreground));
}

.pure-card-list-items.is-nested .pure-card-list-link:hover {
  color: hsl(var(--pure-primary));
}

.pure-card-list-items.is-nested .pure-card-list-text {
  margin: 0.25rem 0;
}

.pure-card-list-item > .pure-card-list-items {
  margin-top: 0.25rem;
}

@media (prefers-reduced-motion: reduce) {
  .pure-card-list-link {
    transition: none;
  }
}
</style>
