import { mdiArrowDown } from "@adaptive-ds/mdi/mdiArrowDown.js"
import { mdiArrowUp } from "@adaptive-ds/mdi/mdiArrowUp.js"
import { cn } from "cn"
import { ButtonIcon } from "#ui/interactive/button/ButtonIcon.jsx"
import { buttonVariant } from "#ui/interactive/button/buttonCva.js"
import type { TableColumnDef } from "#ui/table/shared/TableColumnDef.js"
import type { SortDir } from "#ui/table/table2/sortDir.js"
import { table2SortAriaGet } from "#ui/table/table2/table2SortAriaGet.js"

export interface Table2DSortButtonProps<T> {
  sortHeader: TableColumnDef<T>
  onClick: (sortDir: TableColumnDef<T>) => void
  prevHeader: TableColumnDef<T> | null
  sortDir: SortDir
}

/** Table2 desktop column header sort button. */
export function Table2DSortButton<T>(p: Table2DSortButtonProps<T>) {
  return (
    <ButtonIcon
      variant={buttonVariant.ghost}
      onClick={() => p.onClick(p.sortHeader)}
      class={cn("w-full justify-start py-2 pl-1 pr-3 rounded-sm", p.sortHeader.headerClass)}
      iconRight={
        table2SortAriaGet(p.sortHeader, p.prevHeader, p.sortDir) === "ascending"
          ? mdiArrowUp
          : table2SortAriaGet(p.sortHeader, p.prevHeader, p.sortDir) === "descending"
            ? mdiArrowDown
            : undefined
      }
      title={p.sortHeader.title}
    >
      {p.sortHeader.name}
    </ButtonIcon>
  )
}
