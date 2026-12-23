import { expect, test } from "bun:test"
import { toastCva } from "#ui/interactive/toast/toastCva.js"
import { toastIconCva } from "#ui/interactive/toast/toastIconCva.js"
import { toastVariant } from "#ui/interactive/toast/toastVariant.js"

test("the default toast stays dark in dark mode, with light text and icons", () => {
  const classes = toastCva(toastVariant.default)
  expect(classes).toContain("dark:bg-neutral-800")
  expect(classes).toContain("dark:text-neutral-100")
  expect(classes).not.toContain("dark:bg-neutral-50")
  expect(toastIconCva(toastVariant.default)).toContain("dark:fill-white")
  expect(toastIconCva(toastVariant.default)).not.toContain("dark:fill-black")
})
