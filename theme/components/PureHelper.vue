<script lang="ts" setup>
import { isClient, useWindowScroll } from '@vueuse/core'
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useThemeConfig } from '../composables'

const { y } = useWindowScroll()
const themeConfig = useThemeConfig()
const { t } = useI18n()
const enabled = computed(() => themeConfig.value.features?.backToTop !== false)
const showBackToTop = computed(() => enabled.value && y.value > 300)
const hovered = ref(false)
const progress = ref(0)

function updateProgress() {
  if (!isClient)
    return
  const max = document.documentElement.scrollHeight - window.innerHeight
  progress.value = max > 0
    ? Math.min(100, Math.max(0, Math.round((window.scrollY / max) * 100)))
    : 100
}

watch(y, updateProgress)

onMounted(() => {
  updateProgress()
  window.addEventListener('resize', updateProgress, { passive: true })
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', updateProgress)
})

function backToTop() {
  if (!isClient)
    return
  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })
}
</script>

<template>
  <div class="pure-helper" aria-hidden="false">
    <Transition name="pure-fade">
      <button
        v-if="showBackToTop"
        type="button"
        class="pure-back-top"
        :aria-label="t('pure.helper.backToTop', { progress })"
        :title="t('pure.helper.backToTop', { progress })"
        @mouseenter="hovered = true"
        @mouseleave="hovered = false"
        @click="backToTop"
      >
        <span v-if="progress < 100 && !hovered" class="pure-back-top-percent">
          {{ progress }}<span class="pure-back-top-unit">%</span>
        </span>
        <span v-else class="i-ri-arrow-up-line" aria-hidden="true" />
      </button>
    </Transition>
  </div>
</template>

<style scoped>
.pure-helper {
  position: fixed;
  right: 1.5rem;
  bottom: 1.5rem;
  z-index: 40;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.pure-back-top {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2.5rem;
  height: 2.5rem;
  border: 1px solid hsl(var(--pure-border));
  border-radius: 9999px;
  background-color: hsl(var(--pure-muted));
  color: hsl(var(--pure-muted-foreground));
  font-size: 1.125rem;
  cursor: pointer;
  box-shadow: rgb(24 24 27 / 0.08) 0 10px 15px -3px;
  transition:
    color 0.2s ease,
    background-color 0.2s ease,
    border-color 0.2s ease;
}

.pure-back-top:hover {
  border-color: hsl(var(--pure-primary));
  color: hsl(var(--pure-primary));
  background-color: hsl(var(--pure-card));
}

.pure-back-top-percent {
  font-size: 0.75rem;
  font-variant-numeric: tabular-nums;
  font-weight: 500;
  line-height: 1;
}

.pure-back-top-unit {
  margin-left: 1px;
  font-size: 0.6875rem;
}

.pure-back-top:focus-visible {
  outline: 2px solid hsl(var(--pure-primary));
  outline-offset: 2px;
}

.pure-fade-enter-active,
.pure-fade-leave-active {
  transition:
    opacity 0.2s ease,
    transform 0.2s ease;
}

.pure-fade-enter-from,
.pure-fade-leave-to {
  opacity: 0;
  transform: translateY(0.25rem);
}
</style>
