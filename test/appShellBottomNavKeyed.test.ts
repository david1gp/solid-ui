import { expect, test } from "bun:test"

test("the mobile bottom bar keeps its buttons by id when the items are computed again", async () => {
  const source = await Bun.file(new URL("../ui/modules/app_sidebar/AppShell.tsx", import.meta.url)).text()
  const tabs = source.split("<For each={p.bottomNav.slice(0, 4)}>")[1]?.split("</nav>")[0]
  expect(tabs).toContain("<Show when={p.groups.flatMap((group) => group.items).find(")
  expect(tabs).toContain("{item().badge}")
  expect(tabs).not.toContain("<For")
  expect(tabs).not.toContain("keyed")
})
