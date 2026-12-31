import type { CmsSidebarNavGroup } from "#src/demos/modules/cms/CmsSidebarNavGroup.js"

export function cmsSidebarFilterGroups(groups: CmsSidebarNavGroup[], query: string): CmsSidebarNavGroup[] {
  const q = query.trim().toLowerCase()
  if (!q) return groups
  const result: CmsSidebarNavGroup[] = []
  for (const group of groups) {
    const groupMatches = group.label.toLowerCase().includes(q)
    const items = groupMatches ? group.items : group.items.filter((item) => item.label.toLowerCase().includes(q))
    if (items.length === 0) continue
    result.push({ ...group, items, onReorder: undefined, addItem: undefined })
  }
  return result
}
