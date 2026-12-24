import { cn } from "cn"
import { omit } from "solid-js"
import { CorvuDialog, type CorvuDialogProps } from "#ui/interactive/dialog/CorvuDialog.jsx"
import type { SignalObject } from "#ui/utils/createSignalObject.js"

export interface SidebarMobileDrawerProps extends Omit<CorvuDialogProps, "open" | "onOpenChange"> {
  open: SignalObject<boolean>
}

// the dialog's defaults center it and shrink it to its content
const classesDrawer = [
  "left-0 top-0 translate-x-0 translate-y-0", // at the left edge
  "flex h-dvh max-h-dvh w-[min(17rem,85vw)] flex-col", // full height
  "rounded-none border-y-0 border-l-0 p-0", // no border or padding
  "bg-[var(--color-surface,var(--color-background))] dark:bg-background", // like the desktop sidebar; apps may lack a surface color
]

/** Mobile sidebar rendered as a dialog drawer. */
export function SidebarMobileDrawer(p: SidebarMobileDrawerProps) {
  const rest = omit(p, "open", "class", "innerClass", "headerClass")
  return (
    <CorvuDialog
      {...rest}
      open={p.open.get()}
      onOpenChange={(open) => p.open.set(open)}
      class={cn("hidden", p.class)}
      // The title is only for screen readers, so the header row would be an empty strip above the content:
      // lay the close button over the corner instead of reserving a row for it.
      headerClass={cn("absolute right-2 top-2 z-10 mb-0", p.headerClass)}
      innerClass={cn(classesDrawer, p.innerClass)}
    />
  )
}
