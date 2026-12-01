import { createSignalObject } from "#ui/utils/createSignalObject.js"

export function modernAreaSwitcherStateCreate() {
  const open = createSignalObject(false)
  return { open: open.get, setOpen: open.set }
}
