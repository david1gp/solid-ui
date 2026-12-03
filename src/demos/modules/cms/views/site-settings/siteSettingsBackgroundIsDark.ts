import { siteSettingsBackgroundScrim } from "./siteSettingsBackgroundScrim.js"
import type { SiteSettings } from "./siteSettingsSchema.js"

export function siteSettingsBackgroundIsDark(
  brand: SiteSettings["brand"],
  appMode: "light" | "dark" = "light",
): boolean {
  return siteSettingsBackgroundScrim(brand, appMode).isDark
}
