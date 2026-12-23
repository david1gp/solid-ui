import { type Element as JSXElement, omit, onSettled, Show } from "solid-js"
import type { CorcuDialogTexts } from "#ui/interactive/dialog/CorcuDialogTexts.js"
import { SidebarMobileDrawer } from "#ui/interactive/sidebar/SidebarMobileDrawer.jsx"
import type { SidebarState } from "#ui/interactive/sidebar/SidebarState.jsx"
import type { MayHaveClass } from "#ui/utils/MayHaveClass.js"

export interface SidebarProps extends MayHaveClass {
  state: SidebarState
  defaultWidth?: number
  /** @deprecated No effect: the breakpoint is tracked with matchMedia and applied immediately. */
  debounceMs?: number

  //
  // props for mobile dialog
  //
  title: string
  description?: string
  titleClass?: string
  descriptionClass?: string
  texts?: CorcuDialogTexts
  desktopChildren: JSXElement
  mobileChildren: JSXElement
}

/** Responsive sidebar switching between desktop and mobile drawer. */
export function Sidebar(p: SidebarProps) {
  const rest = omit(p, "state", "defaultWidth", "debounceMs", "class", "desktopChildren", "mobileChildren")

  onSettled(() => {
    // Use the CSS breakpoint directly and update immediately on crossing it.
    // Debouncing the resize left CSS and the rendered sidebar out of sync.
    const media = window.matchMedia(`(min-width: ${p.defaultWidth ?? 768}px)`)
    const syncMobile = () => {
      const isMobile = !media.matches
      if (!isMobile) p.state.openMobile.set(false)
      p.state.isMobile.set(isMobile)
    }
    syncMobile()
    media.addEventListener("change", syncMobile)
    return () => media.removeEventListener("change", syncMobile)
  })

  return (
    <>
      <Show when={!p.state.isMobile.get() && p.state.openDesktop.get()}>{p.desktopChildren}</Show>
      <Show when={p.state.isMobile.get()}>
        <SidebarMobileDrawer {...rest} open={p.state.openMobile}>
          {p.mobileChildren}
        </SidebarMobileDrawer>
      </Show>
    </>
  )
}
