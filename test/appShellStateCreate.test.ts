import { expect, test } from "bun:test"
import { createRoot, flush } from "solid-js"
import { createSignalObject } from "../ui/utils/createSignalObject.js"
import { appShellStateCreate } from "../ui/modules/app_sidebar/appShellStateCreate.js"

test("shell restores and follows hash navigation for supplied item ids", () => {
  const original = Object.getOwnPropertyDescriptor(globalThis, "window")
  const originalDocument = Object.getOwnPropertyDescriptor(globalThis, "document")
  Object.defineProperty(globalThis, "document", {
    configurable: true,
    value: { addEventListener: () => {}, removeEventListener: () => {} },
  })
  const listeners = new Map<string, () => void>()
  const location = { hash: "#/reports" }
  Object.defineProperty(globalThis, "window", {
    configurable: true,
    value: {
      location,
      history: {
        pushState: (_state: unknown, _title: string, hash: string) => {
          location.hash = hash
        },
      },
      matchMedia: () => ({ matches: false, addEventListener: () => {}, removeEventListener: () => {} }),
      addEventListener: (type: string, fn: () => void) => listeners.set(type, fn),
      removeEventListener: (type: string) => listeners.delete(type),
    },
  })
  const active = createSignalObject("home")
  const state = createRoot((dispose) => ({
    ...appShellStateCreate({
      settingsOpen: createSignalObject(false),
      routing: "hash",
      get active() {
        return active.get()
      },
      onChange: active.set,
      groups: [
        {
          label: "Navigation",
          items: [
            { id: "home", label: "Home", icon: "" },
            { id: "reports", label: "Reports", icon: "" },
          ],
        },
      ],
    }),
    dispose,
  }))
  try {
    flush()
    expect(active.get()).toBe("reports")
    state.select("home")
    flush()
    expect(location.hash).toBe("#/home")
    location.hash = "#/reports"
    listeners.get("hashchange")?.()
    flush()
    expect(active.get()).toBe("reports")
    // Back to the route-less start URL shows the initial selection without pushing a new hash.
    location.hash = ""
    listeners.get("hashchange")?.()
    flush()
    expect(active.get()).toBe("home")
    expect(location.hash).toBe("")
  } finally {
    state.dispose()
    if (originalDocument) Object.defineProperty(globalThis, "document", originalDocument)
    else Reflect.deleteProperty(globalThis, "document")
    if (original) Object.defineProperty(globalThis, "window", original)
    else Reflect.deleteProperty(globalThis, "window")
  }
})
