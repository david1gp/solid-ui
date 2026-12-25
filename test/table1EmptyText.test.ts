import { expect, test } from "bun:test"

test("responsive empty table text is not hidden with the desktop table", async () => {
  const desktop = await Bun.file(new URL("../ui/table/table1/Table1D.tsx", import.meta.url)).text()
  const mobile = await Bun.file(new URL("../ui/table/table1/Table1M.tsx", import.meta.url)).text()
  const fallback = desktop.split("fallback={")[1]?.split("</span>")[0]
  expect(fallback).toContain("noEntries")
  expect(fallback).not.toContain("p.class")
  expect(desktop).toContain('cn("overflow-x-auto", p.class')
  expect(mobile).toContain("<For each={p.rows}>")
})
