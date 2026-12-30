<script lang="ts" setup>
import { computed } from 'vue'
import { splitPureSectionTitle } from '../utils'

const props = defineProps<{
  title: string
}>()

const titleParts = computed(() => splitPureSectionTitle(props.title))
</script>

<template>
  <section class="pure-section">
    <div class="pure-section-heading">
      <h2 :aria-label="title">
        <span>{{ titleParts.base }}</span><span v-if="titleParts.suffix" class="pure-section-heading-suffix">{{ titleParts.suffix }}</span>
      </h2>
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
  font-weight: 600;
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
  }

  .pure-section-heading {
    flex: none;
    /* 标题列宽度由主题配置 home.sectionTitleWidth 控制，默认 80px（回退值 5rem） */
    min-width: var(--pure-section-title-width, 5rem);
  }

  /* 桌面端将「文章列表 / 子站列表」的「列表」折到标题下方一行 */
  .pure-section-heading-suffix {
    display: block;
  }
}
</style>
