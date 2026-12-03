# DemoCMS – Website-Einstellungen + Branding (CSS-Variablen)

## Goal
Add a reusable **"Website-Einstellungen" (global site settings)** module to the DemoCMS (`/modules/DemoCMS`, https://adaptive-solid-ui.pages.dev/modules/DemoCMS):
company data, contact, social links, logo, brand colours, imprint/privacy texts.
The branding part (primary colour, radius, font, logo) re-themes the **admin panel itself** live via CSS variables (white-label) – not only colour but also surface style (tiles, glass), background, shadows, density.
It must be a copy-paste building block: one folder, a typed data model, one store API that a frontend could read.

Context: `docs/20261124_democms_admin_template.md` (CMS architecture + design rules – still valid, except that this plan explicitly adds brand theming).

## Design rules
- Follow existing CMS look and conventions (`Cms*.tsx`, `cms/ui/` primitives, `cmsInputClass`, `cmsButtonClass`, `cmsPrimaryButtonClass`, `CmsPageHeader`, `CmsRichText`, `TabsTop`, cards `p-4 rounded-2xl border`).
- DE default + EN: view texts as local `{ de, en }` objects in the view folder (same as other views), using `cmsLocale`.
- **No new npm dependencies.** Valibot is available for the schema. Native `<input type="color">` is fine.
- Code style: `/home/tim/.agents/skills/code-style/SKILL.md` (subject-first names, one export per file, small files). Stay consistent with existing cms files.
- Demo: no backend. Persistence = `localStorage`.

## Decisions
- **Folder:** `src/demos/modules/cms/views/site-settings/` (view + store + types + helpers). View key `site-settings`, label DE "Website-Einstellungen" / EN "Site settings", sidebar group **Verwaltung** (first item), icon from `@adaptive-ds/mdi` (e.g. web/cog).
- **Data model** (`SiteSettings`, valibot schema `siteSettingsSchema`):
  - `company`: name, legalForm, street, zip, city, country, vatId, registerCourt, registerNumber, managingDirector
  - `contact`: email, phone, openingHours (multiline text)
  - `social`: array of `{ id, platform: "instagram"|"facebook"|"linkedin"|"x"|"youtube"|"tiktok"|"github"|"website", url }`
  - `brand`: `logoUrl`, `logoDarkUrl` (optional), `faviconUrl` (optional), `primaryColor` (hex), `radius` ("none"|"sm"|"md"|"lg"|"xl"), `font` ("system"|"inter"|"serif"|"mono" – system font stacks only, no font downloads)
  - `legal`: `imprintHtml`, `privacyHtml`
  - Sensible German demo defaults (fictional company "Muster GmbH"), primaryColor = current CMS default accent.
- **Store** (`siteSettingsStore`): saved value + draft. API: `siteSettings()` (saved, read-only – this is what a frontend would consume), `siteSettingsDraft()`, update draft, `save()`, `discard()`, `resetToDefaults()`, `isDirty()`, `exportJson()`, `importJson(text)` (valibot validated, returns Result-like value instead of throwing). Load from `localStorage` key `cms-site-settings` with valibot parse; invalid/missing → defaults. Guard `typeof window`.
- **Branding = CSS variables on the CMS root element only** (not global `:root`, so the docs site is unaffected):
  - `--cms-accent` (primaryColor), `--cms-accent-foreground` (black/white by contrast), `--cms-accent-soft` (color-mix with transparent for backgrounds), `--radius` override per radius preset, `--cms-font` (font-family stack applied on root).
  - Existing accent vars (`--app-sidebar-accent`, `--app-banner-accent`, `--dashboard-accent`) are fed from the brand colour.
  - The **draft** brand values are applied live while editing (preview); discard reverts to saved.
  - The existing appearance-settings accent presets stay, but write into the same brand colour (single source of truth, now persisted). Remove the old demo-local accent signal.
  - Replace hardcoded accent blues in CMS components (e.g. `CmsSidebarAccentBar.tsx` `bg-blue-600`, dashboard `bg-blue-50` accent usage, primary buttons) with the CSS variables where they represent the accent. Neutral greys stay.
  - Logo from brand settings shown in the CMS sidebar header (fallback to current logo/text when empty); company name used as sidebar title.
- **View UI:** `CmsPageHeader` with Save / Discard (disabled when not dirty), "unsaved changes" indicator, more-menu: export JSON, import JSON, reset to defaults (ConfirmDialog). Tabs: Firma, Kontakt, Social Media, Branding, Rechtliches.
  - Social: add/remove rows, move up/down, platform select + URL with basic URL validation.
  - Branding: logo/logo dark/favicon pickers (choose from media store `cmsMediaStore` images in a small dialog, or upload file → object URL / data URL for small files so it survives reload, or paste URL), colour picker + hex input + presets, radius segmented control, font select, plus a **live preview card** (button, badge, input, card using the vars).
  - Rechtliches: `CmsRichText` for imprint and privacy; button "Impressum aus Firmendaten erzeugen" fills imprintHtml from company/contact data (escape values).
  - Field validation: email, URL, hex colour; show inline errors, block save while invalid.
  - Branding tab also hosts the **design tokens** (see "Design tokens / theme" below) with one-click theme presets.
  - Optional small "Frontend-Vorschau" card on Firma/Kontakt tab: mock website footer rendered from `siteSettings()` to show how a frontend consumes it.

## Design tokens / theme (beyond colour)
Customers want more than a colour: tile/card style, roundness, glass look, other background, density.
Approach: **tokens = CSS variables + a few `data-*` attributes on the CMS root**; components use **semantic CMS classes** defined once in a CSS file, so a theme change never needs component edits.
- Extend `brand` in `SiteSettings` with `theme`:
  - `surface`: "solid" | "outline" | "elevated" | "glass" (cards/tiles/sidebar/header/dialogs)
  - `background`: `{ kind: "plain" | "color" | "gradient" | "image", color, gradientFrom, gradientTo, gradientAngle, imageUrl, overlayOpacity (0–1), blur (px) }`
  - `radius` (existing preset) → also drives a per-element scale (`--cms-radius-card`, `--cms-radius-control`)
  - `shadow`: "none" | "sm" | "md" | "lg"
  - `borderWidth`: 0 | 1 | 2
  - `density`: "compact" | "comfortable" | "spacious" (→ `--cms-space` scaling card padding/gaps)
  - `glassBlur` (px) and `glassOpacity` (0–1) used when surface = glass
  - Defaults must reproduce today's look exactly (solid surface, current radius, no background).
- CSS: one file `src/demos/modules/cms/cmsTheme.css` (imported by DemoCMS) defining `.cms-surface`, `.cms-card`, `.cms-tile`, `.cms-control` rules from the variables, with `[data-cms-surface="glass"]` etc. variants (glass = semi-transparent bg via color-mix + `backdrop-filter: blur(var(--cms-glass-blur))`, translucent border). Must work in light + dark (`.dark`).
- Background is painted on the CMS root. For colors and gradients, sampled backgrounds select dark or light on-background ink and a matching white or black scrim capped at 0.40; images use light ink, a black scrim capped at 0.60, and text shadow. The user overlay adds to the automatic scrim using `auto + overlay × (1 − auto)`. Palette selection remains independent, with a luminance dead band and dark app mode always using the dark palette. Semantic strong and muted ink tokens apply only to text directly on the background; glass panels and chrome have minimum opacity to protect their palette text. A gradient spanning black to white cannot satisfy 4.5:1 for a single fixed ink under the 0.40 cap; image contrast is similarly not guaranteed without the shadow.
- Refactor the shared CMS surfaces to use these classes: sidebar, header, content cards (`CmsPageHeader` siblings, dashboard tiles, data table wrapper, dialogs/drawer, settings panel). Prefer changing shared primitives/class helpers over editing every view; a pragmatic coverage of the main shell + dashboard + table + forms is enough.
- **Theme presets** (one click, then fine-tune): "Standard" (today), "Minimal" (outline, small radius, no shadow), "Soft Tiles" (elevated, xl radius, md shadow, spacious), "Glass" (glass surfaces over gradient background), "Dark Brand" (colour background with glass). Presets only set tokens.
- Store exposes the theme in the same draft/save flow; the live preview card shows surface/background effects.

## Tasks
Status: `todo` / `wip` / `done`

1. **[done] Data layer + branding wiring:** types, schema, defaults, store (+ localStorage), brand → CSS-variable helper, apply on CMS root in `DemoCMS.tsx`, replace old accent signal (appearance presets write brand colour), sidebar logo/name, replace hardcoded accent colours. No new view UI yet.
2. **[done] Design tokens:** extend model/schema/defaults with `theme`, `cmsTheme.css`, apply vars + `data-*` on CMS root, refactor shared surfaces to semantic classes, theme presets data. No settings view UI yet.
3. **[done] Settings view:** `site-settings` registry entry + view with the five tabs, pickers, validation, header actions, live preview, i18n.
4. **[done] Verification:** `bun run check`, build, browser check of the flow (edit → live preview → save → reload persists → discard → export/import, mobile, dark mode, DE/EN, other views + appearance settings still work).
