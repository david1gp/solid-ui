import { createSignal, flush } from "solid-js"
import * as v from "valibot"
import { siteSettingsDefaults } from "./siteSettingsDefaults.js"
import { siteSettingsSchema, type SiteSettings } from "./siteSettingsSchema.js"

const copy = (value: SiteSettings): SiteSettings => structuredClone(value)
const load = (): SiteSettings => {
  if (typeof window === "undefined") return copy(siteSettingsDefaults)
  try {
    const raw = window.localStorage.getItem("cms-site-settings")
    if (!raw) return copy(siteSettingsDefaults)
    const parsed = v.safeParse(siteSettingsSchema, JSON.parse(raw))
    return parsed.success ? parsed.output : copy(siteSettingsDefaults)
  } catch {
    return copy(siteSettingsDefaults)
  }
}
const [saved, setSaved] = createSignal(load())
const [draft, setDraft] = createSignal(copy(saved()))

export const siteSettingsStore = {
  siteSettings: saved,
  siteSettingsDraft: draft,
  updateDraft: (value: SiteSettings | ((current: SiteSettings) => SiteSettings)) =>
    setDraft(copy(typeof value === "function" ? value(copy(draft())) : value)),
  save: () => {
    flush()
    const result = v.safeParse(siteSettingsSchema, draft())
    if (!result.success) return { success: false as const, op: "save", errorMessage: v.summarize(result.issues) }
    try {
      if (typeof window !== "undefined") window.localStorage.setItem("cms-site-settings", JSON.stringify(result.output))
    } catch {
      return { success: false as const, op: "save", errorMessage: "Unable to save site settings" }
    }
    setSaved(copy(result.output))
    setDraft(copy(result.output))
    return { success: true as const, data: copy(result.output) }
  },
  discard: () => setDraft(copy(saved())),
  resetToDefaults: () => setDraft(copy(siteSettingsDefaults)),
  isDirty: () => JSON.stringify(saved()) !== JSON.stringify(draft()),
  exportJson: () => JSON.stringify(saved(), null, 2),
  importJson: (text: string) => {
    try {
      const result = v.safeParse(siteSettingsSchema, JSON.parse(text))
      if (!result.success)
        return { success: false as const, op: "importJson", errorMessage: v.summarize(result.issues) }
      setDraft(copy(result.output))
      return { success: true as const, data: copy(result.output) }
    } catch {
      return { success: false as const, op: "importJson", errorMessage: "Invalid JSON" }
    }
  },
}
