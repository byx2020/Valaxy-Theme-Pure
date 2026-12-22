<script lang="ts" setup>
import { computed, ref } from 'vue'

const count = ref(0)
const doubled = computed(() => count.value * 2)
</script>

<template>
  <div class="demo-counter">
    <p class="demo-counter-value">
      Count: <strong>{{ count }}</strong>
      <span class="demo-counter-doubled">/ doubled: {{ doubled }}</span>
    </p>
    <div class="demo-counter-actions">
      <button type="button" @click="count += 1">
        +1
      </button>
      <button type="button" :disabled="count <= 0" @click="count -= 1">
        -1
      </button>
      <button type="button" :disabled="count === 0" @click="count = 0">
        Reset
      </button>
    </div>
  </div>
</template>

<style scoped>
.demo-counter {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.demo-counter-value {
  margin: 0;
  color: hsl(var(--pure-foreground));
  font-size: 1rem;
}

.demo-counter-value strong {
  color: hsl(var(--pure-primary));
  font-size: 1.25rem;
}

.demo-counter-doubled {
  color: hsl(var(--pure-muted-foreground));
  font-size: 0.875rem;
}

.demo-counter-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.demo-counter-actions button {
  padding: 0.375rem 0.875rem;
  border: 1px solid hsl(var(--pure-border));
  border-radius: 9999px;
  background-color: hsl(var(--pure-muted));
  color: hsl(var(--pure-foreground));
  font-size: 0.875rem;
  line-height: 1.25rem;
  cursor: pointer;
  transition:
    color 0.2s ease,
    background-color 0.2s ease,
    border-color 0.2s ease;
}

.demo-counter-actions button:hover:not(:disabled) {
  border-color: hsl(var(--pure-primary));
  background-color: hsl(var(--pure-primary) / 0.1);
  color: hsl(var(--pure-primary));
}

.demo-counter-actions button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.demo-counter-actions button:focus-visible {
  outline: 2px solid hsl(var(--pure-primary));
  outline-offset: 2px;
}
</style>
