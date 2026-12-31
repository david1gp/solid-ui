export interface AppSidebarNavItem {
  id?: string
  icon: string
  iconClass?: string
  label: string
  shortLabel?: string
  isActive?: boolean
  badge?: string | number
  badgeTone?: "accent" | "alert"
  progress?: number
  quickActions?: { label: string; icon: string; onClick: () => void; disabled?: boolean }[]
  onClick?: () => void
  onRename?: (label: string) => void
  onDelete?: () => void
  autoEdit?: boolean
}
