import { siteSettingsBackgroundScrim } from "./siteSettingsBackgroundScrim.js"
import type { SiteSettings } from "./siteSettingsSchema.js"

export function siteSettingsBrandStyle(brand: SiteSettings["brand"], appMode: "light" | "dark" = "light") {
  const rgb = [1, 3, 5].map((index) => Number.parseInt(brand.primaryColor.slice(index, index + 2), 16) / 255)
  const luminance = rgb
    .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
    .reduce((sum, c, i) => sum + c * [0.2126, 0.7152, 0.0722][i]!, 0)
  const radius = { none: "0px", sm: "0.25rem", md: "0.5rem", lg: "0.75rem", xl: "1rem" }[brand.radius]
  const font = {
    system: "system-ui, sans-serif",
    inter: "Inter, system-ui, sans-serif",
    serif: "Georgia, serif",
    mono: "ui-monospace, monospace",
  }[brand.font]
  const { theme } = brand
  const background = theme.background
  const scrim = siteSettingsBackgroundScrim(brand, appMode)
  const image =
    background.kind === "gradient"
      ? `linear-gradient(${background.gradientAngle}deg, ${background.gradientFrom}, ${background.gradientTo})`
      : background.kind === "image" && background.imageUrl
        ? `url(${JSON.stringify(background.imageUrl)})`
        : "none"
  const cardRadius = { none: "0px", sm: "0.5rem", md: "1rem", lg: "1.25rem", xl: "1.5rem" }[brand.radius]
  const shadow = {
    none: "none",
    sm: "0 1px 3px rgb(0 0 0 / 0.1)",
    md: "0 4px 12px rgb(0 0 0 / 0.12)",
    lg: "0 12px 28px rgb(0 0 0 / 0.16)",
  }[theme.shadow]
  return {
    "--cms-radius-card": cardRadius,
    "--cms-radius-control": radius,
    "--cms-shadow": shadow,
    "--cms-border-width": `${theme.borderWidth}px`,
    "--cms-space": { compact: "0.75", comfortable: "1", spacious: "1.25" }[theme.density],
    "--cms-glass-blur": `${theme.glassBlur}px`,
    "--cms-glass-opacity": String(theme.glassOpacity),
    "--cms-background-image": image,
    // "plain" and "dots" follow the app theme background (light/dark); "dots" only adds the dot grid on top.
    "--cms-background-color":
      background.kind === "plain" || background.kind === "dots" ? "transparent" : background.color,
    "--cms-background-overlay": String(background.overlayOpacity),
    "--cms-scrim-alpha": String(scrim.alpha),
    "--cms-scrim-color": scrim.lightInk ? "0 0 0" : "255 255 255",
    "--cms-on-bg-strong": scrim.strong,
    "--cms-on-bg-muted": scrim.muted,
    "--cms-on-bg-shadow": scrim.lightInk ? "0 1px 3px #000" : "0 1px 3px #fff",
    "--cms-background-blur": `${background.blur}px`,
    "--cms-accent": brand.primaryColor,
    "--cms-accent-foreground": luminance > 0.179 ? "#000000" : "#ffffff",
    "--cms-accent-soft": "color-mix(in srgb, var(--cms-accent) 12%, transparent)",
    "--radius": radius,
    "--cms-font": font,
    "--app-sidebar-accent": "var(--cms-accent)",
    "--app-banner-accent": "var(--cms-accent)",
    "--dashboard-accent": "var(--cms-accent)",
    "font-family": "var(--cms-font)",
  }
}
