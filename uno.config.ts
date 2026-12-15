import {
  defineConfig,
  presetAttributify,
  presetIcons,
  presetTypography,
  presetUno,
  transformerDirectives,
  transformerVariantGroup,
} from 'unocss'

export default defineConfig({
  presets: [
    presetUno(),
    presetAttributify(),
    presetIcons({
      scale: 1.2,
    }),
    presetTypography(),
  ],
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
  transformers: [
    transformerDirectives(),
    transformerVariantGroup(),
  ],
})
