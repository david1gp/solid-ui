import { expect, test } from "bun:test"
import { siteSettingsBackgroundIsDark } from "../src/demos/modules/cms/views/site-settings/siteSettingsBackgroundIsDark.js"
import { siteSettingsBackgroundScrim } from "../src/demos/modules/cms/views/site-settings/siteSettingsBackgroundScrim.js"
import { siteSettingsBrandStyle } from "../src/demos/modules/cms/views/site-settings/siteSettingsBrandStyle.js"
import { siteSettingsDefaults } from "../src/demos/modules/cms/views/site-settings/siteSettingsDefaults.js"

const linear = (channel: number) => (channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4)
const luminance = (color: number[]) =>
  color.reduce((sum, channel, index) => sum + linear(channel) * [0.2126, 0.7152, 0.0722][index]!, 0)
const rgb = (hex: string) => [1, 3, 5].map((index) => Number.parseInt(hex.slice(index, index + 2), 16) / 255)
const contrast = (a: number[], b: number[]) => {
  const values = [luminance(a), luminance(b)].sort((x, y) => x - y)
  return (values[1]! + 0.05) / (values[0]! + 0.05)
}

test("pastel glass uses a light palette and dark colors use a dark palette", () => {
  const brand = structuredClone(siteSettingsDefaults.brand)
  brand.theme.surface = "glass"
  const bg = brand.theme.background
  bg.kind = "gradient"
  bg.gradientFrom = "#dbeafe"
  bg.gradientTo = "#f5d0fe"
  expect(siteSettingsBackgroundIsDark(brand)).toBe(false)
  bg.kind = "color"
  for (const color of ["#000000", "#172554"]) {
    bg.color = color
    expect(siteSettingsBackgroundIsDark(brand)).toBe(true)
  }
})

test("near-midpoint colors prefer app mode without flipping on a one-step edit", () => {
  const brand = structuredClone(siteSettingsDefaults.brand)
  brand.theme.background.kind = "color"
  for (const color of ["#888888", "#898989"]) {
    brand.theme.background.color = color
    expect(siteSettingsBackgroundScrim(brand, "light").isDark).toBe(false)
    expect(siteSettingsBackgroundScrim(brand, "dark").isDark).toBe(true)
  }
  brand.theme.background.color = "#ffffff"
  expect(siteSettingsBackgroundScrim(brand, "dark").isDark).toBe(true)
})

test("automatic scrims are capped and the user overlay adds to them", () => {
  const brand = structuredClone(siteSettingsDefaults.brand)
  const bg = brand.theme.background
  for (const kind of ["color", "gradient", "image"] as const) {
    bg.kind = kind
    bg.color = "#000000"
    bg.gradientFrom = "#888888"
    bg.gradientTo = "#aaaaaa"
    bg.overlayOpacity = 0
    const base = siteSettingsBackgroundScrim(brand)
    const cap = kind === "image" ? 0.6 : 0.4
    expect(base.alpha).toBeLessThanOrEqual(cap)
    bg.overlayOpacity = 0.2
    const added = siteSettingsBackgroundScrim(brand)
    expect(added.alpha).toBeCloseTo(1 - (1 - base.alpha) * 0.8)
  }
})

test("extreme gradients exceed the cap by the minimum needed for readable muted text", () => {
  const brand = structuredClone(siteSettingsDefaults.brand)
  const bg = brand.theme.background
  bg.kind = "gradient"
  bg.gradientFrom = "#000000"
  bg.gradientTo = "#ffffff"
  bg.overlayOpacity = 0
  const scrim = siteSettingsBackgroundScrim(brand)
  expect(scrim.alpha).toBeGreaterThan(0.4)
  for (let i = 0; i <= 32; i++) {
    const value = (i / 32) * (1 - scrim.alpha) + (scrim.lightInk ? 0 : scrim.alpha)
    expect(contrast(rgb(scrim.muted), [value, value, value])).toBeGreaterThanOrEqual(4.5)
  }
  const extreme = scrim.lightInk ? 1 - scrim.alpha + 0.00001 : scrim.alpha - 0.00001
  expect(contrast(rgb(scrim.muted), [extreme, extreme, extreme])).toBeLessThan(4.5)
})

test("semantic muted colors contrast against all sampled gradient backgrounds", () => {
  const brand = structuredClone(siteSettingsDefaults.brand)
  const bg = brand.theme.background
  bg.kind = "gradient"
  bg.gradientFrom = "#888888"
  bg.gradientTo = "#aaaaaa"
  bg.overlayOpacity = 0
  const scrim = siteSettingsBackgroundScrim(brand)
  for (let i = 0; i <= 32; i++) {
    const value = (136 + ((170 - 136) * i) / 32) / 255
    const result = value * (1 - scrim.alpha) + (scrim.lightInk ? 0 : scrim.alpha)
    expect(contrast(rgb(scrim.muted), [result, result, result])).toBeGreaterThanOrEqual(4.5)
  }
  expect(siteSettingsBrandStyle(brand)["--cms-on-bg-muted"]).toBe(scrim.muted)
})

test("plain backgrounds remain unscrimmed and respect app mode", () => {
  const brand = structuredClone(siteSettingsDefaults.brand)
  brand.theme.background.kind = "plain"
  expect(siteSettingsBackgroundScrim(brand).alpha).toBe(0)
  expect(siteSettingsBackgroundScrim(brand, "dark").isDark).toBe(true)
})

test("ink selection handles pastel, dark colors, and unknown images", () => {
  const brand = structuredClone(siteSettingsDefaults.brand)
  const bg = brand.theme.background
  bg.overlayOpacity = 0
  bg.kind = "gradient"
  bg.gradientFrom = "#dbeafe"
  bg.gradientTo = "#f5d0fe"
  for (const mode of ["light", "dark"] as const) {
    const pastel = siteSettingsBackgroundScrim(brand, mode)
    expect(pastel.lightInk).toBe(false)
    expect(pastel.alpha).toBeLessThanOrEqual(0.4)
  }
  bg.kind = "color"
  for (const color of ["#000000", "#172554"]) {
    bg.color = color
    expect(siteSettingsBackgroundScrim(brand).lightInk).toBe(true)
  }
  bg.kind = "image"
  const image = siteSettingsBackgroundScrim(brand)
  expect(image.lightInk).toBe(true)
  expect(image.alpha).toBeLessThanOrEqual(0.6)
})

test("dots background follows the app theme like plain and ignores its color", () => {
  const brand = structuredClone(siteSettingsDefaults.brand)
  const bg = brand.theme.background
  bg.kind = "dots"
  bg.color = "#0f172a"
  expect(siteSettingsBackgroundIsDark(brand, "light")).toBe(false)
  expect(siteSettingsBackgroundIsDark(brand, "dark")).toBe(true)
  expect(siteSettingsBrandStyle(brand)["--cms-background-color"]).toBe("transparent")
  expect(siteSettingsBrandStyle(brand)["--cms-background-image"]).toBe("none")
  expect(siteSettingsBackgroundScrim(brand).alpha).toBe(0)
})
