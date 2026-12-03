import { For, Show } from "solid-js"
import { cmsLocale } from "../../i18n/cmsLocale.js"
import { cmsInputClass } from "../../ui/cmsInputClass.js"
import { cmsButtonClass } from "../../ui/cmsButtonClass.js"
import { CmsRichText } from "../../ui/CmsRichText.js"
import { siteSettingsStore } from "./siteSettingsStore.js"
import { siteSettingsImprintGenerate } from "./siteSettingsImprintGenerate.js"
import type { SiteSettings } from "./siteSettingsSchema.js"

const texts = {
  de: {
    name: "Firmenname",
    legalForm: "Rechtsform",
    street: "Straße",
    zip: "Postleitzahl",
    city: "Ort",
    country: "Land",
    vatId: "Umsatzsteuer-ID",
    registerCourt: "Registergericht",
    registerNumber: "Registernummer",
    managingDirector: "Geschäftsführung",
    email: "E-Mail",
    phone: "Telefon",
    openingHours: "Öffnungszeiten",
    invalidEmail: "Bitte eine gültige E-Mail-Adresse eingeben.",
    invalidUrl: "Bitte eine gültige URL eingeben.",
    platform: "Plattform",
    url: "URL",
    add: "Profil hinzufügen",
    remove: "Entfernen",
    up: "Nach oben",
    down: "Nach unten",
    imprint: "Impressum",
    privacy: "Datenschutz",
    generate: "Impressum aus Firmendaten erzeugen",
  },
  en: {
    name: "Company name",
    legalForm: "Legal form",
    street: "Street",
    zip: "Postal code",
    city: "City",
    country: "Country",
    vatId: "VAT ID",
    registerCourt: "Register court",
    registerNumber: "Registration number",
    managingDirector: "Managing director",
    email: "Email",
    phone: "Phone",
    openingHours: "Opening hours",
    invalidEmail: "Enter a valid email address.",
    invalidUrl: "Enter a valid URL.",
    platform: "Platform",
    url: "URL",
    add: "Add profile",
    remove: "Remove",
    up: "Move up",
    down: "Move down",
    imprint: "Imprint",
    privacy: "Privacy policy",
    generate: "Generate imprint from company data",
  },
}
const companyKeys = [
  "name",
  "legalForm",
  "street",
  "zip",
  "city",
  "country",
  "vatId",
  "registerCourt",
  "registerNumber",
  "managingDirector",
] as const
const contactKeys = ["email", "phone", "openingHours"] as const
const platforms = ["instagram", "facebook", "linkedin", "x", "youtube", "tiktok", "github", "website"] as const
const validUrl = (value: string) => {
  if (!value) return true
  try {
    new URL(value)
    return true
  } catch {
    return false
  }
}

