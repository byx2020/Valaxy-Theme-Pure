import { defineConfig } from 'unocss'

// 主题 UnoCSS 配置（Valaxy 会从 themeRoot 加载 uno.config.ts）。
// 仅补充与旧站同名的颜色 token，presets/transformers 由 Valaxy 默认配置提供。
export default defineConfig({
  theme: {
    colors: {
      'primary': 'hsl(var(--pure-primary))',
      'foreground': 'hsl(var(--pure-foreground))',
      'muted-foreground': 'hsl(var(--pure-muted-foreground))',
      'background': 'hsl(var(--pure-background))',
      'muted': 'hsl(var(--pure-muted))',
      'card': 'hsl(var(--pure-card))',
      'border': 'hsl(var(--pure-border))',
      'input': 'hsl(var(--pure-input))',
      'ring': 'hsl(var(--pure-ring))',
    },
  },
})
