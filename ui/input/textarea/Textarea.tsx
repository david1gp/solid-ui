import { type ComponentProps } from "@solidjs/web"
import { cn } from "cn"
import type { Component } from "solid-js"
import { omit } from "solid-js"
import { classesDisabledModifier } from "#ui/classes/classesDisabledModifier.js"
import { classesInputSurface } from "#ui/input/input/classesInputSurface.js"

export const Textarea: Component<ComponentProps<"textarea">> = (p) => {
  const rest = omit(p, "class")
  return (
    <textarea
      class={cn(
        "flex",
        "min-h-[80px] w-full",
        classesInputSurface,
        "rounded-md border",
        "placeholder:text-muted-foreground",
        "px-3 py-2",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 ring-offset-background",
        classesDisabledModifier,
        p.class,
      )}
      {...rest}
    />
  )
}
