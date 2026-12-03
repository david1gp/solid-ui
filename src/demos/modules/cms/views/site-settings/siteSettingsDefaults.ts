import type { SiteSettings } from "./siteSettingsSchema.js"
import { siteSettingsThemeDefaults } from "./siteSettingsThemeDefaults.js"

export const siteSettingsDefaults: SiteSettings = {
  company: {
    name: "Muster GmbH",
    legalForm: "GmbH",
    street: "Musterstraße 1",
    zip: "10115",
    city: "Berlin",
    country: "Deutschland",
    vatId: "",
    registerCourt: "",
    registerNumber: "",
    managingDirector: "Max Mustermann",
  },
  contact: { email: "kontakt@example.com", phone: "+49 30 123456", openingHours: "Mo–Fr: 9–17 Uhr" },
  social: [],
  brand: {
    logoUrl: "",
    logoDarkUrl: "",
    faviconUrl: "",
    primaryColor: "#2563eb",
    radius: "md",
    font: "system",
    theme: structuredClone(siteSettingsThemeDefaults),
  },
  legal: { imprintHtml: "", privacyHtml: "" },
}
