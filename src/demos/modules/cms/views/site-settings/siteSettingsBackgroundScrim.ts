import type { SiteSettings } from "./siteSettingsSchema.js"

type Color = [number, number, number]
const weights = [0.2126, 0.7152, 0.0722] as const
const linear = (channel: number) => (channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4)
const luminance = (color: Color) => color.reduce((sum, channel, index) => sum + linear(channel) * weights[index]!, 0)

function parse(color: string): Color {
  if (!/^#[0-9a-f]{6}$/i.test(color)) return [1, 1, 1]
  return [1, 3, 5].map((index) => Number.parseInt(color.slice(index, index + 2), 16) / 255) as Color
}

function alphaFor(colors: Color[], lightInk: boolean, cap: number): number | undefined {
  const ink = luminance(parse(lightInk ? "#d1d5db" : "#374151"))
  const passes = (alpha: number) =>
    colors.every((color) => {
      const value = luminance(color.map((channel) => channel * (1 - alpha) + (lightInk ? 0 : alpha)) as Color)
      return lightInk ? (ink + 0.05) / (value + 0.05) >= 4.5 : (value + 0.05) / (ink + 0.05) >= 4.5
    })
  if (passes(0)) return 0
  if (!passes(cap)) return undefined
  let low = 0
  let high = cap
  for (let i = 0; i < 24; i++) {
    const middle = (low + high) / 2
    if (passes(middle)) high = middle
    else low = middle
  }
  return high
}

export function siteSettingsBackgroundScrim(brand: SiteSettings["brand"], appMode: "light" | "dark" = "light") {
  const background = brand.theme.background
  let colors: Color[]
  if (background.kind === "image")
    colors = [
      [1, 1, 1],
      [0, 0, 0],
    ]
  else if (background.kind === "gradient") {
    const from = parse(background.gradientFrom)
    const to = parse(background.gradientTo)
    colors = Array.from(
      { length: 33 },
      (_, index) => from.map((channel, i) => channel + ((to[i]! - channel) * index) / 32) as Color,
    )
  } else colors = [parse(background.color)]
  const average = colors.reduce((sum, color) => sum + luminance(color), 0) / colors.length
  // "dots" sits on the theme background like "plain": no own color, no scrim.
  const themed = background.kind === "plain" || background.kind === "dots"
  const isDark = appMode === "dark" || background.kind === "image" || (!themed && average < 0.16)
  const cap = background.kind === "image" ? 0.6 : 0.4
  let darkAlpha = alphaFor(colors, false, cap)
  let lightAlpha = alphaFor(colors, true, cap)
  const extremeGradient = background.kind === "gradient" && darkAlpha === undefined && lightAlpha === undefined
  if (extremeGradient) {
    darkAlpha = alphaFor(colors, false, 1)
    lightAlpha = alphaFor(colors, true, 1)
  }
  const lightInk =
    background.kind === "image" ||
    (extremeGradient
      ? (lightAlpha ?? 1) < (darkAlpha ?? 1)
      : isDark
        ? lightAlpha !== undefined || darkAlpha === undefined
        : darkAlpha === undefined && lightAlpha !== undefined)
  const baseAlpha = themed ? 0 : ((lightInk ? lightAlpha : darkAlpha) ?? cap)
  const overlay = Math.max(0, Math.min(1, background.overlayOpacity))
  return {
    isDark,
    lightInk,
    alpha: 1 - (1 - baseAlpha) * (1 - overlay),
    strong: lightInk ? "#ffffff" : "#111827",
    muted: lightInk ? "#d1d5db" : "#374151",
  }
}
