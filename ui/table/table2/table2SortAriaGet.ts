import type { TableColumnDef } from "#ui/table/shared/TableColumnDef.js"
import { type SortDir, sortDir } from "#ui/table/table2/sortDir.js"

export function table2SortAriaGet<T>(
  header: TableColumnDef<T>,
  previous: TableColumnDef<T> | null,
  direction: SortDir,
): "ascending" | "descending" | "none" | undefined {
  if (!header.data) return undefined
  if (!previous || header.name !== previous.name) return "none"
  return direction === sortDir.asc ? "ascending" : "descending"
}
