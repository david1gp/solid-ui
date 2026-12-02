import { expect, test } from "bun:test"
import { appShellHashParse } from "../ui/modules/app_sidebar/appShellHashParse.js"

const groups = [{ label: "Navigation", items: [{ id: "audit-log", label: "Audit-Log", icon: "" }] }]
const areas = [{ id: "kunde" }, { id: "admin" }]

test("parses qualified area routes and legacy item routes", () => {
  expect(appShellHashParse("#/admin/audit-log", groups, areas)).toEqual({ area: "admin", item: "audit-log" })
  expect(appShellHashParse("#/audit-log", groups, areas)).toEqual({ area: undefined, item: "audit-log" })
  expect(appShellHashParse("#/unknown/audit-log", groups, areas)).toBeUndefined()
})
