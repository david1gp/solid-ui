import { onSettled } from "solid-js"
import { createSignalObject } from "#ui/utils/createSignalObject.js"

/** URL-backed navigation; unknown hashes fall back to the main page. */
export function demoSidebarModernNavigationCreate(labels: readonly string[], settingsKey: string) {
  const slug = (value: string) => value.toLowerCase().replaceAll(" ", "-")
  const resolve = () => {
    if (typeof window === "undefined") return labels[0]!
    const value = window.location.hash.slice(2)
    return (
      labels.find((label) => slug(label) === value) ??
      (value === settingsKey || /^project-[1-5]$/.test(value) ? value : labels[0]!)
    )
  }
  const active = createSignalObject(resolve())
  onSettled(() => {
    const sync = () => active.set(resolve())
    window.addEventListener("hashchange", sync)
    return () => window.removeEventListener("hashchange", sync)
  })
  return {
    active: active.get,
    setActive: (value: string) => {
      active.set(value)
      const hash = `#/${slug(value)}`
      if (window.location.hash !== hash) window.history.pushState(null, "", hash)
    },
  }
}
