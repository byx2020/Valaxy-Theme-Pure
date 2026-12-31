<script lang="ts" setup>
import type { PureFooterSocial } from '../types'
import { useSiteConfig, withBase } from 'valaxy'
import valaxyPkg from 'valaxy/package.json' with { type: 'json' }
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useThemeConfig } from '../composables'
import themePkg from '../package.json' with { type: 'json' }
import PureSocialIcon from './PureSocialIcon.vue'

const siteConfig = useSiteConfig()
const themeConfig = useThemeConfig()
const { t } = useI18n()

const year = new Date().getFullYear()
const since = computed(() => themeConfig.value.footer?.since ?? year)
const socials = computed<PureFooterSocial[]>(() => {
  const configured = themeConfig.value.footer?.social
  if (Array.isArray(configured))
    return configured
  return (siteConfig.value.social || []).map(item => ({
    name: item.name,
    link: item.link,
    icon: item.icon,
  }))
})
const beian = computed(() => themeConfig.value.footer?.beian)
// 版权行复用站点 favicon 作为微型品牌标识（对应上游页脚作者名前的小图标）
const brandIcon = computed(() => siteConfig.value.favicon ? withBase(siteConfig.value.favicon) : '')
const valaxyVersion = valaxyPkg.version
const themeVersion = themePkg.version
</script>

<template>
  <footer class="pure-footer">
    <div class="pure-footer-inner">
      <div class="pure-footer-info">
        <div class="pure-footer-copy">
          <span>&copy; {{ since }} - {{ year }}</span>
          <img
            v-if="brandIcon"
            class="pure-footer-brand"
            :src="brandIcon"
            alt=""
            width="18"
            height="18"
            aria-hidden="true"
          >
          <span v-if="siteConfig.author.name">{{ siteConfig.author.name }}</span>
        </div>
        <div v-if="themeConfig.footer?.powered" class="pure-footer-powered">
          <span class="pure-footer-powered-group">
            <span>{{ t('pure.footer.by') }}</span>
            <a href="https://valaxy.site" target="_blank" rel="noopener">Valaxy</a>
            <span class="pure-footer-version">v{{ valaxyVersion }}</span>
            <span v-if="t('pure.footer.poweredSuffix')">{{ t('pure.footer.poweredSuffix') }}</span>
          </span>
          <span class="pure-footer-sep" aria-hidden="true">|</span>
          <span class="pure-footer-powered-group">
            <span>{{ t('pure.footer.theme') }}</span>
            <span>-</span>
            <a href="https://docs.byx2020.com/pure/" target="_blank" rel="noopener">Pure</a>
            <span class="pure-footer-version">v{{ themeVersion }}</span>
          </span>
        </div>
        <div v-if="beian?.enable && (beian.icp || beian.police)" class="pure-footer-beian">
          <a
            v-if="beian.icp"
            :href="beian.icpLink || 'https://beian.miit.gov.cn/'"
            target="_blank"
            rel="noopener"
          >{{ beian.icp }}</a>
          <a
            v-if="beian.police"
            :href="beian.policeLink || 'https://beian.mps.gov.cn/'"
            target="_blank"
            rel="noopener"
          >{{ beian.police }}</a>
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
          <PureSocialIcon :icon="item.icon" :scale="item.scale" size="1.25rem" />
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
  gap: 0.5rem 1.25rem;
  min-width: 0;
  color: hsl(var(--pure-muted-foreground));
  font-size: 0.875rem;
  line-height: 1.5;
}

.pure-footer-copy {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  white-space: nowrap;
}

.pure-footer-brand {
  display: block;
  flex: none;
  width: 1.125rem;
  height: 1.125rem;
}

.pure-footer-powered {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.25rem 0.45rem;
}

.pure-footer-powered-group {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  white-space: nowrap;
}

.pure-footer-sep {
  opacity: 0.5;
}

.pure-footer-version {
  opacity: 0.6;
  font-variant-numeric: tabular-nums;
}

.pure-footer-info a {
  color: hsl(var(--pure-primary));
  font-weight: 500;
  text-decoration: none;
  transition: opacity 0.2s ease;
}

.pure-footer-info a:hover {
  opacity: 0.8;
  text-decoration: underline;
  text-underline-offset: 2px;
}

.pure-footer-socials {
  display: flex;
  flex: none;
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
