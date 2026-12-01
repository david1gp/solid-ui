import { expect, test } from "bun:test"
import { createRoot, flush } from "solid-js"
import { createSignalObject } from "../ui/utils/createSignalObject.js"
import { modernAppShellStateCreate } from "../src/demos/modules/modern/modernAppShellStateCreate.js"

test("area routes restore items and browser history without adding entries", async () => {
  const originalWindow = Object.getOwnPropertyDescriptor(globalThis, "window")
  const originalDocument = Object.getOwnPropertyDescriptor(globalThis, "document")
  const listeners = new Map<string, () => void>()
  const location = { hash: "#/admin/audit-log" }
  const pushes: string[] = []
  Object.defineProperty(globalThis, "document", {
    configurable: true,
    value: { addEventListener() {}, removeEventListener() {} },
  })
  Object.defineProperty(globalThis, "window", {
    configurable: true,
    value: {
      location,
      history: {
        pushState: (_state: unknown, _title: string, hash: string) => {
          pushes.push(hash)
          location.hash = hash
        },
      },
      matchMedia: () => ({ matches: false, addEventListener() {}, removeEventListener() {} }),
      addEventListener: (type: string, fn: () => void) => listeners.set(type, fn),
      removeEventListener: (type: string) => listeners.delete(type),
    },
  })
  const area = createSignalObject("kunde")
  const active = createSignalObject("Projekte")
  const groups = {
    kunde: [
      {
        label: "Kunde",
        items: [
          { label: "Projekte", icon: "" },
          { id: "project-1", label: "Projekt 1", icon: "" },
        ],
      },
    ],
    admin: [
      {
        label: "Admin",
        items: [
          { id: "users", label: "Nutzer", icon: "" },
          { id: "audit-log", label: "Audit-Log", icon: "" },
        ],
      },
    ],
  }
  const state = createRoot((dispose) => ({
    ...modernAppShellStateCreate({
      routing: "hash",
      settingsOpen: createSignalObject(false),
      areas: [
        { id: "kunde", label: "Kunde" },
        { id: "admin", label: "Admin" },
      ],
      get activeArea() {
        return area.get()
      },
      onAreaChange: (id) => {
        area.set(id)
        active.set(id === "admin" ? "users" : "Projekte")
      },
      get active() {
        return active.get()
      },
      onChange: active.set,
      get groups() {
        return groups[area.get() as keyof typeof groups]
      },
    }),
    dispose,
  }))
  try {
    flush()
    await Promise.resolve()
    flush()
    expect([area.get(), active.get(), pushes.length]).toEqual(["admin", "audit-log", 0])
    state.select("users")
    flush()
    expect(location.hash).toBe("#/admin/users")
    location.hash = "#/kunde/project-1"
    listeners.get("hashchange")?.()
    flush()
    expect([area.get(), active.get(), pushes.length]).toEqual(["kunde", "project-1", 1])
    location.hash = "#/admin/audit-log"
    listeners.get("hashchange")?.()
    flush()
    expect([area.get(), active.get(), pushes.length]).toEqual(["admin", "audit-log", 1])
    location.hash = "#/projekte"
    listeners.get("hashchange")?.()
    flush()
    expect([area.get(), active.get(), pushes.length]).toEqual(["kunde", "Projekte", 1])
  } finally {
    state.dispose()
    if (originalWindow) Object.defineProperty(globalThis, "window", originalWindow)
    else Reflect.deleteProperty(globalThis, "window")
    if (originalDocument) Object.defineProperty(globalThis, "document", originalDocument)
    else Reflect.deleteProperty(globalThis, "document")
  }
})
