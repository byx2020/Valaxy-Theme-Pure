import type { PureColorConfig } from '../types'

export interface PureHsl {
  h: number
  s: number
  l: number
}

export const DEFAULT_PURE_PRIMARY = '#9200D1'
const DEFAULT_PURE_PRIMARY_CHANNELS = '282 100% 41%'
const DEFAULT_PURE_DARK_PRIMARY_CHANNELS = '260 60% 65%'
const DEFAULT_PURE_PRIMARY_FG_CHANNELS = '0 0% 92.5%'
const DEFAULT_PURE_DARK_PRIMARY_FG_CHANNELS = '240 3.7% 15.9%'

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value))
}

function rgbToHsl(r: number, g: number, b: number): PureHsl {
  const red = clamp(r, 0, 255) / 255
  const green = clamp(g, 0, 255) / 255
  const blue = clamp(b, 0, 255) / 255
  const max = Math.max(red, green, blue)
  const min = Math.min(red, green, blue)
  const l = (max + min) / 2
  if (max === min)
    return { h: 0, s: 0, l: l * 100 }

  const d = max - min
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min)
  let h: number
  if (max === red)
    h = (green - blue) / d + (green < blue ? 6 : 0)
  else if (max === green)
    h = (blue - red) / d + 2
  else
    h = (red - green) / d + 4
  return { h: h * 60, s: s * 100, l: l * 100 }
}

function parseRgbChannel(token: string, max = 255) {
  const value = token.trim()
  if (value.endsWith('%'))
    return (Number.parseFloat(value) / 100) * max
  return Number.parseFloat(value)
}

/**
 * 解析 CSS 颜色为 HSL（用于把配置的主色写入 `--pure-*` HSL 通道变量）。
 * 支持 `#rgb` / `#rrggbb`（可带 alpha）、`rgb()` / `rgba()` 与 `hsl()` / `hsla()`。
 */
export function parseColorToHsl(input?: string): PureHsl | null {
  if (!input)
    return null
  const value = input.trim().toLowerCase()

  const hex = value.match(/^#([\da-f]{3,8})$/)
  if (hex) {
    let raw = hex[1]!
    if (raw.length === 3 || raw.length === 4)
      raw = raw.slice(0, 3).split('').map(char => char + char).join('')
    if (raw.length !== 6 && raw.length !== 8)
      return null
    const r = Number.parseInt(raw.slice(0, 2), 16)
    const g = Number.parseInt(raw.slice(2, 4), 16)
    const b = Number.parseInt(raw.slice(4, 6), 16)
    if ([r, g, b].some(Number.isNaN))
      return null
    return rgbToHsl(r, g, b)
  }

  const rgb = value.match(/^rgba?\(([^)]+)\)$/)
  if (rgb) {
    const parts = rgb[1]!.replace(/\//g, ' ').split(/[,\s]+/).filter(Boolean)
    if (parts.length < 3)
      return null
    const r = parseRgbChannel(parts[0]!)
    const g = parseRgbChannel(parts[1]!)
    const b = parseRgbChannel(parts[2]!)
    if ([r, g, b].some(Number.isNaN))
      return null
    return rgbToHsl(r, g, b)
  }

  const hsl = value.match(/^hsla?\(([^)]+)\)$/)
  if (hsl) {
    const parts = hsl[1]!.replace(/\//g, ' ').split(/[,\s]+/).filter(Boolean)
    if (parts.length < 3)
      return null
    const h = Number.parseFloat(parts[0]!)
    const s = Number.parseFloat(parts[1]!)
    const l = Number.parseFloat(parts[2]!)
    if ([h, s, l].some(Number.isNaN))
      return null
    return { h: ((h % 360) + 360) % 360, s: clamp(s, 0, 100), l: clamp(l, 0, 100) }
  }

  return null
}

export function formatHslChannels(hsl: PureHsl) {
  return `${Math.round(hsl.h)} ${Math.round(hsl.s)}% ${Math.round(hsl.l)}%`
}

/**
 * 把 HSL 转为 `#RRGGBB`，供 Sass 编译期颜色计算（Valaxy 核心 palette）与 `theme-color` 使用。
 */
export function formatHex(hsl: PureHsl) {
  const h = ((hsl.h % 360) + 360) % 360
  const s = clamp(hsl.s, 0, 100) / 100
  const l = clamp(hsl.l, 0, 100) / 100
  const c = (1 - Math.abs(2 * l - 1)) * s
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1))
  const m = l - c / 2
  let r = 0
  let g = 0
  let b = 0
  if (h < 60)
    [r, g, b] = [c, x, 0]
  else if (h < 120)
    [r, g, b] = [x, c, 0]
  else if (h < 180)
    [r, g, b] = [0, c, x]
  else if (h < 240)
    [r, g, b] = [0, x, c]
  else if (h < 300)
    [r, g, b] = [x, 0, c]
  else
    [r, g, b] = [c, 0, x]
  const toHex = (value: number) => Math.round((value + m) * 255).toString(16).padStart(2, '0')
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`.toUpperCase()
}

/**
 * 把任意受支持的颜色输入归一化为 `#RRGGBB`；无法解析或未配置时回退到 `fallback`。
 */
export function normalizeColorToHex(input: string | undefined, fallback = DEFAULT_PURE_PRIMARY) {
  const hsl = parseColorToHsl(input)
  return hsl ? formatHex(hsl) : fallback
}

/**
 * 把 CSS 颜色转为 `h s% l%` 通道字符串；无法解析时返回回退值。
 */
export function colorToHslChannels(input: string | undefined, fallback: string) {
  const hsl = parseColorToHsl(input)
  return hsl ? formatHslChannels(hsl) : fallback
}

/**
 * 由亮色主色推导暗色主色：保留色相与饱和度，并保证明度不低于 62%。
 */
export function deriveDarkPrimaryChannels(input: string) {
  const hsl = parseColorToHsl(input)
  if (!hsl)
    return DEFAULT_PURE_DARK_PRIMARY_CHANNELS
  if (input.trim().toLowerCase() === DEFAULT_PURE_PRIMARY.toLowerCase())
    return DEFAULT_PURE_DARK_PRIMARY_CHANNELS
  return formatHslChannels({ ...hsl, l: clamp(Math.max(hsl.l, 62), 0, 92) })
}

export interface ResolvedPureColors {
  lightPrimary: string
  darkPrimary: string
  lightPrimaryForeground: string
  darkPrimaryForeground: string
}

/**
 * 解析主题配色配置为 CSS 变量所需的 HSL 通道值。
 * 组件在 `.pure-app` 上注入为 `--pure-primary-light` 等，再由 layout.scss 按亮/暗模式映射到 `--pure-primary`。
 */
export function resolvePureColors(colors?: Partial<PureColorConfig>): ResolvedPureColors {
  const primary = colors?.primary || DEFAULT_PURE_PRIMARY
  return {
    lightPrimary: colorToHslChannels(primary, DEFAULT_PURE_PRIMARY_CHANNELS),
    darkPrimary: colors?.darkPrimary
      ? colorToHslChannels(colors.darkPrimary, deriveDarkPrimaryChannels(primary))
      : deriveDarkPrimaryChannels(primary),
    lightPrimaryForeground: colorToHslChannels(colors?.primaryForeground, DEFAULT_PURE_PRIMARY_FG_CHANNELS),
    darkPrimaryForeground: colorToHslChannels(colors?.darkPrimaryForeground, DEFAULT_PURE_DARK_PRIMARY_FG_CHANNELS),
  }
}
