import { expect, test } from "bun:test"
import { flush } from "solid-js"
import { siteSettingsStore } from "../src/demos/modules/cms/views/site-settings/siteSettingsStore.js"

test("draft changes can be discarded or saved", () => {
  siteSettingsStore.resetToDefaults()
  siteSettingsStore.save()
  siteSettingsStore.updateDraft((value) => ({ ...value, company: { ...value.company, name: "Example" } }))
  flush()
  expect(siteSettingsStore.isDirty()).toBe(true)
  expect(siteSettingsStore.siteSettings().company.name).not.toBe("Example")
  siteSettingsStore.discard()
  flush()
  expect(siteSettingsStore.isDirty()).toBe(false)
  siteSettingsStore.updateDraft((value) => ({ ...value, company: { ...value.company, name: "Example" } }))
  expect(siteSettingsStore.save().success).toBe(true)
  flush()
  expect(siteSettingsStore.siteSettings().company.name).toBe("Example")
  siteSettingsStore.resetToDefaults()
  siteSettingsStore.save()
})

test("import validates JSON without replacing an existing draft on failure", () => {
  const original = siteSettingsStore.exportJson()
  expect(siteSettingsStore.importJson("{").success).toBe(false)
  expect(siteSettingsStore.importJson("{}").success).toBe(false)
  expect(siteSettingsStore.exportJson()).toBe(original)
  expect(siteSettingsStore.importJson(original).success).toBe(true)
})
