import { afterEach, expect, test } from "bun:test"
import { ttt, ttt1, tttLookupSet } from "#ui/i18n/ttt.js"

afterEach(() => {
  tttLookupSet(undefined)
})

test("ttt uses the built-in German dictionary by default", () => {
  expect(ttt("Save")).toBe("Speichern")
  expect(ttt("Unknown text")).toBe("Unknown text")
})

test("ttt1 fills [X] after the lookup", () => {
  expect(ttt1("Remove [X]", "Tag")).toBe("Tag entfernen")
})

test("an app lookup replaces the built-in dictionary", () => {
  tttLookupSet((s) => (s === "Save" ? "Sauvegarder" : s))
  expect(ttt("Save")).toBe("Sauvegarder")
  expect(ttt("Other")).toBe("Other")
  expect(ttt1("Remove [X]", "Tag")).toBe("Remove Tag")
})

test("clearing the app lookup restores the default", () => {
  tttLookupSet(() => "x")
  tttLookupSet(undefined)
  expect(ttt("Save")).toBe("Speichern")
})
