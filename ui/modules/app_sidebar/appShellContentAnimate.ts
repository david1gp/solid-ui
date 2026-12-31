import { createEffect, onCleanup } from "solid-js"
import type { AppSidebarNavGroup } from "#ui/modules/app_sidebar/AppSidebarNavGroup.js"

export function appShellContentAnimate(p: { groups: () => readonly AppSidebarNavGroup[]; active: () => string }): {
  contentRef: (element: HTMLElement) => void
} {
  let element: HTMLElement | undefined
  let current: Animation | undefined
  let previous: string | undefined
  let primed = false

  const reducedMotion = () =>
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches

  const activeId = () => {
    for (const group of p.groups())
      for (const item of group.items)
        if (item.isActive ?? (item.id ?? item.label) === p.active()) return item.id ?? item.label
    return p.active()
  }

  const replay = () => {
    const node = element
    if (!node?.isConnected || reducedMotion()) return
    try {
      current?.cancel()
      current = node.animate(
        [
          { opacity: "0", transform: "translateY(6px)" },
          { opacity: "1", transform: "translateY(0)" },
        ],
        { duration: 180, easing: "ease-out", fill: "none" },
      )
    } catch {}
  }

  const contentRef = (next: HTMLElement) => {
    element = next
  }

  createEffect(activeId, (id) => {
    if (!primed) {
      primed = true
      previous = id
      return
    }
    if (id === previous) return
    previous = id
    replay()
  })

  onCleanup(() => {
    try {
      current?.cancel()
    } catch {}
    element = undefined
  })

  return { contentRef }
}