export function CmsSiteSettingsDetails(p: { tab: string }) {
  const t = () => texts[cmsLocale.get()]
  const draft = siteSettingsStore.siteSettingsDraft
  const update = siteSettingsStore.updateDraft
  const changeSocial = (index: number, patch: Partial<SiteSettings["social"][number]>) =>
    update((s) => ({ ...s, social: s.social.map((item, i) => (i === index ? { ...item, ...patch } : item)) }))
  const move = (index: number, direction: number) =>
    update((s) => {
      const items = [...s.social]
      const target = index + direction
      if (target < 0 || target >= items.length) return s
      ;[items[index], items[target]] = [items[target]!, items[index]!]
      return { ...s, social: items }
    })
  return (
    <div class="cms-card rounded-2xl border p-4 sm:p-6">
      <Show when={p.tab === "company"}>
        <div class="grid gap-4 sm:grid-cols-2">
          <For each={companyKeys}>
            {(key) => (
              <label class="block text-sm font-medium">
                {t()[key]}
                <input
                  class={`${cmsInputClass} mt-1 w-full`}
                  value={draft().company[key]}
                  onInput={(e) => update((s) => ({ ...s, company: { ...s.company, [key]: e.currentTarget.value } }))}
                />
              </label>
            )}
          </For>
        </div>
      </Show>
      <Show when={p.tab === "contact"}>
        <div class="grid gap-4 sm:grid-cols-2">
          <For each={contactKeys}>
            {(key) => (
              <label class="block text-sm font-medium">
                {t()[key]}
                <Show
                  when={key === "openingHours"}
                  fallback={
                    <input
                      class={`${cmsInputClass} mt-1 w-full`}
                      type={key === "email" ? "email" : "text"}
                      value={draft().contact[key]}
                      onInput={(e) =>
                        update((s) => ({ ...s, contact: { ...s.contact, [key]: e.currentTarget.value } }))
                      }
                    />
                  }
                >
                  <textarea
                    class={`${cmsInputClass} mt-1 w-full`}
                    value={draft().contact[key]}
                    onInput={(e) => update((s) => ({ ...s, contact: { ...s.contact, [key]: e.currentTarget.value } }))}
                  />
                </Show>
                <Show
                  when={
                    key === "email" &&
                    draft().contact.email &&
                    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(draft().contact.email)
                  }
                >
                  <span class="mt-1 block text-red-600">{t().invalidEmail}</span>
                </Show>
              </label>
            )}
          </For>
        </div>
      </Show>
      <Show when={p.tab === "social"}>
        <div class="space-y-4">
          <For each={draft().social}>
            {(item, index) => (
              <div class="flex flex-wrap items-end gap-2 rounded-xl border p-3">
                <label class="min-w-32 flex-1 text-sm">
                  {t().platform}
                  <select
                    class={`${cmsInputClass} mt-1 w-full`}
                    value={item.platform}
                    onChange={(e) =>
                      changeSocial(index(), {
                        platform: e.currentTarget.value as SiteSettings["social"][number]["platform"],
                      })
                    }
                  >
                    <For each={platforms}>{(platform) => <option value={platform}>{platform}</option>}</For>
                  </select>
                </label>
                <label class="min-w-48 flex-[2] text-sm">
                  {t().url}
                  <input
                    class={`${cmsInputClass} mt-1 w-full`}
                    type="url"
                    value={item.url}
                    onInput={(e) => changeSocial(index(), { url: e.currentTarget.value })}
                  />
                  <Show when={!validUrl(item.url)}>
                    <span class="block text-red-600">{t().invalidUrl}</span>
                  </Show>
                </label>
                <button
                  type="button"
                  class={cmsButtonClass}
                  disabled={index() === 0}
                  onClick={() => move(index(), -1)}
                  aria-label={t().up}
                >
                  ↑
                </button>
                <button
                  type="button"
                  class={cmsButtonClass}
                  disabled={index() === draft().social.length - 1}
                  onClick={() => move(index(), 1)}
                  aria-label={t().down}
                >
                  ↓
                </button>
                <button
                  type="button"
                  class={cmsButtonClass}
                  onClick={() => update((s) => ({ ...s, social: s.social.filter((_, i) => i !== index()) }))}
                >
                  {t().remove}
                </button>
              </div>
            )}
          </For>
          <button
            type="button"
            class={cmsButtonClass}
            onClick={() =>
              update((s) => ({
                ...s,
                social: [...s.social, { id: crypto.randomUUID(), platform: "website", url: "" }],
              }))
            }
          >
            {t().add}
          </button>
        </div>
      </Show>
      <Show when={p.tab === "legal"}>
        <div class="space-y-6">
          <section>
            <div class="mb-2 flex flex-wrap items-center justify-between gap-2">
              <h2 class="font-semibold">{t().imprint}</h2>
              <button
                type="button"
                class={cmsButtonClass}
                onClick={() =>
                  update((s) => ({ ...s, legal: { ...s.legal, imprintHtml: siteSettingsImprintGenerate(s) } }))
                }
              >
                {t().generate}
              </button>
            </div>
            <CmsRichText
              value={draft().legal.imprintHtml}
              onChange={(value) => update((s) => ({ ...s, legal: { ...s.legal, imprintHtml: value } }))}
              labels={{ editor: t().imprint }}
            />
          </section>
          <section>
            <h2 class="mb-2 font-semibold">{t().privacy}</h2>
            <CmsRichText
              value={draft().legal.privacyHtml}
              onChange={(value) => update((s) => ({ ...s, legal: { ...s.legal, privacyHtml: value } }))}
              labels={{ editor: t().privacy }}
            />
          </section>
        </div>
      </Show>
    </div>
  )
}
