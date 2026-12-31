export interface NavHeaderNavItem {
  id?: string
  label: string
  icon?: string
  href?: string
  isActive?: boolean
  onClick?: () => void
}
