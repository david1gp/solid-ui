import { expect, test } from "bun:test"
import { createRoot, flush } from "solid-js"
import { modernAppShellCollapseCreate } from "../src/demos/modules/modern/modernAppShellCollapseCreate.js"
import { createSignalObject } from "#ui/utils/createSignalObject.js"

test("manual rail collapse is restored in a new sidebar instance", () => {
  const originalWindow = Object.getOwnPropertyDescriptor(globalThis, "window")
  const originalStorage = Object.getOwnPropertyDescriptor(globalThis, "localStorage")
  let value: string | null = null
  Object.defineProperty(globalThis, "localStorage", {
    configurable: true,
    value: {
      getItem: () => value,
      setItem: (_key: string, next: string) => {
        value = next
      },
    },
  })
  Object.defineProperty(globalThis, "window", {
    configurable: true,
    value: { matchMedia: () => ({ matches: false, addEventListener: () => {}, removeEventListener: () => {} }) },
  })
  const make = () =>
    createRoot((dispose) => ({ ...modernAppShellCollapseCreate(createSignalObject(false), "test-sidebar"), dispose }))
  try {
    const first = make()
    flush()
    first.collapsed.set(true)
    flush()
    first.dispose()
    const second = make()
    flush()
    expect(second.collapsed.get()).toBe(true)
    second.dispose()
    value = null
    const transient = createRoot((dispose) => ({ ...modernAppShellCollapseCreate(createSignalObject(false)), dispose }))
    flush()
    transient.collapsed.set(true)
    flush()
    expect(value).toBeNull()
    transient.dispose()
  } finally {
    if (originalWindow) Object.defineProperty(globalThis, "window", originalWindow)
    else Reflect.deleteProperty(globalThis, "window")
    if (originalStorage) Object.defineProperty(globalThis, "localStorage", originalStorage)
    else Reflect.deleteProperty(globalThis, "localStorage")
  }
})
