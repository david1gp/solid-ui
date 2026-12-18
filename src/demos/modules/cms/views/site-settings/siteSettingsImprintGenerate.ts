import type { SiteSettings } from "./siteSettingsSchema.js"

export function siteSettingsImprintGenerate(settings: SiteSettings): string {
  const escapeHtml = (value: string) =>
    value
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;")
  const c = settings.company
  const lines = [
    c.name,
    c.legalForm,
    c.street,
    [c.zip, c.city].filter(Boolean).join(" "),
    c.country,
    c.managingDirector,
    c.registerCourt,
    c.registerNumber,
    c.vatId,
    settings.contact.email,
    settings.contact.phone,
  ].filter(Boolean)
  return `<h2>Impressum</h2><p>${lines.map(escapeHtml).join("<br>")}</p>`
}
