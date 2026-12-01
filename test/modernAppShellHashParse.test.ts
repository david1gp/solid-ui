import { expect, test } from "bun:test"
import { modernAppShellHashParse } from "../src/demos/modules/modern/modernAppShellHashParse.js"

const groups = [{ label: "Navigation", items: [{ id: "audit-log", label: "Audit-Log", icon: "" }] }]
const areas = [{ id: "kunde" }, { id: "admin" }]

test("parses qualified area routes and legacy item routes", () => {
  expect(modernAppShellHashParse("#/admin/audit-log", groups, areas)).toEqual({ area: "admin", item: "audit-log" })
  expect(modernAppShellHashParse("#/audit-log", groups, areas)).toEqual({ area: undefined, item: "audit-log" })
  expect(modernAppShellHashParse("#/unknown/audit-log", groups, areas)).toBeUndefined()
})
