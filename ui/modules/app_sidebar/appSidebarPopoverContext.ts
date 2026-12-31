import { createContext } from "solid-js"

export const appSidebarPopoverContext = createContext<{
  popoverClass: () => string | undefined
  accentColor: () => string | undefined
}>({
  popoverClass: () => undefined,
  accentColor: () => undefined,
})
