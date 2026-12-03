import { describe, expect, test } from "bun:test"
import * as v from "valibot"
import { siteSettingsDefaults } from "../src/demos/modules/cms/views/site-settings/siteSettingsDefaults.js"
import { siteSettingsSchema } from "../src/demos/modules/cms/views/site-settings/siteSettingsSchema.js"
import { siteSettingsThemePresetApply } from "../src/demos/modules/cms/views/site-settings/siteSettingsThemePresetApply.js"
import { siteSettingsThemePresets } from "../src/demos/modules/cms/views/site-settings/siteSettingsThemePresets.js"

describe("site settings theme", () => {
  test("loads legacy settings without a theme using defaults", () => {
    const { theme: _theme, ...brand } = siteSettingsDefaults.brand
    const result = v.safeParse(siteSettingsSchema, { ...siteSettingsDefaults, brand })
    expect(result.success).toBe(true)
    if (result.success) expect(result.output.brand.theme).toEqual(siteSettingsDefaults.brand.theme)
  })

  test("applies each preset without changing other settings or sharing theme state", () => {
    for (const preset of siteSettingsThemePresets) {
      const result = siteSettingsThemePresetApply(siteSettingsDefaults, preset)
      expect(v.safeParse(siteSettingsSchema, result).success).toBe(true)
      expect(result.company).toEqual(siteSettingsDefaults.company)
      expect(result.brand.primaryColor).toBe(siteSettingsDefaults.brand.primaryColor)
      expect(result.brand.theme).toEqual(preset.theme)
      expect(result.brand.theme).not.toBe(preset.theme)
    }
  })
})
