import { type ComponentProps } from "@solidjs/web"
import { cn } from "cn"
import { omit } from "solid-js"

export type BlackBulletPointProps = ComponentProps<"span">

export function BlackBulletPoint(p: BlackBulletPointProps) {
  const rest = omit(p, "class")
  return (
    <span
      class={cn("text-sm select-none", "mt-1.5 mr-1.5", "text-black dark:text-white", p.class)}
      style={{ "font-size": "0.5rem" }}
      aria-hidden="true"
      {...rest}
    >
      ●
    </span>
  )
}
