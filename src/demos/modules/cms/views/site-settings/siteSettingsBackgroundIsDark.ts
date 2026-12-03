import type { SiteSettings } from "./siteSettingsSchema.js"

export function siteSettingsBackgroundIsDark(brand: SiteSettings["brand"]): boolean {
  const background = brand.theme.background
  if (background.kind !== "color" || brand.theme.surface !== "glass" || !/^#[0-9a-f]{6}$/i.test(background.color))
    return false
  const red = parseInt(background.color.slice(1, 3), 16)
  const green = parseInt(background.color.slice(3, 5), 16)
  const blue = parseInt(background.color.slice(5, 7), 16)
  return (red * 299 + green * 587 + blue * 114) / 1000 < 100
}
