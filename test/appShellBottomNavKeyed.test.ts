import { expect, test } from "bun:test"

// Apps compute new item objects on every poll. A button listed by item object is rebuilt then and loses
// the keyboard focus; looked up by id it stays and only its content updates.
test("the mobile bottom bar keeps its buttons by id when the items are computed again", async () => {
  const source = await Bun.file(new URL("../ui/modules/app_sidebar/AppShell.tsx", import.meta.url)).text()
  const tabs = source.split("<For each={p.bottomNav.slice(0, 4)}>")[1]?.split("</nav>")[0]
  expect(tabs).toContain("<Show when={p.groups.flatMap((group) => group.items).find(")
  expect(tabs).toContain("{item().badge}")
  expect(tabs).not.toContain("<For")
  expect(tabs).not.toContain("keyed")
})
