import { expect, test } from "bun:test"
import { pathDemos, pathDemosGet, pathDemosSet } from "../ui/demo_pages/pathDemos.js"

test("demo base path defaults to /demos and follows the path an app registers", () => {
  expect(pathDemos).toBe("/demos")
  expect(pathDemosGet()).toBe("/demos")
  pathDemosSet("/app/demos")
  expect(pathDemosGet()).toBe("/app/demos")
  expect(pathDemos).toBe("/demos")
  pathDemosSet(pathDemos)
  expect(pathDemosGet()).toBe("/demos")
})
