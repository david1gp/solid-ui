import { type Accessor, createSignal, onCleanup } from "solid-js"
import { classArr } from "#ui/utils/classArr.js"

const closeMs = 200

export interface NavbarHeaderModernFlyoutState {
  open: Accessor<boolean>
  setOpen: (open: boolean) => void
  contentClass: () => string
  onTriggerClick: (e: MouseEvent) => void
}

export function navbarHeaderModernFlyoutStateCreate(): NavbarHeaderModernFlyoutState {
  const [open, setOpenRaw] = createSignal(false)
  const [closing, setClosing] = createSignal(false)
  let timer: ReturnType<typeof setTimeout> | undefined
  let isOpen = false
  onCleanup(() => clearTimeout(timer))

  function setOpen(next: boolean) {
    clearTimeout(timer)
    if (next) {
      isOpen = true
      setClosing(false)
      setOpenRaw(true)
      return
    }
    if (!isOpen) return
    const finishClosing = () => {
      isOpen = false
      setOpenRaw(false)
      setClosing(false)
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      finishClosing()
      return
    }
    setClosing(true)
    timer = setTimeout(finishClosing, closeMs)
  }

  const contentClass = () =>
    classArr(
      "transition-[opacity,scale] duration-200 ease-out motion-reduce:transition-none",
      "data-[placement^=right]:origin-left data-[placement^=top]:origin-bottom",
      "starting:opacity-0 starting:scale-95",
      closing() ? "opacity-0 scale-95 pointer-events-none!" : "opacity-100 scale-100",
    )

  function onTriggerClick(e: MouseEvent) {
    if (!closing()) return
    e.preventDefault()
    setOpen(true)
  }

  return { open, setOpen, contentClass, onTriggerClick }
}
