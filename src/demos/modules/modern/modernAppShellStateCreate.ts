import { createEffect, onSettled } from "solid-js"
import type { ModernSidebarNavGroup } from "./ModernSidebarNavGroup.js"
import { createSignalObject, type SignalObject } from "#ui/utils/createSignalObject.js"
import { modernAppShellCollapseCreate } from "./modernAppShellCollapseCreate.js"
import { modernAppShellDrawerCreate } from "./modernAppShellDrawerCreate.js"

export function modernAppShellStateCreate(p: {
  settingsOpen?: SignalObject<boolean>
  persistKey?: string
  routing?: "hash" | "none"
  active: string
  onChange: (id: string) => void
  groups: ModernSidebarNavGroup[]
}) {
  const settingsOpen = p.settingsOpen ?? createSignalObject(false)
  const collapse = modernAppShellCollapseCreate(settingsOpen, p.persistKey)
  const drawer = modernAppShellDrawerCreate()
  const slug = (value: string) => value.toLowerCase().replaceAll(" ", "-")
  let ready = false
  const sync = () => {
    if (p.routing !== "hash") return
    const hash = window.location.hash.slice(2)
    const items = p.groups.flatMap((group) => group.items)
    const item = items.find((entry) => slug(entry.id ?? entry.label) === hash)
    if (item) p.onChange(item.id ?? item.label)
  }
  onSettled(() => {
    sync()
    ready = true
    if (p.routing !== "hash") return
    window.addEventListener("hashchange", sync)
    return () => window.removeEventListener("hashchange", sync)
  })
  createEffect(
    () => p.active,
    (active) => {
      if (!ready || p.routing !== "hash" || typeof window === "undefined") return
      const hash = `#/${slug(active)}`
      if (window.location.hash !== hash) window.history.pushState(null, "", hash)
    },
  )
  const select = (id: string) => {
    p.onChange(id)
    if (p.routing === "hash" && typeof window !== "undefined") {
      const hash = `#/${slug(id)}`
      if (window.location.hash !== hash) window.history.pushState(null, "", hash)
    }
  }
  return {
    drawer,
    settingsOpen,
    select,
    automaticMotion: collapse.automaticMotion,
    collapsed: {
      get: () => (drawer.mobile() ? false : collapse.collapsed.get()),
      set: (value: boolean) => {
        if (!drawer.mobile()) collapse.collapsed.set(value)
      },
    },
    navClick: (event: MouseEvent) => {
      const entry = (event.target as Element).closest<HTMLElement>("[data-nav-entry]")
      if (drawer.mobile() && entry && !entry.getAttribute("aria-label")?.includes("1-3")) drawer.close()
    },
  }
}
