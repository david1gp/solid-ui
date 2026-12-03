import { createSignal } from "solid-js"
import { cmsLocale } from "../../i18n/cmsLocale.js"
import { cmsMediaStore } from "../media/cmsMediaStore.js"
import type { SiteSettings } from "./siteSettingsSchema.js"
import { siteSettingsStore } from "./siteSettingsStore.js"
import { siteSettingsThemePresetApply } from "./siteSettingsThemePresetApply.js"
import { siteSettingsThemePresets } from "./siteSettingsThemePresets.js"

type Brand = SiteSettings["brand"]
type Theme = Brand["theme"]
type ImageField = "logoUrl" | "logoDarkUrl" | "faviconUrl" | "imageUrl"

export function siteSettingsBrandingStateCreate() {
  const [picker, setPicker] = createSignal<ImageField | null>(null)
  const t = (en: string, de: string) => (cmsLocale.get() === "de" ? de : en)
  const validUrl = (value: string) => {
    if (!value) return true
    if (/^(data:image\/|blob:)/i.test(value)) return true
    try {
      new URL(value)
      return true
    } catch {
      return false
    }
  }
  const brand = () => siteSettingsStore.siteSettingsDraft().brand
  const updateBrand = (patch: Partial<Brand>) =>
    siteSettingsStore.updateDraft((current) => ({ ...current, brand: { ...current.brand, ...patch } }))
  const updateTheme = (patch: Partial<Theme>) => updateBrand({ theme: { ...brand().theme, ...patch } })
  const updateBackground = (patch: Partial<Theme["background"]>) =>
    updateTheme({ background: { ...brand().theme.background, ...patch } })
  const imageSet = (field: ImageField, url: string) => {
    if (field === "imageUrl") updateBackground({ imageUrl: url })
    else updateBrand({ [field]: url })
  }
  const fileRead = (field: ImageField, file: Blob) => {
    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === "string") imageSet(field, reader.result)
    }
    reader.readAsDataURL(file)
  }
  return {
    brand,
    t,
    option: (value: string) => {
      const labels: Record<string, string> = {
        none: "Keine",
        system: "System",
        serif: "Serif",
        mono: "Monospace",
        solid: "Vollflächig",
        outline: "Umrandet",
        elevated: "Erhaben",
        glass: "Glas",
        compact: "Kompakt",
        comfortable: "Komfortabel",
        spacious: "Großzügig",
        plain: "Schlicht",
        color: "Farbe",
        gradient: "Verlauf",
        image: "Bild",
        dots: "Punkte",
      }
      return t(value, labels[value] ?? value)
    },
    picker,
    pickerOpen: (field: ImageField) => setPicker(field),
    pickerClose: () => setPicker(null),
    validUrl,
    hex: () => brand().primaryColor,
    hexValid: () => /^#[0-9a-f]{6}$/i.test(brand().primaryColor),
    hexSet: (value: string) => updateBrand({ primaryColor: value }),
    colorSet: (value: string) => updateBrand({ primaryColor: value }),
    media: cmsMediaStore.items,
    updateBrand,
    updateTheme,
    updateBackground,
    imageSet,
    fileUpload: (field: ImageField, files: FileList | null) => {
      const file = files?.[0]
      if (file?.type.startsWith("image/")) {
        if (file.size < 300 * 1024) fileRead(field, file)
        else imageSet(field, URL.createObjectURL(file))
      }
    },
    mediaSelect: async (field: ImageField, url: string) => {
      if (!url) return
      if (!url.startsWith("blob:")) {
        imageSet(field, new URL(url, window.location.href).href)
        return
      }
      try {
        const response = await fetch(url)
        if (response.ok) {
          const blob = await response.blob()
          if (blob.size < 300 * 1024) fileRead(field, blob)
          else imageSet(field, URL.createObjectURL(blob))
        }
      } catch {
        /* The selected media may have been removed. */
      }
    },
    presetApply: (index: number) => {
      const preset = siteSettingsThemePresets[index]
      if (preset) {
        siteSettingsStore.updateDraft((current) => siteSettingsThemePresetApply(current, preset))
      }
    },
  }
}
