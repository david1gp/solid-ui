import * as v from "valibot"
import { siteSettingsThemeDefaults } from "./siteSettingsThemeDefaults.js"

const text = v.string()
const url = v.union([v.literal(""), v.pipe(v.string(), v.url())])

export const siteSettingsSchema = v.object({
  company: v.object({
    name: text,
    legalForm: text,
    street: text,
    zip: text,
    city: text,
    country: text,
    vatId: text,
    registerCourt: text,
    registerNumber: text,
    managingDirector: text,
  }),
  contact: v.object({
    email: v.union([v.literal(""), v.pipe(v.string(), v.email())]),
    phone: text,
    openingHours: text,
  }),
  social: v.array(
    v.object({
      id: text,
      platform: v.picklist(["instagram", "facebook", "linkedin", "x", "youtube", "tiktok", "github", "website"]),
      url,
    }),
  ),
  brand: v.object({
    logoUrl: url,
    logoDarkUrl: v.optional(url),
    faviconUrl: v.optional(url),
    primaryColor: v.pipe(v.string(), v.regex(/^#[0-9a-fA-F]{6}$/)),
    radius: v.picklist(["none", "sm", "md", "lg", "xl"]),
    font: v.picklist(["system", "inter", "serif", "mono"]),
    theme: v.optional(
      v.object({
        surface: v.picklist(["solid", "outline", "elevated", "glass"]),
        background: v.object({
          kind: v.picklist(["plain", "color", "gradient", "image", "dots"]),
          color: v.pipe(v.string(), v.regex(/^#[0-9a-fA-F]{6}$/)),
          gradientFrom: v.pipe(v.string(), v.regex(/^#[0-9a-fA-F]{6}$/)),
          gradientTo: v.pipe(v.string(), v.regex(/^#[0-9a-fA-F]{6}$/)),
          gradientAngle: v.pipe(v.number(), v.minValue(0), v.maxValue(360)),
          imageUrl: url,
          overlayOpacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
          blur: v.pipe(v.number(), v.minValue(0), v.maxValue(100)),
        }),
        shadow: v.picklist(["none", "sm", "md", "lg"]),
        borderWidth: v.picklist([0, 1, 2]),
        density: v.picklist(["compact", "comfortable", "spacious"]),
        glassBlur: v.pipe(v.number(), v.minValue(0), v.maxValue(100)),
        glassOpacity: v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
      }),
      () => structuredClone(siteSettingsThemeDefaults),
    ),
  }),
  legal: v.object({ imprintHtml: text, privacyHtml: text }),
})

export type SiteSettings = v.InferOutput<typeof siteSettingsSchema>
