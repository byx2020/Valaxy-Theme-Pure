<script lang="ts" setup>
import { computed } from 'vue'
import { socialIcons } from '../utils/socialIcons'

const props = defineProps<{
  icon: string
  scale?: number
}>()

const customKey = computed(() => props.icon.startsWith('custom:') ? props.icon.slice('custom:'.length) : '')
const iconDef = computed(() => customKey.value ? socialIcons[customKey.value] : undefined)
const svgStyle = computed(() => {
  if (!iconDef.value)
    return undefined
  const [, , width, height] = iconDef.value.viewBox.split(/\s+/).map(Number)
  return {
    aspectRatio: `${width / height}`,
    transform: props.scale && props.scale !== 1 ? `scale(${props.scale})` : undefined,
  }
})
</script>

<template>
  <svg
    v-if="iconDef"
    class="pure-social-icon pure-social-svg"
    :viewBox="iconDef.viewBox"
    fill="currentColor"
    aria-hidden="true"
    :style="svgStyle"
    v-html="iconDef.markup"
  />
  <span v-else :class="icon" class="pure-social-icon pure-social-iconify" aria-hidden="true" />
</template>

<style scoped>
.pure-social-icon {
  display: block;
  flex: none;
}

.pure-social-svg {
  width: auto;
  height: 1.5rem;
  overflow: visible;
  transform-origin: center;
}

.pure-social-iconify {
  width: 1.5rem;
  height: 1.5rem;
}
</style>
