import { expect, test } from "bun:test"
import { createRoot, flush } from "solid-js"
import { demoSidebarModernNavigationCreate } from "../src/demos/modules/modern/demoSidebarModernNavigationCreate.js"

test("navigation restores the hash and follows history changes", () => {
  const original = Object.getOwnPropertyDescriptor(globalThis, "window")
  let listener = () => {}
  const location = { hash: "#/iso-27001" }
  const windowMock = {
    location,
    history: {
      pushState: (_state: unknown, _title: string, hash: string) => {
        location.hash = hash
      },
    },
    addEventListener: (_type: string, callback: () => void) => {
      listener = callback
    },
    removeEventListener: () => {},
  }
  Object.defineProperty(globalThis, "window", { configurable: true, value: windowMock })
  const state = createRoot((dispose) => ({
    ...demoSidebarModernNavigationCreate(["Projekte", "ISO 27001", "Ablauf"], "settings-page"),
    dispose,
  }))
  try {
    flush()
    expect(state.active()).toBe("ISO 27001")
    state.setActive("Ablauf")
    flush()
    expect(location.hash).toBe("#/ablauf")
    location.hash = "#/iso-27001"
    listener()
    flush()
    expect(state.active()).toBe("ISO 27001")
    location.hash = "#/unknown"
    listener()
    flush()
    expect(state.active()).toBe("Projekte")
  } finally {
    state.dispose()
    if (original) Object.defineProperty(globalThis, "window", original)
    else Reflect.deleteProperty(globalThis, "window")
  }
})
