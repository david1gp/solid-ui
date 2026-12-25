import { For, Show } from "solid-js"
import { DotGridBackdrop } from "#src/app/demos/DotGridBackdrop.jsx"
import { cmsButtonClass } from "../../ui/cmsButtonClass.js"
import { siteSettingsBrandingStateCreate } from "./siteSettingsBrandingStateCreate.js"
import { siteSettingsBrandStyle } from "./siteSettingsBrandStyle.js"
import { siteSettingsThemePresets } from "./siteSettingsThemePresets.js"

/** Branding editor backed by the shared site-settings draft. Save/discard is owned by the settings page. */
export function CmsSiteSettingsBranding() {
  const state = siteSettingsBrandingStateCreate()
  return (
    <div class="space-y-6">
      <Show when={state.picker()}>
        {(field) => (
          // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions -- pointer convenience: a click on the backdrop closes the picker. Keyboard users close it with the "Close" button in the dialog.
          <div class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" onClick={state.pickerClose}>
            <div
              role="dialog"
              aria-modal="true"
              aria-label={state.t("Choose an image", "Bild auswählen")}
              class="max-h-[80vh] w-full max-w-2xl overflow-auto rounded-lg bg-white p-6 text-black"
              onClick={(event) => event.stopPropagation()}
              onKeyDown={(event) => {
                if (event.key === "Escape") state.pickerClose()
              }}
            >
              <div class="flex justify-between">
                <h2 class="font-semibold">{state.t("Choose an image", "Bild auswählen")}</h2>
                <button type="button" onClick={state.pickerClose}>
                  {state.t("Close", "Schließen")}
                </button>
              </div>
              <Show
                when={state.media().length}
                fallback={<p>{state.t("No images available.", "Keine Bilder vorhanden.")}</p>}
              >
                <div class="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  <For each={state.media()}>
                    {(media) => (
                      <button
                        type="button"
                        class="rounded-[0.25rem] border p-2 text-left"
                        onClick={() => {
                          void state.mediaSelect(field(), media.url)
                          state.pickerClose()
                        }}
                      >
                        <img src={media.url} alt={media.alt} class="h-24 w-full object-contain" />
                        <span class="block truncate">{media.name}</span>
                      </button>
                    )}
                  </For>
                </div>
              </Show>
            </div>
          </div>
        )}
      </Show>
      <section class="space-y-4">
        <h2 class="text-lg font-semibold">{state.t("Brand assets", "Markenmedien")}</h2>
        <div class="grid grid-cols-1 gap-4 md:grid-cols-3">
          <For
            each={[
              { key: "logoUrl" as const, label: state.t("Logo", "Logo") },
              {
                key: "logoDarkUrl" as const,
                label: state.t("Logo for dark backgrounds", "Logo für dunkle Hintergründe"),
              },
              { key: "faviconUrl" as const, label: state.t("Favicon", "Favicon") },
            ]}
          >
            {(item) => (
              <div class="space-y-2 rounded-lg border p-4">
                <label class="block text-sm font-medium" for={`brand-${item.key}`}>
                  {item.label} URL
                </label>
                <div class="flex items-center gap-2">
                  <div class="flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-[0.25rem] border bg-neutral-100 dark:bg-neutral-800">
                    <Show
                      when={state.brand()[item.key]}
                      fallback={
                        <span aria-hidden="true" class="text-neutral-400">
                          —
                        </span>
                      }
                    >
                      <img
                        src={state.brand()[item.key]}
                        alt={`${item.label} ${state.t("preview", "Vorschau")}`}
                        class="size-full object-contain"
                      />
                    </Show>
                  </div>
                  <input
                    id={`brand-${item.key}`}
                    class="min-w-0 flex-1 rounded-[0.25rem] border px-3 py-2"
                    type="url"
                    value={state.brand()[item.key] ?? ""}
                    onInput={(event) => state.imageSet(item.key, event.currentTarget.value)}
                  />
                </div>
                <div class="flex flex-wrap gap-2">
                  <button
                    type="button"
                    class={cmsButtonClass}
                    onClick={() => document.getElementById(`upload-${item.key}`)?.click()}
                  >
                    {state.t("Upload image", "Bild hochladen")}
                  </button>
                  <input
                    id={`upload-${item.key}`}
                    class="hidden"
                    type="file"
                    accept="image/*"
                    onChange={(event) => {
                      state.fileUpload(item.key, event.currentTarget.files)
                      event.currentTarget.value = ""
                    }}
                  />
                  <button type="button" class={cmsButtonClass} onClick={() => state.pickerOpen(item.key)}>
                    {state.t("Choose from media", "Aus Medien auswählen")}
                  </button>
                  <button
                    type="button"
                    class={`${cmsButtonClass} disabled:cursor-not-allowed disabled:opacity-50`}
                    disabled={!state.brand()[item.key]}
                    onClick={() => state.imageSet(item.key, "")}
                  >
                    {state.t("Remove", "Entfernen")}
                  </button>
                </div>
                <Show when={!state.validUrl(state.brand()[item.key] ?? "")}>
                  <p class="text-sm text-red-600">
                    {state.t("Enter a valid image URL.", "Bitte eine gültige Bild-URL eingeben.")}
                  </p>
                </Show>
                <Show when={state.brand()[item.key]?.startsWith("blob:")}>
                  <p class="text-sm text-amber-700">
                    {state.t(
                      "Temporary image: it will not persist after reload. Use a smaller image or a hosted URL.",
                      "Temporäres Bild: Es bleibt nach dem Neuladen nicht erhalten. Verwenden Sie ein kleineres Bild oder eine gehostete URL.",
                    )}
                  </p>
                </Show>
              </div>
            )}
          </For>
        </div>
      </section>
      <section class="space-y-4">
        <h2 class="text-lg font-semibold">{state.t("Brand style", "Markenstil")}</h2>
        <div class="grid gap-4 sm:grid-cols-3">
          <label class="text-sm">
            {state.t("Primary color", "Primärfarbe")}{" "}
            <div class="flex items-center gap-2">
              <input
                aria-label={state.t("Primary color", "Primärfarbe")}
                class="size-10 shrink-0 cursor-pointer rounded-[0.25rem] border p-1"
                type="color"
                value={state.brand().primaryColor}
                onInput={(event) => state.colorSet(event.currentTarget.value)}
              />
              <input
                class="min-w-0 flex-1 rounded-[0.25rem] border px-3 py-2"
                type="text"
                aria-label={state.t("Primary color hex", "Primärfarbe Hex")}
                value={state.hex()}
                onInput={(event) => state.hexSet(event.currentTarget.value)}
                aria-invalid={state.hexValid() ? "false" : "true"}
              />
            </div>
            <Show when={!state.hexValid()}>
              <span class="text-red-600">
                {state.t("Enter a hex color like #123456.", "Bitte eine Hex-Farbe wie #123456 eingeben.")}
              </span>
            </Show>
            <div class="flex gap-2 mt-2">
              <For each={["#2563eb", "#16a34a", "#dc2626", "#7c3aed", "#171717"]}>
                {(color) => (
                  <button
                    type="button"
                    class="h-7 w-7 rounded-[0.25rem] border"
                    style={{ background: color }}
                    aria-label={color}
                    onClick={() => state.colorSet(color)}
                  />
                )}
              </For>
            </div>
          </label>
          <label class="text-sm">
            {state.t("Radius", "Eckenradius")}{" "}
            <select
              class="block w-full rounded-[0.25rem] border px-3 py-2"
              value={state.brand().radius}
              onChange={(event) =>
                state.updateBrand({ radius: event.currentTarget.value as "none" | "sm" | "md" | "lg" | "xl" })
              }
            >
              <For each={["none", "sm", "md", "lg", "xl"]}>
                {(value) => <option value={value}>{state.option(value)}</option>}
              </For>
            </select>
          </label>
          <label class="text-sm">
            {state.t("Font", "Schriftart")}{" "}
            <select
              class="block w-full rounded-[0.25rem] border px-3 py-2"
              value={state.brand().font}
              onChange={(event) =>
                state.updateBrand({ font: event.currentTarget.value as "system" | "inter" | "serif" | "mono" })
              }
            >
              <For each={["system", "inter", "serif", "mono"]}>
                {(value) => <option value={value}>{state.option(value)}</option>}
              </For>
            </select>
          </label>
        </div>
      </section>
      <section class="space-y-4">
        <h2 class="text-lg font-semibold">{state.t("Theme presets", "Designvorlagen")}</h2>
        <div class="flex flex-wrap gap-2">
          <For each={siteSettingsThemePresets}>
            {(preset, index) => (
              <button
                type="button"
                class="rounded-[0.25rem] border px-3 py-2 text-sm"
                onClick={() => state.presetApply(index())}
              >
                {preset.name}
              </button>
            )}
          </For>
        </div>
        <h3 class="font-medium">{state.t("Theme options", "Designoptionen")}</h3>
        <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <label class="text-sm">
            {state.t("Surface", "Oberfläche")}{" "}
            <select
              class="block w-full rounded-[0.25rem] border px-3 py-2"
              value={state.brand().theme.surface}
              onChange={(e) =>
                state.updateTheme({ surface: e.currentTarget.value as "solid" | "outline" | "elevated" | "glass" })
              }
            >
              <For each={["solid", "outline", "elevated", "glass"]}>
                {(v) => <option value={v}>{state.option(v)}</option>}
              </For>
            </select>
          </label>
          <label class="text-sm">
            {state.t("Shadow", "Schatten")}{" "}
            <select
              class="block w-full rounded-[0.25rem] border px-3 py-2"
              value={state.brand().theme.shadow}
              onChange={(e) => state.updateTheme({ shadow: e.currentTarget.value as "none" | "sm" | "md" | "lg" })}
            >
              <For each={["none", "sm", "md", "lg"]}>{(v) => <option value={v}>{state.option(v)}</option>}</For>
            </select>
          </label>
          <label class="text-sm">
            {state.t("Border width", "Rahmenbreite")}{" "}
            <select
              class="block w-full rounded-[0.25rem] border px-3 py-2"
              value={state.brand().theme.borderWidth}
              onChange={(e) => state.updateTheme({ borderWidth: Number(e.currentTarget.value) as 0 | 1 | 2 })}
            >
              <For each={[0, 1, 2]}>{(v) => <option value={v}>{v}px</option>}</For>
            </select>
          </label>
          <label class="text-sm">
            {state.t("Density", "Dichte")}{" "}
            <select
              class="block w-full rounded-[0.25rem] border px-3 py-2"
              value={state.brand().theme.density}
              onChange={(e) =>
                state.updateTheme({ density: e.currentTarget.value as "compact" | "comfortable" | "spacious" })
              }
            >
              <For each={["compact", "comfortable", "spacious"]}>
                {(v) => <option value={v}>{state.option(v)}</option>}
              </For>
            </select>
          </label>
          <label class="text-sm">
            {state.t("Glass blur", "Glas-Unschärfe")} ({state.brand().theme.glassBlur}px)
            <input
              class="block w-full"
              type="range"
              min="0"
              max="100"
              value={state.brand().theme.glassBlur}
              onInput={(e) => state.updateTheme({ glassBlur: Number(e.currentTarget.value) })}
            />
          </label>
          <label class="text-sm">
            {state.t("Glass opacity", "Glas-Deckkraft")} ({Math.round(state.brand().theme.glassOpacity * 100)}%)
            <input
              class="block w-full"
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={state.brand().theme.glassOpacity}
              onInput={(e) => state.updateTheme({ glassOpacity: Number(e.currentTarget.value) })}
            />
          </label>
        </div>
        <h3 class="font-medium">{state.t("Background", "Hintergrund")}</h3>
        <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <label class="text-sm">
            {state.t("Background type", "Hintergrundtyp")}{" "}
            <select
              class="block w-full rounded-[0.25rem] border px-3 py-2"
              value={state.brand().theme.background.kind}
              onChange={(e) =>
                state.updateBackground({
                  kind: e.currentTarget.value as "plain" | "color" | "gradient" | "image" | "dots",
                })
              }
            >
              <For each={["plain", "color", "dots", "gradient", "image"]}>
                {(v) => <option value={v}>{state.option(v)}</option>}
              </For>
            </select>
          </label>
          <For
            each={[
              { key: "color" as const, label: state.t("Background color", "Hintergrundfarbe") },
              { key: "gradientFrom" as const, label: state.t("Gradient from", "Verlauf von") },
              { key: "gradientTo" as const, label: state.t("Gradient to", "Verlauf bis") },
            ]}
          >
            {(item) => (
              <label class="text-sm">
                {item.label}
                <input
                  class="block size-10 cursor-pointer rounded-[0.25rem] border p-1"
                  type="color"
                  value={state.brand().theme.background[item.key]}
                  onInput={(e) => state.updateBackground({ [item.key]: e.currentTarget.value })}
                />
              </label>
            )}
          </For>
          <label class="text-sm">
            {state.t("Gradient angle", "Verlaufswinkel")} ({state.brand().theme.background.gradientAngle}°)
            <input
              class="block w-full"
              type="range"
              min="0"
              max="360"
              value={state.brand().theme.background.gradientAngle}
              onInput={(e) => state.updateBackground({ gradientAngle: Number(e.currentTarget.value) })}
            />
          </label>
          <label class="text-sm">
            {state.t("Overlay opacity", "Overlay-Deckkraft")} (
            {Math.round(state.brand().theme.background.overlayOpacity * 100)}%)
            <input
              class="block w-full"
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={state.brand().theme.background.overlayOpacity}
              onInput={(e) => state.updateBackground({ overlayOpacity: Number(e.currentTarget.value) })}
            />
          </label>
          <label class="text-sm">
            {state.t("Background blur", "Hintergrund-Unschärfe")} ({state.brand().theme.background.blur}px)
            <input
              class="block w-full"
              type="range"
              min="0"
              max="100"
              value={state.brand().theme.background.blur}
              onInput={(e) => state.updateBackground({ blur: Number(e.currentTarget.value) })}
            />
          </label>
          <label class="text-sm">
            {state.t("Background image URL", "Hintergrundbild-URL ")}
            <input
              class="block w-full rounded-[0.25rem] border px-3 py-2"
              type="url"
              value={state.brand().theme.background.imageUrl}
              onInput={(e) => state.imageSet("imageUrl", e.currentTarget.value)}
            />
          </label>
          <label class="text-sm">
            {state.t("Upload background", "Hintergrund hochladen ")}
            <input
              class="block w-full"
              type="file"
              accept="image/*"
              onChange={(e) => state.fileUpload("imageUrl", e.currentTarget.files)}
            />
          </label>
          <div class="text-sm space-y-2">
            <button
              type="button"
              class="rounded-[0.25rem] border px-3 py-2"
              onClick={() => state.pickerOpen("imageUrl")}
            >
              {state.t("Choose background from media", "Hintergrund aus Medien auswählen")}
            </button>
            <Show when={!state.validUrl(state.brand().theme.background.imageUrl)}>
              <p class="text-red-600">{state.t("Enter a valid image URL.", "Bitte eine gültige Bild-URL eingeben.")}</p>
            </Show>
            <Show when={state.brand().theme.background.imageUrl.startsWith("blob:")}>
              <p class="text-amber-700">
                {state.t(
                  "Temporary image: it will not persist after reload. Use a smaller image or a hosted URL.",
                  "Temporäres Bild: Es bleibt nach dem Neuladen nicht erhalten. Verwenden Sie ein kleineres Bild oder eine gehostete URL.",
                )}
              </p>
            </Show>
          </div>
        </div>
      </section>
      <section class="space-y-3">
        <h2 class="text-lg font-semibold">{state.t("Live preview", "Live-Vorschau")}</h2>
        <div
          data-cms-root
          data-cms-surface={state.brand().theme.surface}
          data-cms-shadow={state.brand().theme.shadow}
          data-cms-density={state.brand().theme.density}
          data-cms-background={state.brand().theme.background.kind}
          style={{
            ...siteSettingsBrandStyle(state.brand()),
            position: "relative",
            isolation: "isolate",
            overflow: "hidden",
          }}
          class="rounded-xl border p-6"
        >
          <Show when={state.brand().theme.background.kind === "dots"}>
            <DotGridBackdrop />
          </Show>
          <div class="cms-card max-w-md space-y-3 p-5 text-neutral-900 dark:text-neutral-100">
            <Show when={state.brand().logoUrl}>
              <img
                class="h-10 max-w-40 object-contain"
                src={state.brand().logoUrl}
                alt={state.t("Brand logo", "Markenlogo")}
              />
            </Show>
            <h3 class="text-lg font-semibold">{state.t("Your brand, your style", "Ihre Marke, Ihr Stil")}</h3>
            <p class="text-sm">
              {state.t(
                "A preview of your site's colors, surfaces and typography.",
                "Eine Vorschau der Farben, Oberflächen und Typografie Ihrer Website.",
              )}
            </p>
            <button
              type="button"
              class="cms-control px-4 py-2 text-sm font-medium"
              style={{ background: "var(--cms-accent)", color: "var(--cms-accent-foreground)" }}
            >
              {state.t("Example button", "Beispiel-Schaltfläche ")}
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}
