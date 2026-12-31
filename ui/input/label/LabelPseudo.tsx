import { type ComponentProps } from "@solidjs/web"
import { cn } from "cn"
import { type Component, omit } from "solid-js"
import { classesLabel } from "#ui/input/label/classesLabel.js"

export const LabelPseudo: Component<ComponentProps<"span">> = (p) => {
  const rest = omit(p, "class")
  return <span class={cn(classesLabel, p.class)} {...rest} />
}
