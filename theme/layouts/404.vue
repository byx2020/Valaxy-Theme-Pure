<script lang="ts" setup>
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
</script>

<template>
  <Layout>
    <div class="pure-notfound">
      <div class="pure-notfound-code" aria-hidden="true">
        404
      </div>
      <h1 class="pure-notfound-title">
        {{ t('pure.notFound.title') }}
      </h1>
      <p class="pure-notfound-desc">
        {{ t('pure.notFound.desc') }}
      </p>
      <RouterLink class="pure-outline-btn" to="/">
        {{ t('pure.notFound.home') }}
      </RouterLink>
    </div>
  </Layout>
</template>

<style scoped>
.pure-notfound {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  min-height: 50vh;
  padding: 3rem 1rem;
  text-align: center;
}

.pure-notfound-code {
  color: transparent;
  font-size: clamp(5rem, 18vw, 9rem);
  font-weight: 800;
  line-height: 1;
  -webkit-text-stroke: 2px hsl(var(--pure-primary));
  opacity: 0.5;
}

.pure-notfound-title {
  margin: 0;
  color: hsl(var(--pure-foreground));
  font-size: 1.5rem;
  font-weight: 500;
}

.pure-notfound-desc {
  margin: 0;
  color: hsl(var(--pure-muted-foreground));
  font-size: 0.875rem;
}
</style>
