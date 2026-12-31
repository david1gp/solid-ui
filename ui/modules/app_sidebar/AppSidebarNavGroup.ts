import type { AppSidebarNavItem } from "#ui/modules/app_sidebar/AppSidebarNavItem.js"

export interface AppSidebarNavGroup {
  id?: string
  label: string
  items: AppSidebarNavItem[]
  onReorder?: (fromIndex: number, toIndex: number) => void
  addItem?: { label: string; icon?: string; onAdd: () => void }
  separator?: boolean
  scrollable?: boolean
  scrollListClass?: string
  collapsible?: boolean
  defaultOpen?: boolean
  icon?: string
  onRename?: (label: string) => void
  onDelete?: () => void
  onInsertAfter?: () => void
  autoEdit?: boolean
}
