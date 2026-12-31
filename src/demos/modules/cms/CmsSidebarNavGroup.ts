import type { CmsSidebarNavItem } from "#src/demos/modules/cms/CmsSidebarNavItem.js"

export interface CmsSidebarNavGroup {
  label: string
  items: CmsSidebarNavItem[]
  onReorder?: (fromIndex: number, toIndex: number) => void
  addItem?: { label: string; icon?: string; onAdd: () => void }
  collapsible?: boolean
  defaultOpen?: boolean
  icon?: string
}
