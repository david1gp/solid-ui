import { cn } from "cn"
import type { MayHaveClass } from "#ui/utils/MayHaveClass.js"

/** SEPA payment mark. */
export function SvgIconSepa(p: MayHaveClass) {
  return (
    <svg viewBox="0 0 64 40" aria-hidden="true" class={cn("w-10 h-6", p.class)}>
      <text
        x="32"
        y="27"
        text-anchor="middle"
        font-family="Arial, sans-serif"
        font-weight="bold"
        font-size="21"
        fill="#10298E"
      >
        SEPA
      </text>
      <path d="M22 17h10m-11 4h10" stroke="#FFBE00" stroke-width="2" />
    </svg>
  )
}
