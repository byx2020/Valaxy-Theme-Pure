<script lang="ts" setup>
import { computed, onMounted, ref } from 'vue'

const props = withDefaults(defineProps<{
  server?: string
  fallback?: string[]
}>(), {
  server: '/quotes.json',
  fallback: () => ['众星罗列夜明深，岩点孤灯月未沉'],
})

const sentence = ref(props.fallback?.[0] || '众星罗列夜明深，岩点孤灯月未沉')

function pick(list: unknown) {
  if (!Array.isArray(list) || !list.length)
    return ''
  const index = Math.floor(Math.random() * list.length)
  return typeof list[index] === 'string' ? list[index] : ''
}

onMounted(async () => {
  try {
    const response = await fetch(props.server)
    if (!response.ok)
      return
    const data = await response.json()
    const picked = pick(data)
    if (picked)
      sentence.value = picked
  }
  catch {
    // 保留兜底语录
  }
})

const fallbackSentence = computed(() => sentence.value)
</script>

<template>
  <div class="pure-quote" role="note" aria-live="polite">
    <div class="pure-quote-inner">
      <span class="pure-quote-dot" aria-hidden="true">
        <span class="pure-quote-ping" />
        <span class="pure-quote-core" />
      </span>
      <p class="pure-quote-text">
        {{ fallbackSentence }}
      </p>
    </div>
  </div>
</template>

<style scoped>
.pure-quote {
  display: inline-flex;
}

.pure-quote-inner {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.5rem 1rem;
  border: 1px solid hsl(var(--pure-border));
  border-radius: 9999px;
  /* 旧站语录胶囊无独立背景色，透出页面背景 */
  background-color: transparent;
  box-shadow: 0 1px 2px rgb(0 0 0 / 0.05);
}

.pure-quote-dot {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 0.5rem;
  height: 0.5rem;
}

.pure-quote-ping {
  position: absolute;
  inset: 0;
  border-radius: 9999px;
  background-color: #4ade80;
  opacity: 0.75;
  animation: pure-ping 1.2s cubic-bezier(0, 0, 0.2, 1) infinite;
}

.pure-quote-core {
  position: relative;
  width: 0.5rem;
  height: 0.5rem;
  border-radius: 9999px;
  background-color: #4ade80;
}

.pure-quote-text {
  margin: 0;
  color: hsl(var(--pure-muted-foreground));
  font-size: 0.875rem;
  font-weight: 500;
  line-height: 1.25rem;
}

@keyframes pure-ping {
  75%,
  100% {
    opacity: 0;
    transform: scale(2);
  }
}

@media (prefers-reduced-motion: reduce) {
  .pure-quote-ping {
    animation: none;
  }
}
</style>
