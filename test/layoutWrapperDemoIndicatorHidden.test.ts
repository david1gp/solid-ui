import { expect, test } from "bun:test"
import { layoutWrapperDemoIndicatorHidden } from "../ui/static/layout/layoutWrapperDemoIndicatorHidden.js"

test("the Tailwind badge is hidden below the demo base path", () => {
  expect(layoutWrapperDemoIndicatorHidden("/app/demos/button", {}, "/app/demos")).toBe(true)
  expect(layoutWrapperDemoIndicatorHidden("/app/sign-in", {}, "/app/demos")).toBe(false)
})

test("the Tailwind badge is hidden on ?shot screenshot runs", () => {
  expect(layoutWrapperDemoIndicatorHidden("/sign-in", { shot: "1" }, "/demos")).toBe(true)
})
