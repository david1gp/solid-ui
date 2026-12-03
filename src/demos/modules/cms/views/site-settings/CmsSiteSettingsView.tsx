import { createSignal, For, Show } from "solid-js"
import { cmsLocale } from "../../i18n/cmsLocale.js"
import { PageHeader } from "../../ui/PageHeader.js"
import { ConfirmDialog } from "../../ui/ConfirmDialog.js"
import { cmsButtonClass } from "../../ui/cmsButtonClass.js"
import { cmsPrimaryButtonClass } from "../../ui/cmsPrimaryButtonClass.js"
import { siteSettingsStore } from "./siteSettingsStore.js"
import { CmsSiteSettingsDetails } from "./CmsSiteSettingsDetails.js"
import { CmsSiteSettingsBranding } from "./CmsSiteSettingsBranding.js"

const texts = {
  de: {
    title: "Website-Einstellungen",
    description: "Firmendaten, Branding und rechtliche Inhalte verwalten.",
    save: "Speichern",
    discard: "Verwerfen",
    dirty: "Ungespeicherte Änderungen",
    more: "Weitere Aktionen",
    export: "JSON exportieren",
    import: "JSON importieren",
    reset: "Auf Standard zurücksetzen",
    confirm: "Alle Einstellungen auf die Standardwerte zurücksetzen?",
    cancel: "Abbrechen",
    invalid: "Bitte überprüfen Sie die ungültigen Felder.",
    company: "Firma",
    contact: "Kontakt",
    social: "Social Media",
    branding: "Branding",
    legal: "Rechtliches",
  },
  en: {
    title: "Site settings",
    description: "Manage company information, branding and legal content.",
    save: "Save",
    discard: "Discard",
    dirty: "Unsaved changes",
    more: "More actions",
    export: "Export JSON",
    import: "Import JSON",
    reset: "Reset to defaults",
    confirm: "Reset all settings to their defaults?",
    cancel: "Cancel",
    invalid: "Please check the invalid fields.",
    company: "Company",
    contact: "Contact",
    social: "Social Media",
    branding: "Branding",
    legal: "Legal",
  },
}
const tabs = ["company", "contact", "social", "branding", "legal"] as const
export function CmsSiteSettingsView() {
  const t = () => texts[cmsLocale.get()]
  const [tab, setTab] = createSignal<(typeof tabs)[number]>("company")
  const [reset, setReset] = createSignal(false)
  const [error, setError] = createSignal("")
  let input: HTMLInputElement | undefined
  const save = () => {
    const result = siteSettingsStore.save()
    setError(result.success ? "" : t().invalid)
  }
  const download = () => {
    const url = URL.createObjectURL(new Blob([siteSettingsStore.exportJson()], { type: "application/json" }))
    const a = document.createElement("a")
    a.href = url
    a.download = "site-settings.json"
    a.click()
    URL.revokeObjectURL(url)
  }
  const upload = async (event: Event) => {
    const field = event.currentTarget as HTMLInputElement
    const file = field.files?.[0]
    if (!file) return
    try {
      const result = siteSettingsStore.importJson(await file.text())
      setError(result.success ? "" : `${t().invalid} ${result.errorMessage}`)
    } catch {
      setError(t().invalid)
    }
    field.value = ""
  }
  return (
    <div>
      <PageHeader
        title={t().title}
        description={t().description}
        actions={
          <>
            <Show when={siteSettingsStore.isDirty()}>
              <span class="cms-on-bg-strong text-sm text-amber-700 dark:text-amber-300">{t().dirty}</span>
            </Show>
            <button
              type="button"
              class={cmsButtonClass}
              disabled={!siteSettingsStore.isDirty()}
              onClick={() => {
                siteSettingsStore.discard()
                setError("")
              }}
            >
              {t().discard}
            </button>
            <button type="button" class={cmsPrimaryButtonClass} disabled={!siteSettingsStore.isDirty()} onClick={save}>
              {t().save}
            </button>
            <details class="relative">
              <summary class={`${cmsButtonClass} cursor-pointer list-none`}>{t().more} ▾</summary>
              <div class="cms-surface cms-overlay absolute right-0 z-20 mt-2 grid min-w-52 gap-1 rounded-xl border bg-white p-2 shadow-lg dark:bg-neutral-900">
                <button
                  type="button"
                  class="rounded-lg px-3 py-2 text-left text-sm hover:bg-neutral-500/10"
                  onClick={download}
                >
                  {t().export}
                </button>
                <button
                  type="button"
                  class="rounded-lg px-3 py-2 text-left text-sm hover:bg-neutral-500/10"
                  onClick={() => input?.click()}
                >
                  {t().import}
                </button>
                <button
                  type="button"
                  class="rounded-lg px-3 py-2 text-left text-sm hover:bg-neutral-500/10"
                  onClick={() => setReset(true)}
                >
                  {t().reset}
                </button>
              </div>
            </details>
            <input ref={input} class="hidden" type="file" accept="application/json,.json" onChange={upload} />
          </>
        }
      />
      <Show when={error()}>
        <p role="alert" class="mb-4 rounded-lg bg-red-100 p-3 text-sm text-red-800">
          {error()}
        </p>
      </Show>
      <div role="tablist" class="mb-5 flex gap-1 overflow-x-auto border-b border-neutral-200 dark:border-white/10">
        <For each={tabs}>
          {(item) => (
            <button
              type="button"
              role="tab"
              aria-selected={tab() === item ? "true" : "false"}
              class={`cms-on-bg-strong whitespace-nowrap border-b-2 px-4 py-3 text-sm ${tab() === item ? "cms-on-bg-indicator border-[var(--cms-accent)] font-semibold" : "border-transparent"}`}
              onClick={() => setTab(item)}
            >
              {t()[item]}
            </button>
          )}
        </For>
      </div>
      <Show when={tab() === "branding"} fallback={<CmsSiteSettingsDetails tab={tab()} />}>
        <CmsSiteSettingsBranding />
      </Show>
      <ConfirmDialog
        title={t().reset}
        description={t().confirm}
        open={reset()}
        onOpenChange={setReset}
        onConfirm={() => {
          siteSettingsStore.resetToDefaults()
          setError("")
        }}
        confirmLabel={t().reset}
        cancelLabel={t().cancel}
      />
    </div>
  )
}
