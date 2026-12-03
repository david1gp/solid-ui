import type { SiteSettings } from "./siteSettingsSchema.js"
import { siteSettingsThemePresets } from "./siteSettingsThemePresets.js"

export function siteSettingsThemePresetApply(
  settings: SiteSettings,
  preset: (typeof siteSettingsThemePresets)[number],
): SiteSettings {
  return { ...settings, brand: { ...settings.brand, radius: preset.radius, theme: structuredClone(preset.theme) } }
}
