<script lang="ts" setup>
withDefaults(defineProps<{
  direction?: 'back' | 'ahead'
}>(), {
  direction: 'ahead',
})
</script>

<template>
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
    class="pure-btn-icon"
    :class="direction === 'back' ? 'is-back' : 'is-ahead'"
    aria-hidden="true"
  >
    <template v-if="direction === 'back'">
      <line x1="19" y1="12" x2="5" y2="12" class="pure-btn-line" />
      <polyline points="12 19 5 12 12 5" class="pure-btn-head" />
    </template>
    <template v-else>
      <line x1="5" y1="12" x2="19" y2="12" class="pure-btn-line" />
      <polyline points="12 5 19 12 12 19" class="pure-btn-head" />
    </template>
  </svg>
</template>
