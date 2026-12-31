import { cn } from "cn"
import type { MayHaveClass } from "#ui/utils/MayHaveClass.js"

export interface SvgIconSidebarProps extends MayHaveClass {
  chevronClass?: string
}

export function SvgIconSidebar(p: SvgIconSidebarProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
      class={cn("size-6 shrink-0", p.class)}
    >
      <rect x="2" y="2" width="20" height="20" rx="3.5" />
      <path d="M7.5 2v20" />
      <path d="M17 7l-5.5 5l5.5 5" class={cn("[transform-box:fill-box] origin-center", p.chevronClass)} />
    </svg>
  )
}
