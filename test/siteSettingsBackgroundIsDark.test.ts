import { expect, test } from "bun:test"
import { siteSettingsBackgroundIsDark } from "../src/demos/modules/cms/views/site-settings/siteSettingsBackgroundIsDark.js"
import { siteSettingsDefaults } from "../src/demos/modules/cms/views/site-settings/siteSettingsDefaults.js"

test("dark glass color backgrounds use a dark foreground theme", () => {
  const brand = structuredClone(siteSettingsDefaults.brand)
  brand.theme.surface = "glass"
  brand.theme.background.kind = "color"
  brand.theme.background.color = "#172554"
  expect(siteSettingsBackgroundIsDark(brand)).toBe(true)
  brand.theme.background.color = "#f3f4f6"
  expect(siteSettingsBackgroundIsDark(brand)).toBe(false)
  brand.theme.background.kind = "plain"
  expect(siteSettingsBackgroundIsDark(brand)).toBe(false)
})
