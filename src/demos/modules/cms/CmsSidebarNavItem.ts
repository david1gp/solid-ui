export interface CmsSidebarNavItem {
  id?: string
  icon: string
  label: string
  isActive?: boolean
  onClick?: () => void
  onRename?: (label: string) => void
  onDelete?: () => void
  autoEdit?: boolean
}
