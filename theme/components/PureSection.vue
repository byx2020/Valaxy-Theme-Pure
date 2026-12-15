<script lang="ts" setup>
defineProps<{
  title: string
}>()
</script>

<template>
  <section class="pure-section">
    <div class="pure-section-heading">
      <h2>{{ title }}</h2>
    </div>
    <div class="pure-section-body">
      <slot />
    </div>
  </section>
</template>

<style scoped>
.pure-section {
  display: flex;
  flex-direction: column;
  row-gap: 1.25rem;
}

.pure-section-heading {
  color: hsl(var(--pure-foreground));
  font-size: 1.25rem;
  font-weight: 500;
  line-height: 1.75rem;
}

.pure-section-heading h2 {
  margin: 0;
  font: inherit;
}

.pure-section-body {
  display: flex;
  flex: 1;
  flex-direction: column;
  row-gap: 0.75rem;
  min-width: 0;
}

@media (min-width: 768px) {
  .pure-section {
    flex-direction: row;
    column-gap: 1.5rem;
  }

  .pure-section-heading {
    flex: none;
    min-width: 9rem;
  }
}
</style>
