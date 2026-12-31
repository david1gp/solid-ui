import { cn } from "cn"
import { omit } from "solid-js"
import { CorvuDialog, type CorvuDialogProps } from "#ui/interactive/dialog/CorvuDialog.jsx"
import type { SignalObject } from "#ui/utils/createSignalObject.js"

export interface SidebarMobileDrawerProps extends Omit<CorvuDialogProps, "open" | "onOpenChange"> {
  open: SignalObject<boolean>
}

const classesDrawer = [
  "left-0 top-0 translate-x-0 translate-y-0",
  "flex h-dvh max-h-dvh w-[min(17rem,85vw)] flex-col",
  "rounded-none border-y-0 border-l-0 p-0",
  "bg-[var(--color-surface,var(--color-background))] dark:bg-background",
]

export function SidebarMobileDrawer(p: SidebarMobileDrawerProps) {
  const rest = omit(p, "open", "class", "innerClass", "headerClass")
  return (
    <CorvuDialog
      {...rest}
      open={p.open.get()}
      onOpenChange={(open) => p.open.set(open)}
      class={cn("hidden", p.class)}
      headerClass={cn("absolute right-2 top-2 z-10 mb-0", p.headerClass)}
      innerClass={cn(classesDrawer, p.innerClass)}
    />
  )
}
