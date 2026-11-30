import { cn } from "cn"
import type { MayHaveClass } from "#ui/utils/MayHaveClass.js"

/** Bancontact payment mark. */
export function SvgIconBancontact(p: MayHaveClass) {
  return (
    <svg viewBox="0 0 64 40" aria-hidden="true" class={cn("w-10 h-6", p.class)}>
      <path d="M8 10h24l-8 9H4z" fill="#005498" />
      <path d="M32 10h28l-8 9H24z" fill="#FFD800" />
      <text
        x="32"
        y="28"
        text-anchor="middle"
        font-family="Arial, sans-serif"
        font-weight="bold"
        font-size="8"
        fill="#005498"
      >
        bancontact
      </text>
    </svg>
  )
}
