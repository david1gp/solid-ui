import { afterEach, expect, test } from "bun:test"
import { tttLookupSet } from "#ui/i18n/ttt.js"
import { themeButtonTextDefault } from "#ui/interactive/theme/ThemeButtonText.js"

afterEach(() => {
  tttLookupSet(undefined)
})

test("theme names use a lookup that was set after the module loaded", () => {
  tttLookupSet((s) => `app:${s}`)
  expect(themeButtonTextDefault.light).toBe("app:Light")
  expect(themeButtonTextDefault.dark).toBe("app:Dark")
  expect(themeButtonTextDefault.os).toBe("app:Operation system")
})
