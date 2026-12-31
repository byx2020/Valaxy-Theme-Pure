<script lang="ts" setup>
import { computed } from 'vue'
import { socialIcons } from '../utils/socialIcons'

const props = defineProps<{
  icon: string
  scale?: number
  /** 图标尺寸（CSS 长度），缺省 1.5rem；用于适配首页与页脚等不同场景 */
  size?: string
}>()

const customKey = computed(() => props.icon.startsWith('custom:') ? props.icon.slice('custom:'.length) : '')
const iconDef = computed(() => customKey.value ? socialIcons[customKey.value] : undefined)
const iconStyle = computed(() => {
  const style: Record<string, string> = {}
  if (props.size)
    style['--pure-social-icon-size'] = props.size
  if (iconDef.value) {
    const [, , width, height] = iconDef.value.viewBox.split(/\s+/).map(Number)
    style.aspectRatio = `${width / height}`
    if (props.scale && props.scale !== 1)
      style.transform = `scale(${props.scale})`
  }
  return Object.keys(style).length ? style : undefined
})
</script>

<template>
  <svg
    v-if="iconDef"
    class="pure-social-icon pure-social-svg"
    :viewBox="iconDef.viewBox"
    fill="currentColor"
    aria-hidden="true"
    :style="iconStyle"
    v-html="iconDef.markup"
  />
  <span v-else :class="icon" class="pure-social-icon pure-social-iconify" :style="iconStyle" aria-hidden="true" />
</template>

<style scoped>
.pure-social-icon {
  display: block;
  flex: none;
}

.pure-social-svg {
  width: auto;
  height: var(--pure-social-icon-size, 1.5rem);
  overflow: visible;
  transform-origin: center;
}

.pure-social-iconify {
  width: var(--pure-social-icon-size, 1.5rem);
  height: var(--pure-social-icon-size, 1.5rem);
}
</style>
