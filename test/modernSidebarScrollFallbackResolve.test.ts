import { expect, test } from "bun:test"
import { modernSidebarScrollFallbackResolve } from "../src/demos/modules/modern/modernSidebarScrollFallbackResolve.js"

test("list mode while fixed content plus group floors fit", () => {
  expect(modernSidebarScrollFallbackResolve({ available: 539, fixed: 320, floors: [183], current: false })).toBe(false)
})

test("fallback when fixed content plus group floors exceed the nav", () => {
  expect(modernSidebarScrollFallbackResolve({ available: 400, fixed: 320, floors: [183], current: false })).toBe(true)
})

test("several scrollable groups share the space: floors add up", () => {
  expect(modernSidebarScrollFallbackResolve({ available: 539, fixed: 320, floors: [183, 183], current: false })).toBe(
    true,
  )
  expect(modernSidebarScrollFallbackResolve({ available: 700, fixed: 320, floors: [183, 183], current: false })).toBe(
    false,
  )
})

test("empty and closed groups reserve no floor", () => {
  // The caller passes no floor for groups without visible items; only fixed chrome stays.
  expect(modernSidebarScrollFallbackResolve({ available: 400, fixed: 380, floors: [], current: false })).toBe(false)
})

test("no dead band by default: mode follows the fit exactly", () => {
  // Just over the edge: fallback engages.
  expect(modernSidebarScrollFallbackResolve({ available: 500, fixed: 320, floors: [183], current: false })).toBe(true)
  // Just back under the edge: list mode resumes immediately.
  expect(modernSidebarScrollFallbackResolve({ available: 504, fixed: 320, floors: [183], current: true })).toBe(false)
})

test("explicit release keeps fallback near the boundary instead of flickering", () => {
  // Just back under the edge: fallback stays until the release margin clears.
  expect(
    modernSidebarScrollFallbackResolve({
      available: 510,
      fixed: 320,
      floors: [183],
      current: true,
      release: 24,
    }),
  ).toBe(true)
  expect(
    modernSidebarScrollFallbackResolve({
      available: 530,
      fixed: 320,
      floors: [183],
      current: true,
      release: 24,
    }),
  ).toBe(false)
})
