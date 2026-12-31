import { onCleanup } from "solid-js"

const tolerance = 1

export interface FlyoutDock {
  attach: (content: HTMLElement) => void
}

export function appFlyoutDockCreate(trigger: () => HTMLElement | undefined): FlyoutDock {
  let observer: MutationObserver | undefined
  onCleanup(() => observer?.disconnect())

  function update(content: HTMLElement) {
    const tile = trigger()
    if (!tile) return
    const t = tile.getBoundingClientRect()
    const c = layoutRect(content)
    const docked =
      Math.abs(t.right - c.left) <= tolerance && t.top >= c.top - tolerance && t.bottom <= c.bottom + tolerance
    if (!docked) {
      content.removeAttribute("data-dock")
      return
    }
    const flags = ["docked"]
    if (Math.abs(t.top - c.top) <= tolerance) flags.push("top")
    if (Math.abs(t.bottom - c.bottom) <= tolerance) flags.push("bottom")
    content.setAttribute("data-dock", flags.join(" "))
    const seam = content.querySelector<HTMLElement>(":scope > [data-flyout-seam]")
    if (seam) seam.style.top = `${Math.max(0, t.top - c.top)}px`
  }

  function attach(content: HTMLElement) {
    observer?.disconnect()
    if (typeof MutationObserver === "undefined") return
    observer = new MutationObserver(() => update(content))
    observer.observe(content, { attributes: true, attributeFilter: ["style", "data-placement"] })
    requestAnimationFrame(() => update(content))
  }

  return { attach }
}

function layoutRect(el: HTMLElement) {
  const parent = el.offsetParent
  let top: number
  let left: number
  if (!parent || parent === document.body) {
    top = el.offsetTop - window.scrollY
    left = el.offsetLeft - window.scrollX
  } else {
    const p = parent.getBoundingClientRect()
    top = p.top + parent.clientTop + el.offsetTop
    left = p.left + parent.clientLeft + el.offsetLeft
  }
  return { top, left, bottom: top + el.offsetHeight }
}
