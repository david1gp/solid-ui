import { cn } from "cn"
import type { MayHaveClass } from "#ui/utils/MayHaveClass.js"

/** Sofort payment mark. */
export function SvgIconSofort(p: MayHaveClass) {
  return (
    <svg viewBox="0 0 64 40" aria-hidden="true" class={cn("w-10 h-6", p.class)}>
      <rect x="5" y="2" width="54" height="36" rx="4" fill="#EF809F" />
      <text
        x="32"
        y="25"
        text-anchor="middle"
        font-family="Arial, sans-serif"
        font-weight="bold"
        font-size="14"
        fill="white"
      >
        Sofort.
      </text>
    </svg>
  )
}
