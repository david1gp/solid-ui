import type { AppSidebarNavGroup } from "#ui/modules/app_sidebar/AppSidebarNavGroup.js"

export function appSidebarFilterGroups(groups: AppSidebarNavGroup[], query: string): AppSidebarNavGroup[] {
  const q = query.trim().toLowerCase()
  if (!q) return groups
  const result: AppSidebarNavGroup[] = []
  for (const group of groups) {
    const groupMatches = group.label.toLowerCase().includes(q)
    const items = groupMatches ? group.items : group.items.filter((item) => item.label.toLowerCase().includes(q))
    if (items.length === 0) continue
    result.push({ ...group, items, onReorder: undefined, addItem: undefined })
  }
  return result
}
