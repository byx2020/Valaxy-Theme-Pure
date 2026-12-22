<script lang="ts" setup>
import { useSiteConfig } from 'valaxy'
import { computed } from 'vue'
import { useThemeConfig } from '../composables'

const siteConfig = useSiteConfig()
const themeConfig = useThemeConfig()

const year = new Date().getFullYear()
const since = computed(() => themeConfig.value.footer?.since ?? year)
const socials = computed(() => themeConfig.value.footer?.social || [])
const beian = computed(() => themeConfig.value.footer?.beian)
</script>

<template>
  <footer class="pure-footer">
    <div class="pure-footer-inner">
      <div class="pure-footer-info">
        <div class="pure-footer-copy">
          &copy; {{ since }}-{{ year }} {{ siteConfig.author.name }}
        </div>
        <div v-if="themeConfig.footer?.powered" class="pure-footer-powered">
          基于
          <a href="https://valaxy.site" target="_blank" rel="noopener">Valaxy</a>
          &amp;
          <a href="https://github.com/byx2020/Valaxy-Theme-Pure" target="_blank" rel="noopener">Pure</a>
          构建
        </div>
        <div v-if="beian?.enable && beian.icp" class="pure-footer-beian">
          <a href="https://beian.miit.gov.cn/" target="_blank" rel="noopener">{{ beian.icp }}</a>
        </div>
      </div>

      <div v-if="socials.length" class="pure-footer-socials">
        <a
          v-for="item in socials"
          :key="item.link"
          :href="item.link"
          target="_blank"
          rel="noopener me"
          :aria-label="item.name"
          :title="item.name"
          class="pure-footer-social"
        >
          <span :class="item.icon" />
        </a>
      </div>
    </div>
    <slot />
  </footer>
</template>

<style scoped>
.pure-footer {
  width: 100%;
  margin-top: 4rem;
  margin-bottom: 1.25rem;
}

.pure-footer-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding-top: 1.25rem;
  border-top: 1px solid hsl(var(--pure-border));
}

.pure-footer-info {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem 1rem;
  color: hsl(var(--pure-muted-foreground));
  font-size: 0.875rem;
  line-height: 1.4;
}

.pure-footer-info a {
  color: hsl(var(--pure-foreground));
  font-weight: 500;
  text-decoration: underline;
  text-underline-offset: 2px;
}

.pure-footer-info a:hover {
  color: hsl(var(--pure-primary));
}

.pure-footer-socials {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.pure-footer-social {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 1.25rem;
  height: 1.25rem;
  color: hsl(var(--pure-foreground));
  font-size: 1.25rem;
  transition: color 0.2s ease;
}

.pure-footer-social:hover {
  color: hsl(var(--pure-primary));
}

@media (max-width: 640px) {
  .pure-footer-inner {
    flex-direction: column;
    align-items: center;
  }

  .pure-footer-info {
    justify-content: center;
    text-align: center;
  }
}
</style>
