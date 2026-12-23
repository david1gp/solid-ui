import { cn } from "cn"
import { omit } from "solid-js"
import { CorvuDialog, type CorvuDialogProps } from "#ui/interactive/dialog/CorvuDialog.jsx"
import type { SignalObject } from "#ui/utils/createSignalObject.js"

export interface SidebarMobileDrawerProps extends Omit<CorvuDialogProps, "open" | "onOpenChange"> {
  open: SignalObject<boolean>
}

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
      innerClass={p.innerClass}
    />
  )
}
