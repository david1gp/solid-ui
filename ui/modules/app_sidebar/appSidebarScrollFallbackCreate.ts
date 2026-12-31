import { onCleanup, untrack } from "solid-js"
import { appSidebarScrollFallbackResolve } from "#ui/modules/app_sidebar/appSidebarScrollFallbackResolve.js"

const floorRows = 2
const tileFloorRows = 1

const activateGraceMs = 550
const activateDeadlineMs = 1200

export function appSidebarScrollFallbackCreate(p: { enabled: () => boolean }): {
  navRef: (nav: HTMLElement) => void
} {
  let nav: HTMLElement | undefined
  let sizes: ResizeObserver | undefined
  let rows: MutationObserver | undefined
  let fallback = true
  let scheduled = false
  let activateTimer: ReturnType<typeof setTimeout> | undefined
  let activateDeadline = 0

  const cancelPendingActivation = () => {
    if (activateTimer !== undefined) {
      clearTimeout(activateTimer)
      activateTimer = undefined
    }
    activateDeadline = 0
  }

  const transitionsRunning = () => {
    if (!nav || typeof nav.getAnimations !== "function") return false
    return nav.getAnimations({ subtree: true }).some((animation) => {
      const state: string = animation.playState
      return state === "running" || state === "pending"
    })
  }

  const groups = () => (nav ? Array.from(nav.querySelectorAll(":scope > .app-sidebar-scroll-group")) : [])

  const apply = (next: boolean, floors: Map<Element, number>) => {
    fallback = next
    nav?.toggleAttribute("data-scroll-fallback", next)
    for (const group of groups()) {
      if (!(group instanceof HTMLElement)) continue
      const floor = floors.get(group)
      if (next || floor === undefined) group.style.removeProperty("min-height")
      else group.style.setProperty("min-height", `${floor}px`)
    }
  }

  const measureGroup = (group: Element): number | undefined => {
    const list = group.querySelector("[data-scroll-list]")
    if (!(list instanceof HTMLElement)) return undefined
    const itemsBox = list.parentElement?.closest("[aria-hidden]")
    if (itemsBox?.getAttribute("aria-hidden") !== "false") return undefined
    const rows = list.querySelectorAll("[data-nav-entry]")
    if (rows.length === 0) return undefined
    const chrome = Math.ceil(group.getBoundingClientRect().height - list.getBoundingClientRect().height)
    const content = Math.ceil(list.firstElementChild?.getBoundingClientRect().height ?? list.scrollHeight)
    const minimumRows = list.closest("[data-scroll-tile]") ? tileFloorRows : floorRows
    const first = rows[0]?.getBoundingClientRect()
    const last = rows[Math.min(rows.length, minimumRows) - 1]?.getBoundingClientRect()
    const floorList = first && last && rows.length >= minimumRows ? Math.ceil(last.bottom - first.top) : content
    return chrome + Math.min(content, floorList)
  }

  const deferActivation = () => {
    const now = Date.now()
    if (activateDeadline === 0) activateDeadline = now + activateDeadlineMs
    if (now >= activateDeadline) {
      cancelPendingActivation()
      return false
    }
    if (activateTimer === undefined) {
      activateTimer = setTimeout(() => {
        activateTimer = undefined
        update()
      }, activateGraceMs)
    }
    return true
  }

  const navOverflows = (style: CSSStyleDeclaration) => {
    if (!nav) return false
    const navBox = nav.getBoundingClientRect()
    const contentBottom = navBox.bottom - Number.parseFloat(style.paddingBottom)
    let maxBottom = 0
    for (const child of nav.children) {
      if (!(child instanceof HTMLElement) || child.classList.contains("app-sidebar-indicator")) continue
      maxBottom = Math.max(maxBottom, child.getBoundingClientRect().bottom)
    }
    return maxBottom > contentBottom + 1
  }

  const update = () => {
    scheduled = false
    if (!nav) return
    if (!untrack(p.enabled)) {
      cancelPendingActivation()
      apply(true, new Map())
      return
    }
    const style = getComputedStyle(nav)
    const padding = Number.parseFloat(style.paddingTop) + Number.parseFloat(style.paddingBottom) || 0
    const available = Math.floor(nav.getBoundingClientRect().height - padding)
    let fixed = 0
    const floors = new Map<Element, number>()
    for (const child of nav.children) {
      if (!(child instanceof HTMLElement)) continue
      if (child.classList.contains("app-sidebar-indicator")) continue
      if (child.classList.contains("app-sidebar-scroll-group")) {
        const floor = measureGroup(child)
        if (floor === undefined) fixed += Math.ceil(child.getBoundingClientRect().height)
        else floors.set(child, floor)
        continue
      }
      fixed += Math.ceil(child.getBoundingClientRect().height)
    }
    const next = appSidebarScrollFallbackResolve({
      available,
      fixed,
      floors: [...floors.values()],
      current: fallback,
    })
    if (next && fallback) {
      apply(true, floors)
      return
    }
    if (!next) {
      cancelPendingActivation()
      apply(false, floors)
      if (!navOverflows(style)) return
      if (transitionsRunning() && deferActivation()) return
      cancelPendingActivation()
      apply(true, floors)
      return
    }
    if (transitionsRunning() && deferActivation()) return
    cancelPendingActivation()
    apply(true, floors)
  }

  const schedule = () => {
    if (scheduled) return
    scheduled = true
    requestAnimationFrame(update)
  }

  const navRef = (element: HTMLElement) => {
    sizes?.disconnect()
    rows?.disconnect()
    nav?.removeEventListener("transitionend", schedule)
    nav = element
    update()
    element.addEventListener("transitionend", schedule)
    if (typeof ResizeObserver !== "undefined") {
      sizes = new ResizeObserver(schedule)
      sizes.observe(element)
    }
    if (typeof MutationObserver !== "undefined") {
      rows = new MutationObserver(schedule)
      rows.observe(element, { childList: true, subtree: true, attributes: true, attributeFilter: ["aria-hidden"] })
    }
  }

  if (typeof window !== "undefined") {
    window.addEventListener("resize", schedule)
    onCleanup(() => window.removeEventListener("resize", schedule))
  }
  onCleanup(() => {
    cancelPendingActivation()
    sizes?.disconnect()
    rows?.disconnect()
    nav?.removeEventListener("transitionend", schedule)
    nav = undefined
  })

  return { navRef }
}
