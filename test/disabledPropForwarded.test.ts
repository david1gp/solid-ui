import { expect, test } from "bun:test"
import { Glob } from "bun"

// These components take `disabled` out of the props they spread on the element. If they do not set it again,
// the button only looks disabled and still reacts to clicks and the keyboard.
test("components that omit disabled from the rest props pass it on themselves", async () => {
  const root = new URL("../", import.meta.url).pathname
  const omitting: string[] = []
  const missing: string[] = []
  for await (const path of new Glob("{ui,src}/**/*.tsx").scan(root)) {
    const source = await Bun.file(`${root}${path}`).text()
    if (!/\bomit\([^)]*"disabled"/.test(source)) continue
    omitting.push(path)
    if (!/\sdisabled=\{/.test(source)) missing.push(path)
  }
  expect(omitting).toContain("ui/interactive/button/ButtonIconOnly.tsx")
  expect(missing).toEqual([])
})
