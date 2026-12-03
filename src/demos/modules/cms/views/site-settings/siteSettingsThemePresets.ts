import type { SiteSettings } from "./siteSettingsSchema.js"
import { siteSettingsThemeDefaults } from "./siteSettingsThemeDefaults.js"

type Preset = { name: string; radius: SiteSettings["brand"]["radius"]; theme: SiteSettings["brand"]["theme"] }

export const siteSettingsThemePresets: readonly Preset[] = [
  { name: "Standard", radius: "md", theme: structuredClone(siteSettingsThemeDefaults) },
  { name: "Minimal", radius: "sm", theme: { ...structuredClone(siteSettingsThemeDefaults), surface: "outline" } },
  {
    name: "Soft Tiles",
    radius: "xl",
    theme: { ...structuredClone(siteSettingsThemeDefaults), surface: "elevated", shadow: "md", density: "spacious" },
  },
  {
    name: "Glass",
    radius: "lg",
    theme: {
      ...structuredClone(siteSettingsThemeDefaults),
      surface: "glass",
      background: { ...siteSettingsThemeDefaults.background, kind: "gradient" },
    },
  },
  {
    name: "Dark Brand",
    radius: "lg",
    theme: {
      ...structuredClone(siteSettingsThemeDefaults),
      surface: "glass",
      background: { ...siteSettingsThemeDefaults.background, kind: "color", color: "#172554" },
      glassOpacity: 0.95,
    },
  },
]
