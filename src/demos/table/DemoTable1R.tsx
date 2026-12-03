import { ttt } from "#ui/i18n/ttt.js"
import type { TableColumnDef } from "#ui/table/shared/TableColumnDef.js"
import { Table1R } from "#ui/table/table1/Table1R.jsx"
import { createPseudoRandomSec, type PseudoRandom } from "#utils/ran/createPseudoRandom.js"

export function DemoTable1R() {
  return (
    <div class="mx-auto max-w-7xl p-4 py-6">
      <div class="overflow-x-auto">
        <Table1R
          rows={generateRows()}
          columns={createTableColumns()}
          desktopClasses={{
            data: "px-3 py-2",
          }}
        />
      </div>
    </div>
  )
}

const tableId = {
  id: "id",
  name: "name",
} as const

type Person = {
  id: string
  name: string
}

function createTableColumns(): TableColumnDef<Person>[] {
  type D = Person
  const headers: TableColumnDef<D>[] = [
    {
      id: tableId.id,
      name: ttt("Id"),
      data: (d: D) => d.id,
      cell: (d: D) => d.id,
    },
    {
      id: tableId.name,
      name: ttt("Name"),
      data: (d: D) => d.name,
      cell: (d: D) => d.name,
    },
  ]
  return headers
}

function generateRows(p: PseudoRandom = createPseudoRandomSec(), n = 100): Person[] {
  return Array.from({ length: n }, () => generatePerson(p))
}
function generatePerson(p: PseudoRandom): Person {
  const l = 20
  const s = p.string(l)
  return {
    id: s,
    name: s,
  }
}
