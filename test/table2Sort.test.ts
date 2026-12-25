import { expect, test } from "bun:test"
import { sortData } from "../ui/table/table2/sortData.js"
import { nextSortDir, sortDir } from "../ui/table/table2/sortDir.js"
import { table2SortAriaGet } from "../ui/table/table2/table2SortAriaGet.js"

test("sort directions, accessible headers and rows follow successive clicks", async () => {
  const first = { id: "a", name: "A", data: (n: number) => n, cell: (n: number) => String(n) }
  const second = { id: "b", name: "B", data: (n: number) => n, cell: (n: number) => String(n) }
  const unsortable = { id: "c", name: "C", cell: (n: number) => String(n) }
  const input = [2, 1, 3]
  let rows = input
  let previous: typeof first | null = null
  let direction = sortDir.asc as "asc" | "des"
  for (const [header, expected, order] of [
    [first, "descending", [3, 2, 1]],
    [first, "ascending", [1, 2, 3]],
    [first, "descending", [3, 2, 1]],
    [second, "descending", [3, 2, 1]],
  ] as const) {
    direction = nextSortDir(previous, header, direction)
    previous = header
    rows = sortData(rows, header, direction)
    expect(rows).toEqual([...order])
    expect(table2SortAriaGet(header, previous, direction)).toBe(expected)
    expect(table2SortAriaGet(header === first ? second : first, previous, direction)).toBe("none")
    expect(table2SortAriaGet(unsortable, previous, direction)).toBeUndefined()
  }
  expect(input).toEqual([2, 1, 3])
  const desktop = await Bun.file(new URL("../ui/table/table2/Table2D.tsx", import.meta.url)).text()
  const button = await Bun.file(new URL("../ui/table/table2/Table2DSortButton.tsx", import.meta.url)).text()
  expect(desktop).toContain("sortHeader, nextSortDirState)")
  expect(desktop).toContain("aria-sort={table2SortAriaGet(")
  expect(button).toContain("iconRight={")
  expect(button).toContain("? mdiArrowUp")
  expect(button).toContain("? mdiArrowDown")
})
