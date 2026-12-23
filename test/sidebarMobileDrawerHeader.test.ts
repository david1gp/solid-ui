import { expect, test } from "bun:test"

test("the mobile drawer lays its close button over the corner instead of reserving a header row", async () => {
  const source = await Bun.file(new URL("../ui/interactive/sidebar/SidebarMobileDrawer.tsx", import.meta.url)).text()
  expect(source).toContain("absolute right-2 top-2")
  expect(source).toContain("mb-0")
  const dialog = await Bun.file(new URL("../ui/interactive/dialog/CorvuDialog.tsx", import.meta.url)).text()
  expect(dialog).toContain("p.headerClass")
})
