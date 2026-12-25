<script lang="ts" setup>
import { useRuntimeConfig, useSiteConfig } from 'valaxy'
import { computed, defineAsyncComponent, onBeforeUnmount, onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'

const AsyncWalineClient = defineAsyncComponent(() => import('valaxy-addon-waline/components/WalineClient.vue'))

const siteConfig = useSiteConfig()
const runtimeConfig = useRuntimeConfig()
const { t } = useI18n()
const hostRef = ref<HTMLElement>()

const options = computed(() => {
  const addon = (runtimeConfig.value.addons as Record<string, any>)?.['valaxy-addon-waline']
  return addon && typeof addon === 'object' ? addon.options : undefined
})

const activated = ref(false)
let observer: IntersectionObserver | undefined

function activate() {
  activated.value = true
  observer?.disconnect()
  observer = undefined
}

onMounted(() => {
  if (siteConfig.value.comment?.lazy !== true || typeof IntersectionObserver === 'undefined') {
    activate()
    return
  }
  observer = new IntersectionObserver((entries) => {
    if (entries.some(entry => entry.isIntersecting))
      activate()
  }, { rootMargin: '200px' })
  if (hostRef.value)
    observer.observe(hostRef.value)
})

onBeforeUnmount(() => {
  observer?.disconnect()
  observer = undefined
})
</script>

<template>
  <div id="waline" ref="hostRef" class="pure-comment">
    <AsyncWalineClient v-if="activated && options" :options="options" />
    <button
      v-else-if="!activated && options"
      type="button"
      class="pure-outline-btn pure-comment-load"
      @click="activate"
    >
      {{ t('pure.comments.load') }}
    </button>
  </div>
</template>

<style scoped>
.pure-comment {
  width: 100%;
  min-height: 1px;
}

.pure-comment-load {
  display: flex;
  margin: 1rem auto;
  cursor: pointer;
}
</style>
