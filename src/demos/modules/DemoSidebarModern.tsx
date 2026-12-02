import { DemoAppSidebarShell } from "./DemoAppSidebarShell.jsx"
import { demoAppSidebarStateCreate } from "./demoAppSidebarStateCreate.js"
import "./DemoSidebarModern.css"

/** Sidebar Modern: the same app sidebar demo with the glass theme from DemoSidebarModern.css. */
export function DemoSidebarModern() {
  // The modern look is designed around violet ("Lila"); all accent colors stay selectable.
  const state = demoAppSidebarStateCreate({ accentColor: "#8b5cf6" })
  return (
    <DemoAppSidebarShell
      state={state}
      class={"modern-shell demo-sidebar-modern-page"}
      persistKey={"demo-sidebar-modern-collapsed"}
      // Menus and flyouts are portaled out of the shell; this class gives them the glass look too.
      popoverClass={"modern-popover"}
      logo={
        <span class="flex items-center justify-center size-6 rounded-md text-white text-sm font-bold bg-[var(--app-sidebar-accent)] shadow-[0_0_12px_-2px_var(--app-sidebar-accent)]">
          C
        </span>
      }
      brand={
        <>
          Atlas<span class="text-[var(--app-sidebar-accent)]">.</span>
        </>
      }
      backdrop={
        <div aria-hidden="true" class="demo-sidebar-modern-shapes">
          <span class="demo-sidebar-modern-shape-violet" />
          <span class="demo-sidebar-modern-shape-amber" />
          <span class="demo-sidebar-modern-shape-teal" />
          <span class="demo-sidebar-modern-shape-magenta" />
          <span class="demo-sidebar-modern-shape-cyan" />
        </div>
      }
      cardClass={"border-neutral-200/80 bg-white/70 backdrop-blur-xl dark:border-white/[0.08] dark:bg-white/[0.04]"}
      placeholderClass={"demo-modern-placeholder"}
    />
  )
}
