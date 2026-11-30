import { cn } from "cn"
import type { MayHaveClass } from "#ui/utils/MayHaveClass.js"

/** Maestro overlapping-circles brand mark. */
export function SvgIconMaestro(p: MayHaveClass) {
  return (
    <svg viewBox="0 0 64 40" aria-hidden="true" class={cn("w-10 h-6", p.class)}>
      <circle cx="24" cy="20" r="17" fill="#EB001B" />
      <circle cx="40" cy="20" r="17" fill="#00A2E5" />
      <path d="M32 5 A17 17 0 0 1 32 35 A17 17 0 0 1 32 5" fill="#7375CF" />
    </svg>
  )
}
