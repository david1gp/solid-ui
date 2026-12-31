import { type Element as JSXElement, omit, onSettled, Show } from "solid-js"
import type { CorcuDialogTexts } from "#ui/interactive/dialog/CorcuDialogTexts.js"
import { SidebarMobileDrawer } from "#ui/interactive/sidebar/SidebarMobileDrawer.jsx"
import type { SidebarState } from "#ui/interactive/sidebar/SidebarState.jsx"
import type { MayHaveClass } from "#ui/utils/MayHaveClass.js"

export interface SidebarProps extends MayHaveClass {
  state: SidebarState
  defaultWidth?: number
  debounceMs?: number

  title: string
  description?: string
  titleClass?: string
  descriptionClass?: string
  texts?: CorcuDialogTexts
  desktopChildren: JSXElement
  mobileChildren: JSXElement
}

export function Sidebar(p: SidebarProps) {
  const rest = omit(p, "state", "defaultWidth", "debounceMs", "class", "desktopChildren", "mobileChildren")

  onSettled(() => {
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
